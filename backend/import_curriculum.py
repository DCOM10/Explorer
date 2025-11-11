import os
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
import pandas as pd
from pathlib import Path
import uuid
from datetime import datetime, timezone

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
db_name = os.environ['DB_NAME']

async def import_curriculum_data():
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]
    
    try:
        # Read Excel file
        excel_file = '/tmp/curriculum_data.xlsx'
        df = pd.read_excel(excel_file)
        
        print(f"Excel columns: {df.columns.tolist()}")
        print(f"Total rows: {len(df)}")
        print(f"\nFirst few rows:")
        print(df.head())
        
        # Clear existing data
        result = await db.curriculum.delete_many({})
        print(f"\nDeleted {result.deleted_count} existing documents")
        
        # Map Excel columns to database fields
        curriculum_items = []
        
        for idx, row in df.iterrows():
            try:
                # Extract concepts from "Concept Covered / Topics" column
                concepts_str = str(row.get('Concept Covered / Topics', ''))
                concepts = [c.strip() for c in concepts_str.split(',') if c.strip()] if concepts_str and concepts_str != 'nan' else []
                
                # Parse sessions (handle numeric or string)
                sessions_val = row.get('Sessions', 1)
                try:
                    sessions = int(sessions_val) if pd.notna(sessions_val) else 1
                except:
                    sessions = 1
                
                # Get thumbnail - prioritize "Thumbnail Link" column
                thumbnail = str(row.get('Thumbnail Link', '')).strip()
                if not thumbnail or thumbnail == 'nan':
                    thumbnail = "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400"
                
                # Extract type (Lesson/Project)
                type_val = str(row.get('Type', 'Lesson')).strip()
                if not type_val or type_val == 'nan':
                    type_val = "Lesson"
                
                # Extract board alignment information from columns L, M, N, O
                # These columns contain the grade alignment for each board
                boards = []
                grade_alignments = {}
                
                cbse_grade = row.get('CBSE (Grade alignment)', '')
                if pd.notna(cbse_grade) and cbse_grade != '':
                    try:
                        grade_num = int(float(cbse_grade))
                        boards.append('CBSE')
                        grade_alignments['CBSE'] = f"Grade{grade_num}"
                    except:
                        pass
                
                state_grade = row.get('STATE BOARD (Grade alignment)', '')
                if pd.notna(state_grade) and state_grade != '':
                    try:
                        grade_num = int(float(state_grade))
                        boards.append('STATE BOARD')
                        grade_alignments['STATE BOARD'] = f"Grade{grade_num}"
                    except:
                        pass
                
                cambridge_grade = row.get('CAMBRIDGE (Grade alignment)', '')
                if pd.notna(cambridge_grade) and cambridge_grade != '':
                    try:
                        grade_num = int(float(cambridge_grade))
                        boards.append('CAMBRIDGE')
                        grade_alignments['CAMBRIDGE'] = f"Grade{grade_num}"
                    except:
                        pass
                
                ict360_grade = row.get('ICT360 (Grade alignment)', '')
                if pd.notna(ict360_grade) and ict360_grade != '':
                    try:
                        grade_num = int(float(ict360_grade))
                        boards.append('ICT360')
                        grade_alignments['ICT360'] = f"Grade{grade_num}"
                    except:
                        pass
                
                # If no boards found, skip this item
                if not boards:
                    continue
                
                # Get project name
                project_name = str(row.get('Project Name', '')).strip()
                if not project_name or project_name == 'nan' or len(project_name) <= 2:
                    continue
                
                # Create one item per board alignment
                for board in boards:
                    grade_val = grade_alignments[board]
                    
                    item = {
                        "id": str(uuid.uuid4()),
                        "name": project_name,
                        "description": str(row.get('Concept Covered / Topics', 'ICT Curriculum Project')).strip()[:200],
                        "concepts": concepts[:5] if len(concepts) > 5 else concepts,
                        "sessions": sessions,
                        "thumbnail": thumbnail,
                        "grade": grade_val,
                        "module": str(row.get('Module', 'General')).strip(),
                        "tool": str(row.get('Tool/ Software', 'Various Tools')).strip(),
                        "board": board,
                        "type": type_val,  # Lesson or Project
                        "created_at": datetime.now(timezone.utc).isoformat(),
                        "updated_at": datetime.now(timezone.utc).isoformat()
                    }
                    
                    curriculum_items.append(item)
                    
            except Exception as e:
                print(f"Error processing row {idx}: {e}")
                continue
        
        # Insert into MongoDB
        if curriculum_items:
            result = await db.curriculum.insert_many(curriculum_items)
            print(f"\n✅ Successfully imported {len(result.inserted_ids)} curriculum items")
            
            # Show sample
            print(f"\nSample item:")
            print(f"Name: {curriculum_items[0]['name']}")
            print(f"Grade: {curriculum_items[0]['grade']}")
            print(f"Module: {curriculum_items[0]['module']}")
            print(f"Tool: {curriculum_items[0]['tool']}")
            print(f"Sessions: {curriculum_items[0]['sessions']}")
            print(f"Concepts: {curriculum_items[0]['concepts'][:3]}")
        else:
            print("No valid curriculum items found to import")
            
    except Exception as e:
        print(f"❌ Error during import: {e}")
        import traceback
        traceback.print_exc()
    finally:
        client.close()

if __name__ == "__main__":
    asyncio.run(import_curriculum_data())
