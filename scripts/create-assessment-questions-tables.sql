-- Create assessment questions table
CREATE TABLE IF NOT EXISTS assessment_questions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  
  -- Question details
  question_text TEXT NOT NULL,
  question_type VARCHAR(50) NOT NULL CHECK (question_type IN ('personality', 'skills', 'experience')),
  category VARCHAR(100),
  subcategory VARCHAR(100),
  
  -- Question configuration
  is_required BOOLEAN DEFAULT true,
  weight DECIMAL(3,2) DEFAULT 1.0,
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  
  -- Metadata
  created_by TEXT,
  updated_by TEXT
);

-- Create assessment question options table
CREATE TABLE IF NOT EXISTS assessment_question_options (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  question_id UUID NOT NULL REFERENCES assessment_questions(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  
  -- Option details
  option_text TEXT NOT NULL,
  option_value VARCHAR(50) NOT NULL,
  
  -- Scoring configuration
  technical_score INTEGER DEFAULT 0,
  non_technical_score INTEGER DEFAULT 0,
  
  -- Role-specific scoring (JSON for flexibility)
  role_scores JSONB DEFAULT '{}',
  
  -- Configuration
  order_index INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  
  -- Metadata
  created_by TEXT,
  updated_by TEXT
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_assessment_questions_type ON assessment_questions(question_type);
CREATE INDEX IF NOT EXISTS idx_assessment_questions_active ON assessment_questions(is_active);
CREATE INDEX IF NOT EXISTS idx_assessment_questions_order ON assessment_questions(order_index);
CREATE INDEX IF NOT EXISTS idx_assessment_question_options_question_id ON assessment_question_options(question_id);
CREATE INDEX IF NOT EXISTS idx_assessment_question_options_active ON assessment_question_options(is_active);
CREATE INDEX IF NOT EXISTS idx_assessment_question_options_order ON assessment_question_options(order_index);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_assessment_questions_updated_at 
    BEFORE UPDATE ON assessment_questions 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_assessment_question_options_updated_at 
    BEFORE UPDATE ON assessment_question_options 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security
ALTER TABLE assessment_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessment_question_options ENABLE ROW LEVEL SECURITY;

-- Create policies for admin access
CREATE POLICY "Allow admin full access to questions" ON assessment_questions
  FOR ALL USING (true);

CREATE POLICY "Allow admin full access to options" ON assessment_question_options
  FOR ALL USING (true);

-- Insert sample questions
INSERT INTO assessment_questions (question_text, question_type, category, order_index) VALUES
('How do you prefer to work on complex problems?', 'personality', 'work_style', 1),
('What motivates you most in your career?', 'personality', 'motivation', 2),
('How comfortable are you with technical documentation?', 'skills', 'technical_skills', 3),
('Do you have experience with network security?', 'experience', 'technical_experience', 4),
('Have you worked in a compliance or regulatory environment?', 'experience', 'non_technical_experience', 5);

-- Insert sample options for the first question
INSERT INTO assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index)
SELECT 
  q.id,
  'I like to dive deep into technical details and solve problems systematically',
  'technical_systematic',
  3,
  1,
  1
FROM assessment_questions q WHERE q.question_text = 'How do you prefer to work on complex problems?'

UNION ALL

SELECT 
  q.id,
  'I prefer to collaborate with others and focus on the big picture',
  'collaborative_strategic',
  1,
  3,
  2
FROM assessment_questions q WHERE q.question_text = 'How do you prefer to work on complex problems?'

UNION ALL

SELECT 
  q.id,
  'I like to research and analyze before taking action',
  'research_analytical',
  2,
  2,
  3
FROM assessment_questions q WHERE q.question_text = 'How do you prefer to work on complex problems?';
