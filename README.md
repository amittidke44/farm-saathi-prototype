# FarmSaathi Backend Starter Kit (Free-Tier Ready)

Connects your static GitHub Pages app (`amittidke44.github.io/farm-saathi-prototype`) to:
1. **Live Gemini AI + Leaf Photo Disease Screening** (`POST /api/chat`) in all 9 Indian languages.
2. **Live APMC Mandi Prices** (`GET /api/mandi?state=Maharashtra&district=Nagpur`) via `data.gov.in` (Agmarknet).
3. **Supabase Database Schema** (`supabase-schema.sql`) for real farmer accounts, shared community posts, soil records, and profit diary.

## 5-Minute Free Deployment (Render or Vercel)

### Step 1: Push this folder to a new GitHub repo
Create a new repo (e.g., `farmsaathi-backend`) and upload all files from this ZIP (`package.json`, `server.js`, `vercel.json`, `.env.example`, `supabase-schema.sql`).

### Step 2: Deploy Free on Render.com (or Vercel.com)
- **On Render:** Click **New → Web Service** → connect `farmsaathi-backend` → Build Command: `npm install` → Start Command: `npm start`.
- **On Vercel:** Click **Add New Project** → import `farmsaathi-backend` → Deploy (uses `vercel.json` automatically).

### Step 3: Add Environment Variables in Render / Vercel Dashboard
- `GEMINI_API_KEY` — Free key from [Google AI Studio](https://aistudio.google.com/apikey)
- `ALLOWED_ORIGIN` — `https://amittidke44.github.io`
- `DATA_GOV_API_KEY` *(optional)* — Free key from [data.gov.in](https://data.gov.in) for live APMC mandi prices

### Step 4: Connect Your `index.html` (1 Line!)
Open `index.html` in `amittidke44/farm-saathi-prototype`, find:
```js
const AI_API_URL='';
```
Replace it with your deployed backend URL:
```js
const AI_API_URL='https://your-backend-url.onrender.com/api/chat';
```
Commit to `main` — your app now uses live Gemini AI whenever online and automatically falls back to the built-in offline helper when farmers lose signal in the field!

### Step 5 (Optional): Set Up Shared Community & Cloud Records on Supabase
1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New query**, paste the contents of `supabase-schema.sql`, and click **Run**.
