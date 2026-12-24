create table if not exists profiles (id uuid primary key references auth.users on delete cascade, email text, plan text not null default 'free', created_at timestamptz default now());
create table if not exists brand_kits (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, name text not null, voice text, facts text, banned text, created_at timestamptz default now());
create table if not exists knowledge_docs (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, title text not null, body text not null, created_at timestamptz default now());
create table if not exists tracked_prompts (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, prompt text not null, brand text not null, competitors text, last_mentioned boolean, last_answer text, last_checked timestamptz, created_at timestamptz default now());
create table if not exists content_tasks (id uuid primary key default gen_random_uuid(), user_id uuid not null default auth.uid() references auth.users on delete cascade, kind text not null, input text not null, output text not null, created_at timestamptz default now());
create index if not exists content_tasks_user_idx on content_tasks(user_id, created_at desc);
alter table profiles enable row level security; alter table brand_kits enable row level security; alter table knowledge_docs enable row level security; alter table tracked_prompts enable row level security; alter table content_tasks enable row level security;
create policy "own profile read" on profiles for select using (id = auth.uid());
create policy "own brand_kits" on brand_kits for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own knowledge_docs" on knowledge_docs for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own tracked_prompts" on tracked_prompts for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own content_tasks" on content_tasks for all using (user_id = auth.uid()) with check (user_id = auth.uid());
-- Users cannot update their own plan: plan changes happen only via service role / SQL after verified payment.
create or replace function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$ begin insert into profiles(id,email) values (new.id,new.email); return new; end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

-- API roles need table privileges; row-level security still limits which rows they see.
grant usage on schema public to authenticated, service_role;
grant select on public.profiles to authenticated;
grant select, insert, update, delete on public.brand_kits, public.knowledge_docs, public.tracked_prompts, public.content_tasks to authenticated;
grant all on public.profiles, public.brand_kits, public.knowledge_docs, public.tracked_prompts, public.content_tasks to service_role;
