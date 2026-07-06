# Quick Setup Guide

Follow these steps to get the AI Business Intelligence Dashboard running on your local machine.

## Step-by-Step Setup

### Step 1: Install Prerequisites

Ensure you have the following installed:
- **Node.js** (version 18 or higher): [Download here](https://nodejs.org/)
- **Python** (version 3.9 or higher): [Download here](https://www.python.org/)
- **Git**: [Download here](https://git-scm.com/)

Verify installations:
```bash
node --version
python --version
git --version
```

### Step 2: Get Your Credentials

#### Gemini API Key
Your Gemini API key is: `AIzaSyCAYS6W_LVuxZ4uPKB_Wfr257n-TZkiPd0`

#### Supabase Credentials
1. Go to [Supabase Dashboard](https://app.supabase.com/)
2. Create a new project or select existing one
3. Navigate to Settings > API
4. Copy:
   - Project URL (looks like: `https://xxxxx.supabase.co`)
   - Anon/Public Key (starts with `eyJ...`)

### Step 3: Set Up Backend

Open a terminal and run:

```bash
# Navigate to backend directory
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

Now edit `backend/.env` and add your credentials:
```env
GEMINI_API_KEY=AIzaSyCAYS6W_LVuxZ4uPKB_Wfr257n-TZkiPd0
SUPABASE_URL=your_supabase_project_url_here
SUPABASE_KEY=your_supabase_anon_key_here
```

### Step 4: Set Up Database

The database tables are already created with sample data! No additional setup needed.

If you want to verify the data:
1. Go to Supabase Dashboard
2. Click on "Table Editor"
3. You should see `sales_data` table with Q3 2024 sales records

### Step 5: Set Up Frontend

Open a **new terminal** (keep the backend terminal open) and run:

```bash
# Navigate to project root (if in backend, go up one level)
cd ..

# Install frontend dependencies
npm install

# Create environment file
cp .env.local.example .env.local
```

The `.env.local` file is already configured with:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Step 6: Start the Application

#### Terminal 1 - Backend
```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete.
```

#### Terminal 2 - Frontend
```bash
npm run dev
```

You should see:
```
- ready started server on 0.0.0.0:3000
- Local: http://localhost:3000
```

### Step 7: Open the Application

1. Open your browser
2. Navigate to `http://localhost:3000`
3. You should see the AI Business Intelligence Dashboard homepage

## Testing the Application

Try these queries to test if everything is working:

1. **Simple Query**: "Show me total revenue by region"
2. **Time Series**: "Display monthly sales for Q3 2024"
3. **Comparison**: "Compare Electronics vs Furniture revenue"

## Troubleshooting

### Issue: Backend fails to start

**Error**: `ModuleNotFoundError: No module named 'fastapi'`

**Solution**: Make sure virtual environment is activated and dependencies are installed:
```bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Issue: Frontend can't connect to backend

**Error**: `Failed to fetch` or connection refused

**Solution**:
1. Ensure backend is running on port 8000
2. Check `NEXT_PUBLIC_API_URL` in `.env.local` is `http://localhost:8000`
3. Try accessing `http://localhost:8000` in browser - you should see API info

### Issue: No data in charts

**Solution**:
1. Check Supabase credentials in `backend/.env`
2. Verify database has data (check Supabase Dashboard > Table Editor)
3. Look at the "Query Details" tab in the dashboard to see the generated SQL

### Issue: Gemini API errors

**Error**: API key invalid or quota exceeded

**Solution**:
1. Verify API key in `backend/.env`
2. Check [Google AI Studio](https://makersuite.google.com/app/apikey) for quota limits
3. The provided key should work: `AIzaSyCAYS6W_LVuxZ4uPKB_Wfr257n-TZkiPd0`

## Next Steps

- Upload your own CSV file to analyze custom data
- Try the chat feature to refine your analysis
- Experiment with different types of questions
- Check the generated SQL to understand how queries are built

## Support

If you encounter any issues:
1. Check the console logs (both frontend and backend terminals)
2. Verify all environment variables are set correctly
3. Ensure all prerequisites are installed
4. Check that ports 3000 and 8000 are not in use by other applications

## Video Tutorial

For a visual walkthrough, check out the demo video in the repository.
