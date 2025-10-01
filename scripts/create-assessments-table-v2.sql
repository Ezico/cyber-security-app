-- Drop table if it exists (for testing purposes)
-- DROP TABLE IF EXISTS assessments;

-- Create assessments table with proper structure
CREATE TABLE IF NOT EXISTS assessments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  
  -- User identification (optional)
  email TEXT,
  name TEXT,
  
  -- Assessment responses (using JSONB for better performance)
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
  ip_address INET
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_assessments_created_at ON assessments(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_assessments_role_category ON assessments(role_category);
CREATE INDEX IF NOT EXISTS idx_assessments_recommended_role ON assessments(recommended_role);
CREATE INDEX IF NOT EXISTS idx_assessments_completed_at ON assessments(completed_at DESC);

-- Enable Row Level Security
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Allow anonymous inserts" ON assessments;
DROP POLICY IF EXISTS "Allow reading own records" ON assessments;

-- Create policies for data access
CREATE POLICY "Allow anonymous inserts" ON assessments
  FOR INSERT WITH CHECK (true);

-- Allow reading all records (you can restrict this later if needed)
CREATE POLICY "Allow reading all records" ON assessments
  FOR SELECT USING (true);

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon;
GRANT INSERT, SELECT ON assessments TO anon;

-- Test the table structure
SELECT 
  column_name, 
  data_type, 
  is_nullable,
  column_default
FROM information_schema.columns 
WHERE table_name = 'assessments' 
ORDER BY ordinal_position;
