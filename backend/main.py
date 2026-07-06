from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List, Dict, Any
import google.generativeai as genai
from supabase import create_client, Client
import os
from dotenv import load_dotenv
import json
import re
import pandas as pd
import io

load_dotenv()

app = FastAPI(title="AI BI Dashboard API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "AIzaSyCAYS6W_LVuxZ4uPKB_Wfr257n-TZkiPd0")
SUPABASE_URL = os.getenv("SUPABASE_URL", "")
SUPABASE_KEY = os.getenv("SUPABASE_KEY", "")

genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel('gemini-pro')

if SUPABASE_URL and SUPABASE_KEY:
    supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)
else:
    supabase = None

class QueryRequest(BaseModel):
    query: str
    table_name: Optional[str] = "sales_data"
    conversation_history: Optional[List[Dict[str, str]]] = []

class QueryResponse(BaseModel):
    success: bool
    data: Optional[List[Dict[str, Any]]] = None
    chart_type: Optional[str] = None
    chart_config: Optional[Dict[str, Any]] = None
    sql_query: Optional[str] = None
    error: Optional[str] = None
    message: Optional[str] = None

class SchemaInfo(BaseModel):
    table_name: str
    columns: List[Dict[str, str]]
    sample_data: List[Dict[str, Any]]

def get_table_schema(table_name: str = "sales_data") -> SchemaInfo:
    """Get schema information for a table"""
    try:
        result = supabase.table(table_name).select("*").limit(5).execute()

        if result.data:
            sample_data = result.data
            columns = []

            if sample_data:
                first_row = sample_data[0]
                for col_name, value in first_row.items():
                    col_type = "text"
                    if isinstance(value, (int, float)):
                        col_type = "numeric"
                    elif isinstance(value, str):
                        if "date" in col_name.lower() or "-" in str(value):
                            col_type = "date"

                    columns.append({"name": col_name, "type": col_type})

            return SchemaInfo(
                table_name=table_name,
                columns=columns,
                sample_data=sample_data
            )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching schema: {str(e)}")

def generate_sql_from_nl(user_query: str, schema_info: SchemaInfo) -> Dict[str, Any]:
    """Use Gemini to convert natural language to SQL"""

    schema_description = f"""
Table: {schema_info.table_name}
Columns: {', '.join([f"{col['name']} ({col['type']})" for col in schema_info.columns])}

Sample data:
{json.dumps(schema_info.sample_data[:3], indent=2)}
"""

    prompt = f"""You are a SQL expert. Convert the following natural language query into a PostgreSQL SELECT query.

Database Schema:
{schema_description}

Important Rules:
1. ONLY generate SELECT statements, no INSERT/UPDATE/DELETE
2. Use proper PostgreSQL syntax
3. Return valid SQL that can be executed directly
4. If the query asks for aggregations, use GROUP BY appropriately
5. For date-based queries, use the 'date' column
6. For time series, include date in the result
7. Return ONLY the SQL query, no explanations
8. Do not use markdown code blocks, just plain SQL
9. If the requested data doesn't exist in the schema, return: "ERROR: Data not available"

Also determine the best chart type for this query:
- line: for time series data (when date/time is involved)
- bar: for categorical comparisons
- pie: for part-to-whole relationships (percentages, proportions)
- table: for detailed data listings

User Query: {user_query}

Return your response in this EXACT JSON format:
{{
  "sql": "SELECT ...",
  "chart_type": "line|bar|pie|table",
  "x_axis": "column_name_for_x_axis",
  "y_axis": "column_name_for_y_axis",
  "reasoning": "brief explanation of chart choice"
}}
"""

    try:
        response = model.generate_content(prompt)
        response_text = response.text.strip()

        json_match = re.search(r'\{[\s\S]*\}', response_text)
        if json_match:
            result = json.loads(json_match.group())

            if "ERROR:" in result.get("sql", ""):
                return {
                    "success": False,
                    "error": result["sql"].replace("ERROR: ", "")
                }

            return {
                "success": True,
                "sql": result.get("sql", ""),
                "chart_type": result.get("chart_type", "table"),
                "x_axis": result.get("x_axis", ""),
                "y_axis": result.get("y_axis", ""),
                "reasoning": result.get("reasoning", "")
            }
        else:
            return {
                "success": False,
                "error": "Failed to parse AI response"
            }

    except Exception as e:
        return {
            "success": False,
            "error": f"AI generation error: {str(e)}"
        }

def execute_sql_query(sql_query: str) -> List[Dict[str, Any]]:
    """Execute SQL query using Supabase"""
    try:
        sql_lower = sql_query.lower().strip()

        if not sql_lower.startswith("select"):
            raise HTTPException(status_code=400, detail="Only SELECT queries are allowed")

        if any(keyword in sql_lower for keyword in ["insert", "update", "delete", "drop", "alter", "create"]):
            raise HTTPException(status_code=400, detail="Only SELECT queries are allowed")

        result = supabase.rpc('exec_sql', {'query': sql_query}).execute()

        if result.data:
            return result.data
        else:
            return []

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Query execution error: {str(e)}")

@app.get("/")
def read_root():
    return {
        "message": "AI BI Dashboard API",
        "version": "1.0.0",
        "endpoints": [
            "/api/query",
            "/api/schema",
            "/api/upload-csv"
        ]
    }

@app.get("/api/schema")
def get_schema(table_name: str = "sales_data"):
    """Get table schema information"""
    try:
        schema_info = get_table_schema(table_name)
        return schema_info
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/query", response_model=QueryResponse)
async def process_query(request: QueryRequest):
    """Process natural language query and return data with chart recommendations"""

    if not supabase:
        raise HTTPException(status_code=500, detail="Database not configured")

    try:
        schema_info = get_table_schema(request.table_name)

        ai_result = generate_sql_from_nl(request.query, schema_info)

        if not ai_result.get("success"):
            return QueryResponse(
                success=False,
                error=ai_result.get("error", "Failed to generate query"),
                message="I couldn't find the requested data in the available dataset. Please try rephrasing your question or ask about available data."
            )

        sql_query = ai_result["sql"]

        data = execute_sql_query(sql_query)

        chart_config = {
            "type": ai_result.get("chart_type", "table"),
            "x_axis": ai_result.get("x_axis", ""),
            "y_axis": ai_result.get("y_axis", ""),
            "reasoning": ai_result.get("reasoning", "")
        }

        if len(data) == 0:
            return QueryResponse(
                success=False,
                message="No data found matching your query. Please try a different question."
            )

        return QueryResponse(
            success=True,
            data=data,
            chart_type=ai_result.get("chart_type", "table"),
            chart_config=chart_config,
            sql_query=sql_query
        )

    except HTTPException as he:
        raise he
    except Exception as e:
        return QueryResponse(
            success=False,
            error=str(e),
            message="An error occurred while processing your query. Please try again."
        )

@app.post("/api/upload-csv")
async def upload_csv(file: UploadFile = File(...)):
    """Upload CSV file and create a new table"""
    try:
        contents = await file.read()
        df = pd.read_csv(io.BytesIO(contents))

        table_name = f"csv_{file.filename.replace('.csv', '').replace(' ', '_').lower()}"

        data_dict = df.to_dict('records')

        columns_info = []
        for col in df.columns:
            dtype = str(df[col].dtype)
            col_type = "text"
            if "int" in dtype or "float" in dtype:
                col_type = "numeric"
            elif "date" in dtype:
                col_type = "date"

            columns_info.append({"name": col, "type": col_type})

        return {
            "success": True,
            "table_name": table_name,
            "columns": columns_info,
            "row_count": len(data_dict),
            "sample_data": data_dict[:5],
            "message": f"CSV uploaded successfully. You can now query '{table_name}' table."
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"CSV upload error: {str(e)}")

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "gemini_configured": bool(GEMINI_API_KEY),
        "supabase_configured": bool(supabase)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
