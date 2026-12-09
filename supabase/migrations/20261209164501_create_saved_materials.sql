create table public.saved_materials (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 kind text not null check (kind in ('artigo','livro')),
 title text not null check (length(title) between 1 and 500),
 url text not null check (length(url) between 9 and 2048 and url ~ '^https://'),
 details text not null default '' check (length(details) <= 1500),
 created_at timestamptz not null default now(),
 unique(user_id,url)
);
alter table public.saved_materials enable row level security;
revoke all on public.saved_materials from anon;
grant select, insert, delete on public.saved_materials to authenticated;
create policy saved_materials_select on public.saved_materials for select to authenticated using ((select auth.uid()) = user_id);
create policy saved_materials_insert on public.saved_materials for insert to authenticated with check ((select auth.uid()) = user_id);
create policy saved_materials_delete on public.saved_materials for delete to authenticated using ((select auth.uid()) = user_id);
create index saved_materials_user_created_idx on public.saved_materials (user_id,created_at desc);