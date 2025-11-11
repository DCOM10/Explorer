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
                
                # Extract grade information
                grade_val = str(row.get('Grade', '')).strip()
                if not grade_val or grade_val == 'nan':
                    # Try extracting from CBSE or other board alignment columns
                    cbse_grade = row.get('CBSE (Grade alignment)', '')
                    if pd.notna(cbse_grade):
                        grade_val = f"Grade {int(cbse_grade)}"
                    else:
                        grade_val = "Grade 1"
                elif not grade_val.startswith('Grade'):
                    grade_val = f"Grade {grade_val}"
                
                # Extract board/club information
                board_val = str(row.get('Club name ', 'CBSE')).strip()
                if not board_val or board_val == 'nan':
                    board_val = "CBSE"
                    
                # Extract type as secondary category
                type_val = str(row.get('Type', 'Lesson')).strip()
                if type_val and type_val != 'nan':
                    board_val = type_val  # Use Type as board for better categorization
                
                # Build curriculum item
                item = {
                    "id": str(uuid.uuid4()),
                    "name": str(row.get('Project Name', f'Project {idx+1}')).strip(),
                    "description": str(row.get('Concept Covered / Topics', 'ICT Curriculum Project')).strip()[:200],
                    "concepts": concepts[:5] if len(concepts) > 5 else concepts,  # Limit to 5 concepts
                    "sessions": sessions,
                    "thumbnail": thumbnail,
                    "grade": grade_val,
                    "module": str(row.get('Module', 'General')).strip(),
                    "tool": str(row.get('Tool/ Software', 'Various Tools')).strip(),
                    "board": board_val,
                    "created_at": datetime.now(timezone.utc).isoformat(),
                    "updated_at": datetime.now(timezone.utc).isoformat()
                }
                
                # Only add if we have a valid project name
                if item['name'] and item['name'] != 'nan' and len(item['name']) > 2:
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
