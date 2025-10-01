-- Create assessments table
CREATE TABLE IF NOT EXISTS assessments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  
  -- User identification (optional)
  email TEXT,
  name TEXT,
  
  -- Assessment responses
  personality_responses JSONB NOT NULL,
  skills_responses JSONB NOT NULL,
  experience_responses JSONB NOT NULL,
  
  -- Calculated results
  recommended_role TEXT,
  role_category TEXT, -- 'technical' or 'non-technical'
  match_score INTEGER,
  
  -- Additional metadata
  completed_at TIMESTAMP WITH TIME ZONE,
  user_agent TEXT,
  ip_address INET
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_assessments_created_at ON assessments(created_at);
CREATE INDEX IF NOT EXISTS idx_assessments_role_category ON assessments(role_category);
CREATE INDEX IF NOT EXISTS idx_assessments_recommended_role ON assessments(recommended_role);

-- Enable Row Level Security (optional)
ALTER TABLE assessments ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows anyone to insert (for anonymous submissions)
CREATE POLICY "Allow anonymous inserts" ON assessments
  FOR INSERT WITH CHECK (true);

-- Create a policy that allows reading own records (if email is provided)
CREATE POLICY "Allow reading own records" ON assessments
  FOR SELECT USING (auth.jwt() ->> 'email' = email OR email IS NULL);
