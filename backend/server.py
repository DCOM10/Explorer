from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class Curriculum(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    concepts: List[str]
    sessions: int
    thumbnail: str
    grade: str  # e.g., "Grade1", "Grade2"
    module: str  # e.g., "Computer Fundamentals", "Programming"
    tool: str  # e.g., "Scratch", "Python", "HTML/CSS"
    board: str  # e.g., "CBSE", "STATE", "CAMBRIDGE", "ICT360"
    type: str  # e.g., "Lesson", "Project"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class CurriculumCreate(BaseModel):
    name: str
    description: str
    concepts: List[str]
    sessions: int
    thumbnail: str
    grade: str
    module: str
    tool: str
    board: str
    type: str

class FilterOptions(BaseModel):
    grades: List[str]
    modules: List[str]
    tools: List[str]
    boards: List[str]


# Routes
@api_router.get("/")
async def root():
    return {"message": "ICT360 Curriculum Explorer API"}

@api_router.get("/curriculum", response_model=List[Curriculum])
async def get_curriculum(
    grade: Optional[str] = Query(None),
    module: Optional[str] = Query(None),
    tool: Optional[str] = Query(None),
    board: Optional[str] = Query(None),
    search: Optional[str] = Query(None)
):
    # Build filter query
    filter_query = {}
    if grade:
        filter_query['grade'] = grade
    if module:
        filter_query['module'] = module
    if tool:
        filter_query['tool'] = tool
    if board:
        filter_query['board'] = board
    if search:
        filter_query['$or'] = [
            {'name': {'$regex': search, '$options': 'i'}},
            {'description': {'$regex': search, '$options': 'i'}},
            {'concepts': {'$regex': search, '$options': 'i'}}
        ]
    
    curriculum_list = await db.curriculum.find(filter_query, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for item in curriculum_list:
        if isinstance(item.get('created_at'), str):
            item['created_at'] = datetime.fromisoformat(item['created_at'])
        if isinstance(item.get('updated_at'), str):
            item['updated_at'] = datetime.fromisoformat(item['updated_at'])
    
    return curriculum_list

@api_router.get("/curriculum/{curriculum_id}", response_model=Curriculum)
async def get_curriculum_by_id(curriculum_id: str):
    curriculum = await db.curriculum.find_one({"id": curriculum_id}, {"_id": 0})
    
    if not curriculum:
        raise HTTPException(status_code=404, detail="Curriculum not found")
    
    # Convert ISO string timestamps
    if isinstance(curriculum.get('created_at'), str):
        curriculum['created_at'] = datetime.fromisoformat(curriculum['created_at'])
    if isinstance(curriculum.get('updated_at'), str):
        curriculum['updated_at'] = datetime.fromisoformat(curriculum['updated_at'])
    
    return curriculum

@api_router.post("/curriculum", response_model=Curriculum)
async def create_curriculum(input: CurriculumCreate):
    curriculum_dict = input.model_dump()
    curriculum_obj = Curriculum(**curriculum_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = curriculum_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['updated_at'] = doc['updated_at'].isoformat()
    
    await db.curriculum.insert_one(doc)
    return curriculum_obj

@api_router.get("/filters", response_model=FilterOptions)
async def get_filter_options():
    # Get unique values for each filter
    grades = await db.curriculum.distinct('grade')
    modules = await db.curriculum.distinct('module')
    tools = await db.curriculum.distinct('tool')
    boards = await db.curriculum.distinct('board')
    
    return FilterOptions(
        grades=sorted(grades) if grades else [],
        modules=sorted(modules) if modules else [],
        tools=sorted(tools) if tools else [],
        boards=sorted(boards) if boards else []
    )

@api_router.get("/stats")
async def get_stats():
    """Get curriculum statistics"""
    total = await db.curriculum.count_documents({})
    
    # Get counts by category
    grades_pipeline = [{"$group": {"_id": "$grade", "count": {"$sum": 1}}}]
    modules_pipeline = [{"$group": {"_id": "$module", "count": {"$sum": 1}}}]
    
    grades_stats = await db.curriculum.aggregate(grades_pipeline).to_list(100)
    modules_stats = await db.curriculum.aggregate(modules_pipeline).to_list(100)
    
    return {
        "total": total,
        "by_grade": {item["_id"]: item["count"] for item in grades_stats},
        "by_module": {item["_id"]: item["count"] for item in modules_stats}
    }

@api_router.post("/seed-data")
async def seed_data():
    """Seed initial curriculum data (for demo purposes only)"""
    # Check if data already exists
    count = await db.curriculum.count_documents({})
    if count > 0:
        return {"message": "Data already exists", "count": count}
    
    sample_data = [
        {
            "id": str(uuid.uuid4()),
            "name": "Introduction to Scratch Programming",
            "description": "Learn basic programming concepts using Scratch's visual block-based interface. Create animations and simple games.",
            "concepts": ["Loops", "Conditionals", "Events", "Variables"],
            "sessions": 8,
            "thumbnail": "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400",
            "grade": "Grade 6",
            "module": "Module 1",
            "tool": "Scratch",
            "board": "CBSE",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "updated_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Python Basics for Beginners",
            "description": "Introduction to Python programming language. Learn variables, data types, and basic control structures.",
            "concepts": ["Variables", "Data Types", "Input/Output", "Operators"],
            "sessions": 10,
            "thumbnail": "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400",
            "grade": "Grade 7",
            "module": "Module 1",
            "tool": "Python",
            "board": "CBSE",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "updated_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "HTML & CSS Web Design",
            "description": "Create beautiful web pages using HTML for structure and CSS for styling. Build your first website.",
            "concepts": ["HTML Tags", "CSS Selectors", "Layout", "Responsive Design"],
            "sessions": 12,
            "thumbnail": "https://images.unsplash.com/photo-1547658719-da2b51169166?w=400",
            "grade": "Grade 8",
            "module": "Module 2",
            "tool": "HTML/CSS",
            "board": "ICSE",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "updated_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Game Development with Scratch",
            "description": "Advanced Scratch programming to create interactive games with scoring, levels, and game mechanics.",
            "concepts": ["Game Logic", "Collision Detection", "Score Tracking", "Level Design"],
            "sessions": 10,
            "thumbnail": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400",
            "grade": "Grade 6",
            "module": "Module 2",
            "tool": "Scratch",
            "board": "CBSE",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "updated_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "Python Data Structures",
            "description": "Explore lists, tuples, dictionaries, and sets in Python. Learn to organize and manipulate data efficiently.",
            "concepts": ["Lists", "Dictionaries", "Tuples", "Sets", "List Comprehension"],
            "sessions": 8,
            "thumbnail": "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400",
            "grade": "Grade 8",
            "module": "Module 2",
            "tool": "Python",
            "board": "IB",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "updated_at": datetime.now(timezone.utc).isoformat()
        },
        {
            "id": str(uuid.uuid4()),
            "name": "JavaScript Fundamentals",
            "description": "Learn JavaScript programming to add interactivity to web pages. Understand DOM manipulation and events.",
            "concepts": ["Variables", "Functions", "DOM", "Events", "Arrays"],
            "sessions": 10,
            "thumbnail": "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400",
            "grade": "Grade 9",
            "module": "Module 1",
            "tool": "JavaScript",
            "board": "CBSE",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "updated_at": datetime.now(timezone.utc).isoformat()
        }
    ]
    
    await db.curriculum.insert_many(sample_data)
    return {"message": "Seeded curriculum data", "count": len(sample_data)}


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
