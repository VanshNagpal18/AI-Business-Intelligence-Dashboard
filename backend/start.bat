@echo off
echo Starting AI BI Dashboard Backend...
echo.

if not exist venv (
    echo Virtual environment not found. Creating one...
    python -m venv venv
    echo Virtual environment created
)

call venv\Scripts\activate.bat

if not exist .env (
    echo Warning: .env file not found!
    echo Please create .env file with your credentials
    echo Example:
    echo   GEMINI_API_KEY=your_key_here
    echo   SUPABASE_URL=your_url_here
    echo   SUPABASE_KEY=your_key_here
    exit /b 1
)

echo Installing/updating dependencies...
pip install -q -r requirements.txt
echo Dependencies ready
echo.

echo Starting FastAPI server...
echo Backend will be available at: http://localhost:8000
echo.

uvicorn main:app --reload --host 0.0.0.0 --port 8000
