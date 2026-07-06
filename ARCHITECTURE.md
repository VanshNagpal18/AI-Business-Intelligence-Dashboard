# Architecture Documentation

## System Overview

The AI Business Intelligence Dashboard is a full-stack application that leverages Google's Gemini AI to convert natural language queries into SQL, executes them on a Supabase PostgreSQL database, and renders interactive visualizations using Recharts.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         User Interface                          │
│                        (Next.js Frontend)                        │
└────────────┬────────────────────────────────────────────────────┘
             │
             │ HTTP/REST API
             │
┌────────────▼────────────────────────────────────────────────────┐
│                     FastAPI Backend                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │  Query       │  │   Gemini     │  │  Database    │         │
│  │  Endpoint    │─▶│   AI API     │  │  Interface   │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
└────────────┬────────────────────────────────────┬───────────────┘
             │                                     │
             │ Natural Language                    │ SQL Queries
             │ to SQL Conversion                   │
             │                                     │
┌────────────▼────────────────────────┐  ┌────────▼───────────────┐
│      Google Gemini API              │  │  Supabase PostgreSQL   │
│   (gemini-pro model)                │  │   - sales_data         │
└─────────────────────────────────────┘  │   - csv_uploads        │
                                         │   - dashboard_queries  │
                                         └────────────────────────┘
```

## Component Breakdown

### Frontend (Next.js + React)

#### 1. **Page Component** (`app/page.tsx`)
- Main application container
- Manages global state (query results, loading, errors)
- Orchestrates component interactions
- Handles API communication

#### 2. **QueryInput Component** (`components/QueryInput.tsx`)
- Natural language input interface
- Example query suggestions
- Form submission handling
- Loading state management

#### 3. **Dashboard Component** (`components/Dashboard.tsx`)
- Results display container
- Statistics cards
- Tabbed interface (Visualization vs Details)
- SQL query display
- Error handling

#### 4. **ChartDisplay Component** (`components/ChartDisplay.tsx`)
- Chart rendering logic
- Supports multiple chart types:
  - Line charts (time series)
  - Bar charts (categorical comparison)
  - Pie charts (part-to-whole)
  - Data tables (detailed view)
- Recharts integration
- Responsive design

#### 5. **ChatInterface Component** (`components/ChatInterface.tsx`)
- Conversational follow-up interface
- Message history management
- Real-time query refinement
- Context preservation

#### 6. **CSVUpload Component** (`components/CSVUpload.tsx`)
- File upload interface
- CSV parsing and validation
- Table creation feedback
- Success/error handling

#### 7. **API Client** (`lib/api.ts`)
- Centralized API communication
- Type-safe request/response handling
- Error management
- Environment-based URL configuration

### Backend (Python FastAPI)

#### 1. **Main Application** (`backend/main.py`)

**Key Functions:**

- `get_table_schema()`: Retrieves database schema and sample data
- `generate_sql_from_nl()`: Converts natural language to SQL using Gemini
- `execute_sql_query()`: Safely executes SQL on Supabase

**API Endpoints:**

- `GET /`: Health check and API info
- `GET /api/schema`: Get table schema
- `POST /api/query`: Process natural language query
- `POST /api/upload-csv`: Upload and process CSV files
- `GET /api/health`: System health status

**Security Features:**

- SQL injection prevention
- Query type validation (SELECT only)
- Input sanitization
- CORS configuration

### Database (Supabase PostgreSQL)

#### Schema Design

**1. sales_data Table**
```sql
- id (uuid, primary key)
- date (date) - Transaction date
- region (text) - Sales region
- product_category (text) - Category
- product_name (text) - Product name
- quantity (integer) - Units sold
- revenue (numeric) - Revenue amount
- cost (numeric) - Cost of goods
- profit (numeric) - Profit margin
- created_at (timestamptz)
```

**2. csv_uploads Table**
```sql
- id (uuid, primary key)
- user_id (text) - Session ID
- filename (text) - Original filename
- table_name (text) - Generated table name
- columns (jsonb) - Column metadata
- row_count (integer) - Number of rows
- created_at (timestamptz)
```

**3. dashboard_queries Table**
```sql
- id (uuid, primary key)
- user_query (text) - User's natural language query
- generated_sql (text) - Generated SQL
- chart_type (text) - Recommended chart
- result_data (jsonb) - Query results
- created_at (timestamptz)
```

## Data Flow

### Query Processing Flow

```
1. User enters query
   ↓
2. Frontend validates input
   ↓
3. API request to /api/query
   ↓
4. Backend fetches table schema
   ↓
5. Schema + query sent to Gemini API
   ↓
6. Gemini generates SQL + chart recommendation
   ↓
7. Backend validates SQL (security check)
   ↓
8. SQL executed on Supabase
   ↓
9. Results + chart config returned
   ↓
10. Frontend renders visualization
```

### CSV Upload Flow

```
1. User uploads CSV file
   ↓
2. Frontend sends file to /api/upload-csv
   ↓
3. Backend parses CSV with pandas
   ↓
4. Schema analysis (column types)
   ↓
5. Metadata stored in csv_uploads table
   ↓
6. Sample data returned to frontend
   ↓
7. User can now query the new table
```

## AI Integration

### Gemini Prompt Engineering

The system uses a carefully crafted prompt template:

```
Context: Database schema with column types and sample data
Task: Convert natural language to SQL
Constraints:
  - SELECT queries only
  - PostgreSQL syntax
  - Proper GROUP BY for aggregations
  - Date-based queries use 'date' column
Output: JSON with SQL, chart type, axes, reasoning
```

### Chart Selection Logic

The AI uses these heuristics:

- **Line Chart**: Presence of date/time columns
- **Bar Chart**: Categorical groupings with numeric values
- **Pie Chart**: Part-to-whole relationships (single dimension)
- **Table**: Detailed listings or multi-dimensional data

## Security Architecture

### Defense Layers

1. **Input Validation**
   - Query length limits
   - Character whitelist
   - SQL keyword filtering

2. **Query Sanitization**
   - Only SELECT allowed
   - No DDL/DML statements
   - Parameterized queries where possible

3. **Database Security**
   - Row Level Security (RLS) enabled
   - Public policies for demo data
   - Separate table access controls

4. **API Security**
   - CORS restrictions
   - Rate limiting (recommended for production)
   - API key validation

## Scalability Considerations

### Current Architecture

- **Concurrent Users**: Suitable for 10-100 users
- **Query Complexity**: Handles moderate complexity
- **Data Volume**: Optimized for datasets < 1M rows

### Production Enhancements

1. **Caching Layer**
   - Redis for query result caching
   - Gemini response caching
   - Schema information caching

2. **Load Balancing**
   - Multiple FastAPI instances
   - Database connection pooling
   - CDN for static assets

3. **Monitoring**
   - Query performance metrics
   - AI API usage tracking
   - Error rate monitoring

## Performance Optimization

### Frontend

- Code splitting for chart libraries
- Lazy loading of components
- Memoization of expensive renders
- Debounced API calls

### Backend

- Database connection pooling
- Indexed columns (date, region, category)
- Query result pagination
- Async request handling

### Database

- Proper indexing strategy
- Query execution plan analysis
- Materialized views for common queries
- Partitioning for large tables

## Error Handling Strategy

### Frontend Errors

- Network failures: Retry with exponential backoff
- Invalid input: Client-side validation
- API errors: User-friendly error messages

### Backend Errors

- AI API failures: Fallback to rule-based parsing
- Database errors: Transaction rollback
- SQL syntax errors: Error reporting to user

### AI Errors

- Ambiguous queries: Request clarification
- Impossible queries: Explain limitations
- No data found: Suggest alternatives

## Future Enhancements

### Planned Features

1. **Multi-table Joins**: Query across multiple tables
2. **Custom Dashboards**: Save and share dashboards
3. **Real-time Data**: WebSocket updates
4. **Export Functionality**: PDF/Excel export
5. **User Authentication**: Personal dashboards
6. **Advanced Analytics**: Predictive models
7. **Mobile App**: React Native version

### Technical Debt

- Add comprehensive unit tests
- Implement integration tests
- Set up CI/CD pipeline
- Add API documentation (Swagger)
- Implement proper logging
- Add performance monitoring

## Technology Choices

### Why Next.js?

- Server-side rendering for better SEO
- API routes for backend proxying
- Built-in optimization
- Great developer experience

### Why FastAPI?

- Fast async request handling
- Automatic API documentation
- Type safety with Pydantic
- Easy Python integration

### Why Gemini?

- Strong natural language understanding
- Good at code generation (SQL)
- Competitive pricing
- Simple API integration

### Why Supabase?

- PostgreSQL with modern API
- Built-in authentication
- Real-time capabilities
- Generous free tier

### Why Recharts?

- React-friendly
- Good documentation
- Customizable
- Responsive by default

## Conclusion

This architecture provides a solid foundation for an AI-powered business intelligence tool, balancing simplicity with functionality while maintaining room for future enhancements.
