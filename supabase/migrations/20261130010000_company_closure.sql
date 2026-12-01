-- Lets a company close its account (reversible) instead of deleting it.
-- closed_at set  => portal offline, dashboard shows "reopen" banner.
alter table public.companies
  add column if not exists closed_at timestamptz,
  add column if not exists closed_reason text;
