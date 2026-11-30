-- Restores the schema objects the app uses that are missing from the
-- "Cyber Career Path" project (rjqguvffmaegdzvjtgqj) after the move from the
-- old, now deleted project. Additive only: nothing is dropped or rewritten.

-- 1. Contact-detail columns written by complete_assessment()
alter table public.assessments
  add column if not exists mobile_contact text,
  add column if not exists career_interest_duration text,
  add column if not exists schedule_call boolean default false;

-- 2. Question-bank sections (admin API: app/api/admin/sections)
create table if not exists public.sections (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  created_at timestamptz not null default now()
);

-- 3. One-time $5.99 assessment purchases (written by the Stripe webhook)
create table if not exists public.assessment_access (
  id uuid primary key default gen_random_uuid(),
  session_id text not null unique,
  email text,
  paid boolean not null default false,
  created_at timestamptz not null default now()
);

-- 4. Submission log (one row each time a visitor submits contact details)
create table if not exists public.assessment_submissions (
  id uuid primary key default gen_random_uuid(),
  assessment_id uuid not null references public.assessments(id) on delete cascade,
  company_id uuid references public.companies(id) on delete set null,
  completed_at timestamptz not null default now()
);
create index if not exists idx_assessment_submissions_company
  on public.assessment_submissions(company_id);

-- New tables are server-only: RLS on, no policies, so only the service role
-- (API routes, webhook) can touch them.
alter table public.sections enable row level security;
alter table public.assessment_access enable row level security;
alter table public.assessment_submissions enable row level security;

-- 5. submit_assessment: saves a finished assessment and returns its id.
--    Runs as owner so visitors don't need insert rights on the table.
create or replace function public.submit_assessment(
  p_company_id uuid,
  p_personality jsonb,
  p_skills jsonb,
  p_experience jsonb,
  p_recommended_role text,
  p_role_category text,
  p_match_score integer,
  p_user_agent text
) returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id uuid;
begin
  insert into public.assessments (
    company_id, personality_responses, skills_responses, experience_responses,
    recommended_role, role_category, match_score, user_agent, completed_at
  ) values (
    p_company_id,
    coalesce(p_personality, '{}'::jsonb),
    coalesce(p_skills, '{}'::jsonb),
    coalesce(p_experience, '{}'::jsonb),
    p_recommended_role, p_role_category, coalesce(p_match_score, 0),
    left(p_user_agent, 500), now()
  ) returning id into v_id;
  return v_id;
end;
$$;

-- 6. complete_assessment: attaches contact details to an assessment and logs
--    the submission. Only fills in an assessment that has no email yet, so a
--    visitor can't overwrite someone else's details by guessing an id.
create or replace function public.complete_assessment(
  p_assessment_id uuid,
  p_name text,
  p_email text,
  p_mobile_contact text,
  p_career_interest_duration text,
  p_schedule_call boolean
) returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_company uuid;
begin
  update public.assessments
     set name = left(p_name, 200),
         email = left(p_email, 320),
         mobile_contact = left(p_mobile_contact, 50),
         career_interest_duration = left(p_career_interest_duration, 100),
         schedule_call = coalesce(p_schedule_call, false),
         completed_at = now()
   where id = p_assessment_id
     and email is null
  returning company_id into v_company;

  if not found then
    raise exception 'Assessment not found or already completed';
  end if;

  insert into public.assessment_submissions (assessment_id, company_id)
  values (p_assessment_id, v_company);
end;
$$;

revoke all on function public.submit_assessment(uuid, jsonb, jsonb, jsonb, text, text, integer, text) from public;
revoke all on function public.complete_assessment(uuid, text, text, text, text, boolean) from public;
grant execute on function public.submit_assessment(uuid, jsonb, jsonb, jsonb, text, text, integer, text) to anon, authenticated, service_role;
grant execute on function public.complete_assessment(uuid, text, text, text, text, boolean) to anon, authenticated, service_role;

-- 7. Public company pages (/c/[slug]) read the company in the browser with the
--    anon key; RLS is on with no policy, so those reads currently return nothing.
--    Allow read-only access to company rows. (Stripe ids are on this table too;
--    moving browser reads to API routes is the proper follow-up.)
drop policy if exists "Public can read companies" on public.companies;
create policy "Public can read companies" on public.companies
  for select using (true);
