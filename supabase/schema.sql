-- Run once in the Supabase SQL editor of the vocab-mountain project. It adds one table and does not touch the existing ones.
create table if not exists public.nicos_progress (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  state jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.nicos_progress enable row level security;
drop policy if exists "own row" on public.nicos_progress;
create policy "own row" on public.nicos_progress for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
grant select, insert, update on public.nicos_progress to authenticated;
