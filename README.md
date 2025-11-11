# ICT360 Curriculum Explorer

A responsive web application for exploring ICT (Information and Communication Technology) curriculum for K-12 students. Built with FastAPI, React, and MongoDB.

## Features

- **Board Selection Landing Page**: Choose between Lessons and Projects
- **Horizontal Grade Navigation**: Scrollable grade tabs (Grade 1-12) with Grade 1 as default
- **Grade-Specific Filtering**: Sidebar filters showing only modules/tools available in selected grade
- **Interactive Sidebar**: Click Module or Tool buttons to open vertical filter sidebar
- **Real-time Filtering**: Click any module/tool in sidebar to instantly filter curriculum
- **Search Functionality**: Search across curriculum names, descriptions, and concepts
- **Responsive Design**: Optimized for 4K touchscreens, tablets, and smartphones
- **Detailed View**: View comprehensive curriculum information with concepts covered
- **Modern UI**: Clean, professional interface with smooth animations
- **Fast Performance**: Optimized MongoDB queries and efficient React rendering

## Tech Stack

### Backend
- **FastAPI**: Modern Python web framework
- **MongoDB**: NoSQL database with Motor async driver
- **Pydantic**: Data validation and serialization

### Frontend
- **React 19**: Latest React with hooks
- **Tailwind CSS**: Utility-first CSS framework
- **Shadcn/UI**: High-quality React components
- **Lucide React**: Beautiful icon library
- **Axios**: HTTP client for API requests

## Database Schema

### Curriculum Collection
```json
{
  "id": "uuid",
  "name": "string",
  "description": "string",
  "concepts": ["array", "of", "strings"],
  "sessions": "number",
  "thumbnail": "string (image URL)",
  "grade": "string (e.g., Grade 6)",
  "module": "string (e.g., Module 1)",
  "tool": "string (e.g., Scratch, Python)",
  "board": "string (e.g., CBSE, ICSE, IB)",
  "created_at": "datetime",
  "updated_at": "datetime"
}
```

## API Endpoints

### GET /api/curriculum
Get all curriculum items with optional filters
- Query Parameters:
  - `grade`: Filter by grade level
  - `module`: Filter by module
  - `tool`: Filter by tool/technology
  - `board`: Filter by educational board
  - `search`: Search in name, description, and concepts

### GET /api/curriculum/{id}
Get a single curriculum item by ID

### POST /api/curriculum
Create a new curriculum item

### GET /api/filters
Get all available filter options (grades, modules, tools, boards)

### POST /api/seed-data
Seed the database with sample curriculum data (development only)

## User Journey

1. **Landing Page**: Select between Lessons (structured learning) or Projects (hands-on)
2. **Curriculum View**: 
   - Horizontal grade strip at top (Grade 1-12)
   - Grade 1 selected by default
   - Module and Tool filter buttons below grades
3. **Filtering**:
   - Click "Modules" or "Tools" to open sidebar
   - Sidebar shows only modules/tools available in current grade
   - Click any item in sidebar to filter curriculum
   - Multiple filters can be applied
4. **View Details**: Click any curriculum card to see full information

## Getting Started

### Prerequisites
- Node.js (v16+)
- Python (v3.11+)
- MongoDB

### Installation

1. Install backend dependencies:
```bash
cd backend
pip install -r requirements.txt
```

2. Install frontend dependencies:
```bash
cd frontend
yarn install
```

3. Import curriculum data from Excel:
```bash
cd backend
python import_curriculum.py
```

4. Access the application:
- Frontend: https://learningpath-12.preview.emergentagent.com
- Backend API: https://learningpath-12.preview.emergentagent.com/api

## Design Highlights

- **Color Scheme**: Professional blue gradient palette (sky blue to indigo)
- **Typography**: Space Grotesk for headings, Inter for body text
- **Responsive Grid**: 1 column (mobile) → 2 columns (tablet) → 3 columns (desktop)
- **Touch-Friendly**: 44px minimum tap targets for mobile devices
- **Performance**: Optimized images, lazy loading, efficient state management

## Curriculum Categories

### Grades
- Grade 6, 7, 8, 9, 10, 11, 12

### Tools/Technologies
- Scratch (Visual programming)
- Python (Text-based programming)
- HTML/CSS (Web design)
- JavaScript (Web development)

### Educational Boards
- CBSE (Central Board of Secondary Education)
- ICSE (Indian Certificate of Secondary Education)
- IB (International Baccalaureate)

## Data Import

The application includes a data import script to load curriculum from Excel files:

### Importing from Excel

1. Place your Excel file in `/tmp/curriculum_data.xlsx`
2. Run the import script:
```bash
cd /app/backend
python import_curriculum.py
```

### Excel File Format

Required columns:
- **Project Name**: Name of the curriculum item
- **Module**: Category (e.g., Computer Fundamentals, Programming)
- **Grade**: Grade level (will be formatted as "Grade X")
- **Type**: Type of content (Lesson, Project, etc.)
- **Sessions**: Number of sessions (numeric)
- **Tool/ Software**: Tools used
- **Concept Covered / Topics**: Comma-separated concepts
- **Thumbnail Link**: Image URL for the thumbnail
- **Club name**: Additional categorization
- **CBSE (Grade alignment)**: Grade alignment for CBSE board

### Current Data

- **746 curriculum items** loaded from ICT360
- Covering grades 1-12
- Multiple modules including Computer Fundamentals, Programming, AI/ML, Game Development, etc.
- Various tools: Scratch, Python, HTML/CSS, JavaScript, Arduino, and more

## Future Enhancements

- User authentication and personalized learning paths
- Progress tracking for students
- Admin panel for curriculum management with UI
- Export curriculum to PDF
- Integration with learning management systems
- Multi-language support
- Offline mode with PWA
- Batch upload interface for Excel files

## License

Copyright © 2025 ICT360. All rights reserved.
