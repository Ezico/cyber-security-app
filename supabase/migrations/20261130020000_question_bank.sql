-- Question bank: makes the database the single source of assessment questions.
-- 1. Adds section keys/order, question keys/sections/multi-select.
-- 2. Removes the open "anyone can edit" policies (edits go through the
--    super-admin API; the assessment reads through a server route).
-- 3. Replaces the 5 unused placeholder questions with the 15 questions the
--    assessment currently shows, with points copied from the scoring code.

alter table public.sections
  add column if not exists key text,
  add column if not exists order_index integer not null default 0,
  add column if not exists is_active boolean not null default true,
  add column if not exists updated_at timestamptz not null default now();
create unique index if not exists sections_key_unique on public.sections(key);

alter table public.assessment_questions
  add column if not exists question_key text,
  add column if not exists section_id uuid references public.sections(id) on delete cascade,
  add column if not exists is_multi_select boolean not null default false;
create unique index if not exists assessment_questions_key_unique on public.assessment_questions(question_key);
create index if not exists assessment_questions_section_idx on public.assessment_questions(section_id, order_index);

drop policy if exists "Allow admin full access to questions" on public.assessment_questions;
drop policy if exists "Allow admin full access to options" on public.assessment_question_options;

-- Replace placeholder content
delete from public.assessment_question_options;
delete from public.assessment_questions;
delete from public.sections;

insert into public.sections (key, title, description, order_index) values ('personality', 'Personality Assessment', 'Let''s understand how you prefer to work and interact.', 1);
insert into public.assessment_questions (question_key, section_id, question_text, question_type, category, is_multi_select, order_index, is_required, is_active)
  values ('personality_1', (select id from public.sections where key = 'personality'), 'When solving problems, I prefer to:', 'personality', 'personality', false, 1, true, true);
insert into public.assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index, is_active) values
  ((select id from public.assessment_questions where question_key = 'personality_1'), 'Dive into technical details and find concrete solutions', 'technical', 2, 0, 1, true),
  ((select id from public.assessment_questions where question_key = 'personality_1'), 'Look at the big picture and develop strategic approaches', 'strategic', 0, 2, 2, true);
insert into public.assessment_questions (question_key, section_id, question_text, question_type, category, is_multi_select, order_index, is_required, is_active)
  values ('personality_2', (select id from public.sections where key = 'personality'), 'I''m most energized when I''m:', 'personality', 'personality', false, 2, true, true);
insert into public.assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index, is_active) values
  ((select id from public.assessment_questions where question_key = 'personality_2'), 'Working hands-on with tools and technologies', 'hands_on', 2, 0, 1, true),
  ((select id from public.assessment_questions where question_key = 'personality_2'), 'Planning, organizing, and coordinating efforts', 'planning', 0, 2, 2, true);
insert into public.assessment_questions (question_key, section_id, question_text, question_type, category, is_multi_select, order_index, is_required, is_active)
  values ('personality_3', (select id from public.sections where key = 'personality'), 'When learning something new, I prefer to:', 'personality', 'personality', false, 3, true, true);
insert into public.assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index, is_active) values
  ((select id from public.assessment_questions where question_key = 'personality_3'), 'Practice and experiment until I master it', 'practical', 1, 0, 1, true),
  ((select id from public.assessment_questions where question_key = 'personality_3'), 'Understand the concepts and principles first', 'conceptual', 0, 1, 2, true);
insert into public.assessment_questions (question_key, section_id, question_text, question_type, category, is_multi_select, order_index, is_required, is_active)
  values ('personality_4', (select id from public.sections where key = 'personality'), 'In a team setting, I naturally tend to:', 'personality', 'personality', false, 4, true, true);
insert into public.assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index, is_active) values
  ((select id from public.assessment_questions where question_key = 'personality_4'), 'Focus deeply on my specific area of expertise', 'specialist', 1, 0, 1, true),
  ((select id from public.assessment_questions where question_key = 'personality_4'), 'Connect different areas and coordinate between team members', 'generalist', 0, 1, 2, true);
insert into public.assessment_questions (question_key, section_id, question_text, question_type, category, is_multi_select, order_index, is_required, is_active)
  values ('personality_5', (select id from public.sections where key = 'personality'), 'I find more satisfaction in:', 'personality', 'personality', false, 5, true, true);
insert into public.assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index, is_active) values
  ((select id from public.assessment_questions where question_key = 'personality_5'), 'Building and implementing technical solutions', 'building', 2, 0, 1, true),
  ((select id from public.assessment_questions where question_key = 'personality_5'), 'Guiding policy decisions and organizational improvements', 'guiding', 0, 2, 2, true);

insert into public.sections (key, title, description, order_index) values ('skills', 'Skills Assessment', 'Let''s identify your current skills and strengths.', 2);
insert into public.assessment_questions (question_key, section_id, question_text, question_type, category, is_multi_select, order_index, is_required, is_active)
  values ('skills_1', (select id from public.sections where key = 'skills'), 'Rate your comfort level with computer systems and networks:', 'skills', 'skills', false, 1, true, true);
insert into public.assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index, is_active) values
  ((select id from public.assessment_questions where question_key = 'skills_1'), 'Very comfortable - I can troubleshoot and configure systems', 'high', 3, 0, 1, true),
  ((select id from public.assessment_questions where question_key = 'skills_1'), 'Moderately comfortable - I can use systems but not configure them', 'medium', 1, 0, 2, true),
  ((select id from public.assessment_questions where question_key = 'skills_1'), 'Basic user - I use computers but don''t modify settings', 'low', 0, 0, 3, true);
insert into public.assessment_questions (question_key, section_id, question_text, question_type, category, is_multi_select, order_index, is_required, is_active)
  values ('skills_2', (select id from public.sections where key = 'skills'), 'How would you describe your experience with coding or scripting?', 'skills', 'skills', false, 2, true, true);
insert into public.assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index, is_active) values
  ((select id from public.assessment_questions where question_key = 'skills_2'), 'I''ve written code professionally or for personal projects', 'experienced', 3, 0, 1, true),
  ((select id from public.assessment_questions where question_key = 'skills_2'), 'I''ve done some basic scripting or taken coding courses', 'some', 1, 0, 2, true),
  ((select id from public.assessment_questions where question_key = 'skills_2'), 'I have little to no coding experience', 'none', 0, 0, 3, true);
insert into public.assessment_questions (question_key, section_id, question_text, question_type, category, is_multi_select, order_index, is_required, is_active)
  values ('skills_3', (select id from public.sections where key = 'skills'), 'How comfortable are you with analyzing data and reports?', 'skills', 'skills', false, 3, true, true);
insert into public.assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index, is_active) values
  ((select id from public.assessment_questions where question_key = 'skills_3'), 'Very comfortable - I enjoy finding patterns and insights in data', 'very', 1, 0, 1, true),
  ((select id from public.assessment_questions where question_key = 'skills_3'), 'Somewhat comfortable - I can review reports but prefer guidance', 'somewhat', 0, 0, 2, true),
  ((select id from public.assessment_questions where question_key = 'skills_3'), 'Not very comfortable - I prefer more straightforward information', 'not', 0, 0, 3, true);
insert into public.assessment_questions (question_key, section_id, question_text, question_type, category, is_multi_select, order_index, is_required, is_active)
  values ('skills_4', (select id from public.sections where key = 'skills'), 'How would you rate your communication and presentation skills?', 'skills', 'skills', false, 4, true, true);
insert into public.assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index, is_active) values
  ((select id from public.assessment_questions where question_key = 'skills_4'), 'Strong - I''m confident presenting to groups and explaining complex topics', 'strong', 0, 2, 1, true),
  ((select id from public.assessment_questions where question_key = 'skills_4'), 'Moderate - I can communicate effectively but prefer smaller groups', 'moderate', 0, 0, 2, true),
  ((select id from public.assessment_questions where question_key = 'skills_4'), 'Developing - I''m working on improving these skills', 'developing', 0, 0, 3, true);
insert into public.assessment_questions (question_key, section_id, question_text, question_type, category, is_multi_select, order_index, is_required, is_active)
  values ('skills_5', (select id from public.sections where key = 'skills'), 'How do you feel about documentation and process development?', 'skills', 'skills', false, 5, true, true);
insert into public.assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index, is_active) values
  ((select id from public.assessment_questions where question_key = 'skills_5'), 'I enjoy creating clear documentation and structured processes', 'enjoy', 0, 2, 1, true),
  ((select id from public.assessment_questions where question_key = 'skills_5'), 'I can do it when needed but don''t particularly enjoy it', 'neutral', 0, 0, 2, true),
  ((select id from public.assessment_questions where question_key = 'skills_5'), 'I prefer to focus on other tasks when possible', 'avoid', 0, 0, 3, true);

insert into public.sections (key, title, description, order_index) values ('experience', 'Experience Assessment', 'Let''s explore your background and previous experience.', 3);
insert into public.assessment_questions (question_key, section_id, question_text, question_type, category, is_multi_select, order_index, is_required, is_active)
  values ('experience_1', (select id from public.sections where key = 'experience'), 'What best describes your current or most recent professional role?', 'experience', 'experience', false, 1, true, true);
insert into public.assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index, is_active) values
  ((select id from public.assessment_questions where question_key = 'experience_1'), 'Technical role (IT, development, engineering, etc.)', 'technical', 2, 0, 1, true),
  ((select id from public.assessment_questions where question_key = 'experience_1'), 'Business role (management, operations, finance, etc.)', 'business', 0, 2, 2, true),
  ((select id from public.assessment_questions where question_key = 'experience_1'), 'Creative role (design, content creation, marketing, etc.)', 'creative', 0, 0, 3, true),
  ((select id from public.assessment_questions where question_key = 'experience_1'), 'Other professional background', 'other', 0, 0, 4, true);
insert into public.assessment_questions (question_key, section_id, question_text, question_type, category, is_multi_select, order_index, is_required, is_active)
  values ('experience_2', (select id from public.sections where key = 'experience'), 'Have you ever been responsible for any security-related tasks in your work?', 'experience', 'experience', false, 2, true, true);
insert into public.assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index, is_active) values
  ((select id from public.assessment_questions where question_key = 'experience_2'), 'Yes, as a primary part of my role', 'primary', 2, 0, 1, true),
  ((select id from public.assessment_questions where question_key = 'experience_2'), 'Yes, as a secondary responsibility', 'secondary', 1, 0, 2, true),
  ((select id from public.assessment_questions where question_key = 'experience_2'), 'Minimally (following security policies)', 'minimal', 0, 0, 3, true),
  ((select id from public.assessment_questions where question_key = 'experience_2'), 'No security responsibilities', 'none', 0, 0, 4, true);
insert into public.assessment_questions (question_key, section_id, question_text, question_type, category, is_multi_select, order_index, is_required, is_active)
  values ('experience_3', (select id from public.sections where key = 'experience'), 'Which of these activities have you performed professionally? (Select all that apply)', 'experience', 'experience', true, 3, true, true);
insert into public.assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index, is_active) values
  ((select id from public.assessment_questions where question_key = 'experience_3'), 'Project management', 'project_management', 0, 2, 1, true),
  ((select id from public.assessment_questions where question_key = 'experience_3'), 'Risk assessment', 'risk_assessment', 0, 0, 2, true),
  ((select id from public.assessment_questions where question_key = 'experience_3'), 'Technical implementation', 'technical_implementation', 2, 0, 3, true),
  ((select id from public.assessment_questions where question_key = 'experience_3'), 'Training or education', 'training', 0, 0, 4, true),
  ((select id from public.assessment_questions where question_key = 'experience_3'), 'Compliance or audit', 'compliance', 0, 2, 5, true);
insert into public.assessment_questions (question_key, section_id, question_text, question_type, category, is_multi_select, order_index, is_required, is_active)
  values ('experience_4', (select id from public.sections where key = 'experience'), 'What type of work environment do you prefer?', 'experience', 'experience', false, 4, true, true);
insert into public.assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index, is_active) values
  ((select id from public.assessment_questions where question_key = 'experience_4'), 'Hands-on technical work', 'hands_on', 2, 0, 1, true),
  ((select id from public.assessment_questions where question_key = 'experience_4'), 'Strategic planning and oversight', 'strategic', 0, 2, 2, true),
  ((select id from public.assessment_questions where question_key = 'experience_4'), 'Collaborative team projects', 'collaborative', 0, 0, 3, true),
  ((select id from public.assessment_questions where question_key = 'experience_4'), 'Independent problem-solving', 'independent', 0, 0, 4, true);
insert into public.assessment_questions (question_key, section_id, question_text, question_type, category, is_multi_select, order_index, is_required, is_active)
  values ('experience_5', (select id from public.sections where key = 'experience'), 'What motivates you most in your career?', 'experience', 'experience', false, 5, true, true);
insert into public.assessment_question_options (question_id, option_text, option_value, technical_score, non_technical_score, order_index, is_active) values
  ((select id from public.assessment_questions where question_key = 'experience_5'), 'Technical mastery and solving complex problems', 'technical_mastery', 2, 0, 1, true),
  ((select id from public.assessment_questions where question_key = 'experience_5'), 'Making business impact and driving organizational change', 'business_impact', 0, 2, 2, true),
  ((select id from public.assessment_questions where question_key = 'experience_5'), 'Helping others and sharing knowledge', 'helping_others', 0, 0, 3, true),
  ((select id from public.assessment_questions where question_key = 'experience_5'), 'Innovation and creating new solutions', 'innovation', 0, 0, 4, true);

