# Quick Start Guide - 5 Minutes to Dashboard

Get the AI Business Intelligence Dashboard running in 5 minutes!

## Prerequisites Check

```bash
# Check if you have Node.js (need 18+)
node --version

# Check if you have Python (need 3.9+)
python --version
```

If either is missing, install from:
- Node.js: https://nodejs.org/
- Python: https://www.python.org/

## 1. Get Supabase Credentials (2 minutes)

1. Go to https://app.supabase.com/
2. Sign in or create account
3. Create new project or select existing
4. Go to: Settings → API
5. Copy:
   - **Project URL** (e.g., `https://xxxxx.supabase.co`)
   - **anon public** key (starts with `eyJ...`)

## 2. Setup Backend (2 minutes)

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate it
source venv/bin/activate       # Mac/Linux
# OR
venv\Scripts\activate          # Windows

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
```

**Edit `backend/.env` with:**
```env
GEMINI_API_KEY=AIzaSyCAYS6W_LVuxZ4uPKB_Wfr257n-TZkiPd0
SUPABASE_URL=paste_your_url_here
SUPABASE_KEY=paste_your_key_here
```

**Start backend:**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Keep this terminal open!

## 3. Setup Frontend (1 minute)

Open a **NEW terminal**:

```bash
# From project root directory
npm install

# Start frontend
npm run dev
```

## 4. Open & Test

1. Open browser: http://localhost:3000
2. Try query: **"Show me total revenue by region"**
3. Click "Generate Dashboard"

## That's It!

You should see a beautiful dashboard with charts.

## Quick Troubleshooting

**Backend won't start?**
- Make sure virtual environment is activated
- Check .env file has all 3 values

**Frontend shows connection error?**
- Ensure backend is running (Terminal 1)
- Check http://localhost:8000 shows API info

**No data in chart?**
- Verify Supabase credentials in backend/.env
- Check Supabase dashboard has `sales_data` table

## Next Steps

- Try more example queries from the homepage
- Upload a CSV file
- Use the chat feature for follow-ups
- Read README.md for full documentation

## Need Help?

See SETUP_GUIDE.md for detailed troubleshooting.
