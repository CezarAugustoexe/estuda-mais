create table public.focus_sessions (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 duration_seconds integer not null check (duration_seconds between 60 and 10800),
 completed_at timestamptz not null default now()
);
alter table public.focus_sessions enable row level security;
revoke all on public.focus_sessions from anon;
grant select, insert on public.focus_sessions to authenticated;
create policy focus_sessions_select on public.focus_sessions for select to authenticated using ((select auth.uid()) = user_id);
create policy focus_sessions_insert on public.focus_sessions for insert to authenticated with check ((select auth.uid()) = user_id);
create index focus_sessions_user_date_idx on public.focus_sessions (user_id, completed_at desc);
