-- =====================================================
-- SUPABASE DATABASE SETUP FOR CYBER CAREER PATHS APP
-- =====================================================
-- 
-- INSTRUCTIONS:
-- 1. Go to your Supabase dashboard: https://supabase.com/dashboard
-- 2. Select your project: yimeeleofxwhhjescnmq
-- 3. Go to SQL Editor in the left sidebar
-- 4. Create a new query and paste this entire script
-- 5. Click "Run" to execute
-- 
-- This script will create the assessments table and set up proper permissions
-- =====================================================

-- Drop table if it exists (for clean setup)
DROP TABLE IF EXISTS public.assessments CASCADE;

-- Create the assessments table
CREATE TABLE public.assessments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    
    -- User identification (optional)
    email TEXT,
    name TEXT,
    
    -- Assessment responses stored as JSONB
    personality_responses JSONB NOT NULL DEFAULT '{}',
    skills_responses JSONB NOT NULL DEFAULT '{}',
    experience_responses JSONB NOT NULL DEFAULT '{}',
    
    -- Calculated results
    recommended_role TEXT NOT NULL,
    role_category TEXT NOT NULL CHECK (role_category IN ('technical', 'non-technical')),
    match_score INTEGER NOT NULL DEFAULT 0,
    
    -- Additional metadata
    completed_at TIMESTAMP WITH TIME ZONE,
    user_agent TEXT,
    ip_address INET,
    
    -- Constraints
    CONSTRAINT valid_match_score CHECK (match_score >= 0 AND match_score <= 100)
);

-- Create indexes for better performance
CREATE INDEX idx_assessments_created_at ON public.assessments(created_at DESC);
CREATE INDEX idx_assessments_role_category ON public.assessments(role_category);
CREATE INDEX idx_assessments_recommended_role ON public.assessments(recommended_role);
CREATE INDEX idx_assessments_completed_at ON public.assessments(completed_at DESC) WHERE completed_at IS NOT NULL;

-- Enable Row Level Security
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;

-- Drop any existing policies
DROP POLICY IF EXISTS "Allow anonymous inserts" ON public.assessments;
DROP POLICY IF EXISTS "Allow reading all records" ON public.assessments;

-- Create RLS policies
CREATE POLICY "Allow anonymous inserts" ON public.assessments
    FOR INSERT 
    WITH CHECK (true);

CREATE POLICY "Allow reading all records" ON public.assessments
    FOR SELECT 
    USING (true);

-- Grant permissions to anon and authenticated users
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT INSERT, SELECT ON public.assessments TO anon, authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

-- Insert a test record to verify everything works
INSERT INTO public.assessments (
    personality_responses,
    skills_responses,
    experience_responses,
    recommended_role,
    role_category,
    match_score,
    completed_at
) VALUES (
    '{"personality_1": "technical", "personality_2": "hands_on"}',
    '{"skills_1": "high", "skills_2": "experienced"}',
    '{"experience_1": "technical", "experience_2": "primary"}',
    'SOC Analyst',
    'technical',
    85,
    NOW()
);

-- Verify the table was created successfully
SELECT 
    'Table created successfully!' as status,
    COUNT(*) as test_records
FROM public.assessments;

-- Show table structure
SELECT 
    column_name,
    data_type,
    is_nullable,
    column_default
FROM information_schema.columns 
WHERE table_schema = 'public' 
  AND table_name = 'assessments'
ORDER BY ordinal_position;
