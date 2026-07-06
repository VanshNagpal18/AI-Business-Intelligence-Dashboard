# AI Business Intelligence Dashboard

A full-stack application that converts natural language queries into interactive business intelligence dashboards using Google Gemini AI.

## Features

- **Natural Language Queries**: Ask business questions in plain English
- **AI-Powered SQL Generation**: Gemini API converts queries to SQL automatically
- **Smart Chart Selection**: AI recommends the best visualization type
- **Interactive Dashboards**: Responsive charts with hover tooltips and filters
- **CSV Upload**: Analyze your own data by uploading CSV files
- **Conversational Follow-ups**: Refine analysis through chat interface
- **Real-time Visualization**: Instant dashboard generation
- **Error Handling**: Graceful handling of invalid or ambiguous queries

## Tech Stack

### Frontend
- **Next.js 13** - React framework with App Router
- **TypeScript** - Type safety
- **TailwindCSS** - Styling
- **Recharts** - Data visualization
- **shadcn/ui** - UI components

### Backend
- **Python FastAPI** - REST API
- **Google Gemini API** - Natural language processing
- **Supabase** - PostgreSQL database
- **Pandas** - CSV processing

## Project Structure

```
.
├── app/
│   ├── page.tsx              # Main application page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── QueryInput.tsx        # Natural language input component
│   ├── Dashboard.tsx         # Dashboard display component
│   ├── ChartDisplay.tsx      # Chart rendering component
│   ├── ChatInterface.tsx     # Follow-up questions chat
│   └── CSVUpload.tsx         # CSV file upload component
├── lib/
│   └── api.ts                # API client functions
├── backend/
│   ├── main.py               # FastAPI application
│   ├── requirements.txt      # Python dependencies
│   └── README.md             # Backend documentation
└── README.md                 # This file
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Python 3.9+
- Google Gemini API key
- Supabase account

### Installation

#### 1. Clone the repository

```bash
git clone <your-repo-url>
cd ai-bi-dashboard
```

#### 2. Set up the Backend

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
```

Edit `backend/.env` with your credentials:
```env
GEMINI_API_KEY=AIzaSyCAYS6W_LVuxZ4uPKB_Wfr257n-TZkiPd0
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key
```

#### 3. Set up the Frontend

```bash
cd ..  # Back to root directory

# Install dependencies
npm install

# Create .env.local file
cp .env.local.example .env.local
```

The `.env.local` file should contain:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

#### 4. Set up the Database

The database schema is already created in Supabase with sample sales data including:
- Sales transactions from Q3 2024
- Multiple regions (North, South, East, West)
- Product categories (Electronics, Furniture, Clothing)
- Revenue, cost, and profit metrics

### Running the Application

#### Start the Backend (Terminal 1)

```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Backend will be available at: `http://localhost:8000`

#### Start the Frontend (Terminal 2)

```bash
npm run dev
```

Frontend will be available at: `http://localhost:3000`

## Usage

### Example Queries

Try these natural language queries:

1. **Time Series Analysis**
   - "Show me monthly sales revenue for Q3 2024 broken down by region"
   - "Display revenue trends over time"

2. **Categorical Comparison**
   - "Compare revenue between North and South regions"
   - "What are the top performing product categories by profit?"

3. **Aggregations**
   - "Show me total revenue by product category"
   - "Which region has the highest sales in September 2024?"

4. **Detailed Analysis**
   - "List all transactions for Electronics in the East region"
   - "Show me profit margins by product"

### Follow-up Questions

After generating a dashboard, use the chat interface to refine your analysis:
- "Filter this to only show the East region"
- "Show me the same data for August only"
- "Sort by revenue in descending order"

### Upload Your Own Data

1. Click on the CSV upload section
2. Upload a CSV file with your business data
3. The system will automatically analyze the schema
4. Start asking questions about your data

## API Documentation

### Endpoints

#### `GET /`
Health check and API information

#### `GET /api/schema?table_name=sales_data`
Get database schema information

#### `POST /api/query`
Process natural language query

Request body:
```json
{
  "query": "Show me monthly revenue for Q3",
  "table_name": "sales_data",
  "conversation_history": []
}
```

Response:
```json
{
  "success": true,
  "data": [...],
  "chart_type": "line",
  "chart_config": {
    "type": "line",
    "x_axis": "date",
    "y_axis": "revenue",
    "reasoning": "Time series data best shown as line chart"
  },
  "sql_query": "SELECT ..."
}
```

#### `POST /api/upload-csv`
Upload CSV file for analysis

### Chart Types

The AI automatically selects from:
- **Line Chart**: Time series data
- **Bar Chart**: Categorical comparisons
- **Pie Chart**: Part-to-whole relationships
- **Table**: Detailed data listings

## Architecture

### Data Flow

1. User enters natural language query
2. Frontend sends query to FastAPI backend
3. Backend sends prompt to Gemini API
4. Gemini generates SQL query and chart recommendation
5. Backend executes SQL on Supabase
6. Results returned to frontend
7. Frontend renders appropriate chart

### Security

- Only SELECT queries allowed
- SQL injection prevention
- Input validation
- CORS configuration
- RLS policies on database

## Development

### Adding New Chart Types

Edit `components/ChartDisplay.tsx` to add new visualization types.

### Customizing Prompts

Edit the prompt template in `backend/main.py` function `generate_sql_from_nl()`.

### Database Schema

The sample data includes:
- `sales_data`: Main sales transactions table
- `csv_uploads`: Metadata for uploaded CSV files
- `dashboard_queries`: Query history

## Troubleshooting

### Backend won't start
- Ensure Python virtual environment is activated
- Check that all dependencies are installed
- Verify `.env` file exists with correct credentials

### Frontend can't connect to backend
- Ensure backend is running on port 8000
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Verify CORS settings in backend

### Query generation fails
- Verify Gemini API key is correct
- Check API quota limits
- Review query complexity

### No data returned
- Ensure database is populated
- Check table name matches schema
- Review generated SQL in dashboard details tab

## Sample Data

The application includes Q3 2024 sales data:
- **Regions**: North, South, East, West
- **Categories**: Electronics, Furniture, Clothing
- **Products**: Laptops, Smartphones, Tablets, Office Chairs, Desks, etc.
- **Metrics**: Quantity, Revenue, Cost, Profit
- **Time Range**: July - September 2024

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License

## Acknowledgments

- Google Gemini API for natural language processing
- Recharts for beautiful visualizations
- shadcn/ui for elegant UI components
- Supabase for database infrastructure

## Support

For issues or questions, please open an issue on GitHub.
