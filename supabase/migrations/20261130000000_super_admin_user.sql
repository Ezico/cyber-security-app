-- Super admins don't belong to a company, so these columns must allow NULL.
alter table public.users alter column company_id drop not null;
alter table public.users alter column company_slug drop not null;

-- Link the Supabase Auth login admin@cybercareerpaths.co as super_admin.
insert into public.users (id, email, full_name, role, company_id, company_slug)
values (
  '3e7b5b2e-c072-4d7c-b773-5c4b71b17725',
  'admin@cybercareerpaths.co',
  'Super Admin',
  'super_admin',
  null,
  null
)
on conflict (id) do update
  set role = 'super_admin', email = excluded.email, full_name = excluded.full_name;
