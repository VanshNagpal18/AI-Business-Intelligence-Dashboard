# AI Business Intelligence Dashboard - Backend

Python FastAPI backend for the AI BI Dashboard application.

## Features

- Natural language to SQL conversion using Google Gemini API
- Supabase database integration
- Automatic chart type recommendation
- CSV file upload support
- RESTful API endpoints

## Setup

### Prerequisites

- Python 3.9 or higher
- pip package manager

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
```bash
# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Create a `.env` file from the example:
```bash
cp .env.example .env
```

6. Update the `.env` file with your credentials:
```env
GEMINI_API_KEY=AIzaSyCAYS6W_LVuxZ4uPKB_Wfr257n-TZkiPd0
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key
```

### Running the Server

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

## API Endpoints

### GET `/`
Health check and API information

### GET `/api/schema`
Get database schema information
- Query params: `table_name` (default: "sales_data")

### POST `/api/query`
Process natural language query
```json
{
  "query": "Show me monthly revenue for Q3",
  "table_name": "sales_data"
}
```

### POST `/api/upload-csv`
Upload CSV file for analysis
- Form data: `file` (CSV file)

### GET `/api/health`
API health status

## Architecture

```
backend/
├── main.py              # FastAPI application
├── requirements.txt     # Python dependencies
├── .env.example        # Environment variables template
└── README.md           # This file
```

## How It Works

1. **Natural Language Processing**: User queries are sent to Google Gemini API
2. **SQL Generation**: Gemini converts natural language to SQL queries
3. **Query Execution**: SQL is executed on Supabase database
4. **Chart Recommendation**: AI recommends appropriate chart type
5. **Response**: Data and chart configuration returned to frontend

## Error Handling

The API includes comprehensive error handling for:
- Invalid SQL queries
- Missing data
- API failures
- Database connection issues

## Security

- Only SELECT queries are allowed
- SQL injection prevention
- Input validation
- CORS configuration for frontend access
