-- Create job_postings table for the admin interface
CREATE TABLE IF NOT EXISTS job_postings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  
  -- Basic job information
  title TEXT NOT NULL,
  company TEXT NOT NULL,
  location TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('full-time', 'part-time', 'contract', 'internship')),
  category TEXT NOT NULL CHECK (category IN ('technical', 'non-technical')),
  
  -- Salary information
  salary_min INTEGER,
  salary_max INTEGER,
  salary_range TEXT,
  
  -- Job details
  description TEXT NOT NULL,
  requirements TEXT NOT NULL,
  benefits TEXT,
  
  -- Application information
  application_url TEXT,
  contact_email TEXT,
  
  -- Job flags
  is_remote BOOLEAN DEFAULT false,
  is_urgent BOOLEAN DEFAULT false,
  
  -- Status management
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'paused', 'closed')),
  
  -- Metadata
  views_count INTEGER DEFAULT 0,
  applications_count INTEGER DEFAULT 0,
  
  -- Search and filtering
  tags TEXT[],
  experience_level TEXT CHECK (experience_level IN ('entry', 'mid', 'senior', 'executive')),
  
  CONSTRAINT valid_salary_range CHECK (
    (salary_min IS NULL AND salary_max IS NULL) OR 
    (salary_min IS NOT NULL AND salary_max IS NOT NULL AND salary_min <= salary_max)
  )
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_job_postings_status ON job_postings(status);
CREATE INDEX IF NOT EXISTS idx_job_postings_category ON job_postings(category);
CREATE INDEX IF NOT EXISTS idx_job_postings_type ON job_postings(type);
CREATE INDEX IF NOT EXISTS idx_job_postings_created_at ON job_postings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_job_postings_company ON job_postings(company);
CREATE INDEX IF NOT EXISTS idx_job_postings_location ON job_postings(location);

-- Create full-text search index
CREATE INDEX IF NOT EXISTS idx_job_postings_search ON job_postings 
USING gin(to_tsvector('english', title || ' ' || company || ' ' || description));

-- Enable Row Level Security
ALTER TABLE job_postings ENABLE ROW LEVEL SECURITY;

-- Create policies for job postings
CREATE POLICY "Allow public read for active jobs" ON job_postings
  FOR SELECT USING (status = 'active');

CREATE POLICY "Allow admin full access" ON job_postings
  FOR ALL USING (true);

-- Grant permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON job_postings TO anon;
GRANT ALL ON job_postings TO authenticated;

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_job_postings_updated_at 
    BEFORE UPDATE ON job_postings 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Insert sample job postings
INSERT INTO job_postings (
  title, company, location, type, category, salary_min, salary_max,
  description, requirements, benefits, application_url, contact_email,
  is_remote, is_urgent, status, experience_level, tags
) VALUES 
(
  'SOC Analyst I',
  'CyberSecure Corp',
  'Remote',
  'full-time',
  'technical',
  55000,
  70000,
  'We are seeking a SOC Analyst to monitor security events and respond to incidents in our 24/7 Security Operations Center. You will be responsible for analyzing security alerts, investigating potential threats, and coordinating incident response activities.',
  '• Bachelor''s degree in Cybersecurity, Information Technology, or related field
• 1-2 years of experience in security monitoring or IT operations
• Knowledge of SIEM tools (Splunk, QRadar, or similar)
• Understanding of network protocols and security concepts
• Strong analytical and problem-solving skills
• Excellent written and verbal communication skills',
  '• Competitive salary and performance bonuses
• Comprehensive health, dental, and vision insurance
• 401(k) with company matching
• Flexible work arrangements and remote work options
• Professional development and certification reimbursement
• 20 days PTO plus holidays',
  'https://cybersecurecorp.com/careers/soc-analyst',
  'hr@cybersecurecorp.com',
  true,
  false,
  'active',
  'entry',
  ARRAY['soc', 'monitoring', 'siem', 'incident-response']
),
(
  'GRC Specialist',
  'Compliance Solutions Inc',
  'New York, NY',
  'full-time',
  'non-technical',
  65000,
  85000,
  'Join our team as a GRC Specialist to help organizations navigate complex regulatory requirements and build robust governance frameworks. You will work with clients to assess risks, develop policies, and ensure compliance with industry standards.',
  '• Bachelor''s degree in Business, Law, Information Systems, or related field
• 2-3 years of experience in compliance, audit, or risk management
• Knowledge of regulatory frameworks (SOX, HIPAA, PCI DSS, GDPR)
• Experience with GRC tools and risk assessment methodologies
• Strong attention to detail and organizational skills
• Excellent communication and presentation abilities',
  '• Competitive salary with annual reviews
• Full health benefits package
• Professional development opportunities
• Flexible hybrid work model
• Company-sponsored training and certifications
• Collaborative and supportive work environment',
  'https://compliancesolutions.com/careers',
  'careers@compliancesolutions.com',
  false,
  false,
  'active',
  'mid',
  ARRAY['grc', 'compliance', 'risk-management', 'audit']
),
(
  'Penetration Tester',
  'RedTeam Security',
  'Austin, TX',
  'contract',
  'technical',
  80000,
  120000,
  'We are looking for an experienced Penetration Tester to join our red team. You will conduct comprehensive security assessments, identify vulnerabilities, and provide detailed reports with remediation recommendations.',
  '• Bachelor''s degree in Cybersecurity or equivalent experience
• 3+ years of hands-on penetration testing experience
• Proficiency with testing tools (Metasploit, Burp Suite, Nmap, etc.)
• Knowledge of web application security and network protocols
• Experience with scripting languages (Python, PowerShell, Bash)
• Relevant certifications (OSCP, CEH, GPEN) preferred',
  '• Competitive contract rates
• Flexible schedule and remote work options
• Access to cutting-edge security tools and training
• Opportunity to work with diverse clients and technologies
• Potential for contract-to-hire conversion',
  'https://redteamsecurity.com/apply',
  'jobs@redteamsecurity.com',
  true,
  true,
  'active',
  'senior',
  ARRAY['penetration-testing', 'red-team', 'vulnerability-assessment', 'ethical-hacking']
);

-- Verify the table was created successfully
SELECT 
  'Job postings table created successfully!' as status,
  COUNT(*) as sample_jobs
FROM job_postings;
