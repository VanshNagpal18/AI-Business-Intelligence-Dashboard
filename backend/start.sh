#!/bin/bash

echo "Starting AI BI Dashboard Backend..."
echo ""

if [ ! -d "venv" ]; then
    echo "Virtual environment not found. Creating one..."
    python3 -m venv venv
    echo "✓ Virtual environment created"
fi

source venv/bin/activate

if [ ! -f ".env" ]; then
    echo "⚠️  Warning: .env file not found!"
    echo "Please create .env file with your credentials"
    echo "Example:"
    echo "  GEMINI_API_KEY=your_key_here"
    echo "  SUPABASE_URL=your_url_here"
    echo "  SUPABASE_KEY=your_key_here"
    exit 1
fi

echo "Installing/updating dependencies..."
pip install -q -r requirements.txt
echo "✓ Dependencies ready"
echo ""

echo "Starting FastAPI server..."
echo "Backend will be available at: http://localhost:8000"
echo ""

uvicorn main:app --reload --host 0.0.0.0 --port 8000
