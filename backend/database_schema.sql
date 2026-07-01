-- ===================================================
-- TRUTHLENS AI - SUPABASE SCHEMA DEFINITIONS
-- ===================================================

-- 1. FAKE NEWS / VERACITY INFERENCE LOGS
CREATE TABLE IF NOT EXISTS public.veracity_logs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    user_id UUID, -- Optional: links to auth.users if logged in
    type VARCHAR(10) NOT NULL, -- 'url' or 'text'
    title TEXT,
    input_value TEXT NOT NULL,
    prediction VARCHAR(20) NOT NULL, -- 'Authentic', 'Deceptive', 'Ambiguous'
    confidence INTEGER NOT NULL, -- 0 to 100
    risk_level VARCHAR(20) NOT NULL, -- 'Safe', 'Low Risk', 'High Risk'
    details JSONB
);

-- Enable RLS and Policies for veracity_logs
ALTER TABLE public.veracity_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow public read of veracity_logs" ON public.veracity_logs FOR SELECT USING (true);
CREATE POLICY "Allow public insert of veracity_logs" ON public.veracity_logs FOR INSERT WITH CHECK (true);


-- 2. USER PROFILES
-- Automatically synced with Supabase's auth.users table
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    updated_at TIMESTAMP WITH TIME ZONE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT
);

-- Trigger to automatically create a profile record when a user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name)
    VALUES (
        new.id, 
        new.email, 
        coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', 'New User')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop trigger if exists and recreate
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- 3. USER SESSIONS (Log-In & Log-Out Events)
CREATE TABLE IF NOT EXISTS public.user_sessions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL,
    event_type VARCHAR(20) NOT NULL, -- 'login' or 'logout'
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS and Policies for user_sessions
ALTER TABLE public.user_sessions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow insert sessions" ON public.user_sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow select sessions" ON public.user_sessions FOR SELECT USING (true);


-- 4. FEATURE USAGE TRACKER
-- Tracks which user used which features: 'email_checker', 'harmful_email', 'fake_news_detection'
CREATE TABLE IF NOT EXISTS public.feature_usage (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT,
    feature_name VARCHAR(50) NOT NULL, -- 'email_checker', 'harmful_email', 'fake_news_detection'
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS and Policies for feature_usage
ALTER TABLE public.feature_usage ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow insert feature_usage" ON public.feature_usage FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow select feature_usage" ON public.feature_usage FOR SELECT USING (true);
