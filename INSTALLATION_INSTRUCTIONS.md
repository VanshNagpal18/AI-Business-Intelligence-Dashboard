# Complete Installation Instructions

Follow these instructions to set up and run the AI Business Intelligence Dashboard.

## What You Have

This project includes:
- ✅ Complete Next.js frontend
- ✅ Python FastAPI backend
- ✅ Database schema (already created in Supabase)
- ✅ Sample business data (Q3 2024 sales)
- ✅ All dependencies listed
- ✅ Comprehensive documentation
- ✅ Gemini API key (provided)

## What You Need to Configure

You only need to add **ONE thing**: Your Supabase credentials

## Step-by-Step Instructions

### Step 1: Get Supabase Credentials

The database is already set up with the schema and sample data. You just need to connect to it.

1. Log into [Supabase Dashboard](https://app.supabase.com/)
2. Select your project (the one where you ran the migrations)
3. Go to **Settings** → **API**
4. Copy these two values:
   - **Project URL** (looks like: `https://abcdefghijk.supabase.co`)
   - **Project API keys** → **anon public** (starts with `eyJ...`)

### Step 2: Configure Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a `.env` file:
   ```bash
   cp .env.example .env
   ```

3. Edit `backend/.env` with your text editor and add:
   ```env
   GEMINI_API_KEY=AIzaSyCAYS6W_LVuxZ4uPKB_Wfr257n-TZkiPd0
   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_KEY=your_anon_public_key_here
   ```

   Replace:
   - `https://your-project-id.supabase.co` with your actual Project URL
   - `your_anon_public_key_here` with your actual anon public key

### Step 3: Install Backend Dependencies

```bash
# Still in the backend directory

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Mac/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### Step 4: Install Frontend Dependencies

Open a **new terminal** (keep the first one open), and from the project root:

```bash
# Install Node.js dependencies
npm install
```

### Step 5: Start the Application

**Terminal 1 (Backend):**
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

**Terminal 2 (Frontend):**
```bash
npm run dev
```

You should see:
```
ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

### Step 6: Open the Application

1. Open your web browser
2. Go to: **http://localhost:3000**
3. You should see the AI Business Intelligence Dashboard homepage

### Step 7: Test with a Query

Try this query:
```
Show me total revenue by region
```

Click **"Generate Dashboard"** and you should see a bar chart with revenue data for all four regions.

## Configuration Files Summary

You need to configure **only one file**:

### backend/.env
```env
GEMINI_API_KEY=AIzaSyCAYS6W_LVuxZ4uPKB_Wfr257n-TZkiPd0
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_KEY=your_anon_public_key_here
```

The frontend `.env.local` is already configured to connect to `http://localhost:8000`.

## Verification Checklist

Before testing, verify:

- [ ] Backend terminal shows "Application startup complete"
- [ ] Frontend terminal shows "ready - started server"
- [ ] `backend/.env` file exists with all 3 variables
- [ ] Can access http://localhost:8000 (shows API info)
- [ ] Can access http://localhost:3000 (shows homepage)

## Common Issues

### Issue: "ModuleNotFoundError" in backend

**Solution:**
```bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Issue: "Connection refused" or "Failed to fetch"

**Solution:**
1. Make sure backend is running on port 8000
2. Check `backend/.env` has correct Supabase credentials
3. Try accessing http://localhost:8000 directly

### Issue: "No data found"

**Solution:**
1. Verify Supabase credentials in `backend/.env`
2. Check Supabase Dashboard → Table Editor for `sales_data` table
3. The table should have ~28 rows of sample data

### Issue: Backend starts but crashes on query

**Solution:**
1. Check Gemini API key is correct
2. Verify Supabase URL and key are correct
3. Check backend terminal for error messages

## What's Already Done

You **don't** need to:
- ❌ Create database tables (already done)
- ❌ Insert sample data (already done)
- ❌ Get Gemini API key (already provided)
- ❌ Configure frontend environment (already set)
- ❌ Install system dependencies (just Node & Python)

## System Requirements

- **Node.js**: Version 18 or higher
- **Python**: Version 3.9 or higher
- **RAM**: 4GB minimum
- **Disk Space**: 500MB for dependencies
- **Browser**: Modern browser (Chrome, Firefox, Safari, Edge)

## Ports Used

- **3000**: Frontend (Next.js)
- **8000**: Backend (FastAPI)

Make sure these ports are not in use by other applications.

## Optional: Use Startup Scripts

### Linux/Mac:
```bash
cd backend
chmod +x start.sh
./start.sh
```

### Windows:
```bash
cd backend
start.bat
```

These scripts will:
1. Create virtual environment if needed
2. Activate it
3. Install dependencies
4. Start the backend server

## Next Steps After Installation

1. **Try Example Queries**: Use the suggested queries on the homepage
2. **Explore Features**: Try the chat interface and CSV upload
3. **Read Documentation**: Check out README.md for full features
4. **Prepare Demo**: Review DEMO_QUERIES.md for presentation

## Support

If you encounter issues:

1. **Check terminals**: Look for error messages in both terminals
2. **Verify configuration**: Double-check `backend/.env` file
3. **Test backend alone**: Visit http://localhost:8000/api/health
4. **Check documentation**: See SETUP_GUIDE.md for detailed troubleshooting

## Ready for Development

Once running, you can:
- Modify queries in `app/page.tsx`
- Customize charts in `components/ChartDisplay.tsx`
- Update AI prompts in `backend/main.py`
- Add new features to the dashboard

## Ready for Deployment

The application is production-ready and can be deployed to:
- **Frontend**: Vercel, Netlify, AWS Amplify
- **Backend**: Heroku, Railway, AWS EC2
- **Database**: Already on Supabase (cloud-hosted)

See README.md for deployment instructions.

---

**Estimated Setup Time**: 10-15 minutes
**Difficulty**: Easy
**Prerequisites**: Node.js + Python installed

Happy analyzing! 🚀
