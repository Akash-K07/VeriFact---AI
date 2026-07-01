# 🛡️ VeriFact AI - Fake News Detection & Credibility Audit Dashboard

VeriFact AI is a next-generation machine learning and natural language processing (NLP) application designed to verify the authenticity of news articles, claim scripts, and publisher URLs instantly.

By combining a trained **scikit-learn TF-IDF classifier model** with reputation heuristics (domain age, author transparency, hosting CDN integrity) and a secure **Supabase database layer**, VeriFact AI equips global citizens with a tool to identify false information and propaganda.

---

## 🎨 Core Application Features

*   **🧠 AI Text Classifier (`/detect`):** Paste raw text articles or claim scripts to perform clinical semantic evaluation. An SVG circular progress meter displays the exact model confidence score in real time.
*   **🔗 News Link Verifier (`/check-link`):** Inspect publisher URLs to assess domain registry longevity, author credentials, and network host node trust ratings.
*   **📊 Interactive Metrics Dashboard (`/dashboard`):** Tracks audit ratios (Authentic vs. Deceptive checks) and daily chronologically grouped weekly trends using Area and Donut charts.
*   **📁 Identity-Restricted History (`/history`):** Browse past prediction audits, perform searches, filter by verdict type, and export report listings to CSV.
*   **👤 Secured Profiles (`/profile`):** Uploader to convert and save profile photos as base64 strings, manage name details, and view **User Usage Features** tracking activity hits.
*   **🎬 Cinematic Theme Toggles:** Dynamic dark/light switching featuring smooth transitions, cubic-bezier hover glows, and contrast-optimized background motion videos.

---

## ⚙️ Tech Stack & Architecture

### Frontend (Client)
*   **Core:** React 19 (Vite bundler)
*   **Styling:** Tailwind CSS v4 (Class-based custom variant switching)
*   **Visual Charts:** Recharts (Responsive area and radial components)
*   **Icons:** Lucide React

### Backend (API)
*   **Framework:** Flask (Python 3.x)
*   **Machine Learning:** Scikit-Learn, Numpy, and Pandas
*   **Classifier Model:** Pre-trained lexical TF-IDF estimator loaded via pickled serialization (`best_fake_news_model.pkl`)

### Database & Authorization (Storage)
*   **Provider:** Supabase (Postgres DDL)
*   **Authentication:** Supabase Auth (JWT bearer sessions)
*   **Security:** PostgreSQL Row Level Security (RLS) policies restricted to `auth.uid() = user_id` for data isolation.

---

## 📂 Project Directory Structure

```
fakeNews/
├── frontend/                  # React + Vite Client Application
│   ├── src/
│   │   ├── components/        # Reusable Layouts (Sidebar, Footer, Navbar)
│   │   ├── context/           # AuthContext (Supabase handlers, Toasts)
│   │   ├── pages/             # Route Workspace pages (Dashboard, History, etc.)
│   │   └── App.jsx            # Protected Route Configurations
│   ├── public/                # Loop background videos & assets
│   ├── package.json
│   └── vite.config.js
│
├── backend/                   # Flask Python API Server
│   ├── app.py                 # Endpoint Routers (/api/analyze, /api/history)
│   ├── best_fake_news_model.pkl  # Pickled scikit-learn model bundle
│   └── .env                   # Local credentials fallback
│
└── database_schema.sql        # Supabase Postgres schema & triggers
```

---

## 🚀 Local Installation & Setup

### 1. Database Setup (Supabase)
Create a Supabase project and execute the statements inside [database_schema.sql](database_schema.sql) in the SQL Editor console to initialize tables (`profiles`, `veracity_logs`, `user_sessions`, `feature_usage`), trigger sync functions, and establish Row Level Security (RLS) policies.

### 2. Run the Backend API
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Create your `.env` file containing your Supabase keys:
   ```env
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_KEY=your-anon-key
   ```
3. Install Python dependencies and launch the server:
   ```bash
   pip install flask scikit-learn numpy pandas
   python app.py
   ```
   *The Flask backend will start on port 5000.*

### 3. Run the Frontend Client
1. Navigate to the frontend folder:
   ```bash
   cd ../frontend
   ```
2. Install packages and start the Vite development server:
   ```bash
   npm install
   npm run dev
   ```
   *The client app will launch on http://localhost:5173.*

---

## ☁️ Deployment Guidelines

*   **Frontend (Vercel):** Set the Root Directory to `frontend`. Setup Vercel env vars:
    *   `VITE_SUPABASE_URL`
    *   `VITE_SUPABASE_ANON_KEY`
    *   `VITE_API_BASE` (point to public backend server endpoint)
*   **Backend (Render / Railway):** Host the `backend` folder on Render or Railway as a Web Service. Do not host the Python machine learning dependencies on serverless runtimes like Vercel to avoid package size limits.
