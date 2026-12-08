-- Chapin Store database setup.
-- Paste this whole file into Supabase: SQL Editor > New query > Run.
-- Safe to run again; it skips things that already exist.

-- 1) Staff: the store owner and the managers. Edit the emails at the bottom of this file.
create table if not exists public.staff (
  email text primary key check (email = lower(email)),
  role  text not null check (role in ('owner', 'manager'))
);

create or replace function public.my_email() returns text
language sql stable as $$ select lower(coalesce(auth.jwt() ->> 'email', '')) $$;

create or replace function public.staff_role() returns text
language sql stable security definer set search_path = public as $$
  select role from public.staff where email = public.my_email()
$$;

create or replace function public.is_staff() returns boolean
language sql stable as $$ select public.staff_role() is not null $$;

create or replace function public.is_owner() returns boolean
language sql stable as $$ select coalesce(public.staff_role() = 'owner', false) $$;

-- Members: anyone with a session. Buyers get an invisible "anonymous" session from the site,
-- so they never have to sign in. Only staff sign in for real.
create or replace function public.is_member() returns boolean
language sql stable as $$ select auth.uid() is not null $$;

-- 2) Real (email or Google) accounts are only for staff. Buyers use anonymous sessions.
drop trigger if exists only_chapin_signups on auth.users;
drop function if exists public.only_chapin_signups();
create or replace function public.only_staff_signups() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(new.is_anonymous, false)
     or exists (select 1 from public.staff where email = lower(coalesce(new.email, ''))) then
    return new;
  end if;
  raise exception 'Only Chapin Store staff can sign in';
end $$;

drop trigger if exists only_staff_signups on auth.users;
create trigger only_staff_signups before insert on auth.users
  for each row execute function public.only_staff_signups();

-- 3) Tables
create table if not exists public.settings (
  id int primary key default 1 check (id = 1),
  open boolean not null default true,
  pickup text not null default '',
  pay_link text not null default '' check (pay_link = '' or pay_link like 'https://%'),
  updated_at timestamptz not null default now()
);
insert into public.settings (id) values (1) on conflict do nothing;

create table if not exists public.drops (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 60),
  price int not null check (price between 1 and 500),
  type text not null default 'crew' check (type in ('crew', 'hood', 'zip')),
  art text not null default 'big' check (art in ('big', 'script', 'chest', 'stack', 'letter')),
  print_text text not null default 'CHAPIN' check (char_length(print_text) <= 24),
  colors text[] not null default '{}',
  details text not null default '' check (char_length(details) <= 200),
  closes_at timestamptz,
  open boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.preorders (
  user_id uuid primary key default auth.uid() references auth.users on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  grade text not null default '' check (char_length(grade) <= 40),
  note text not null default '' check (char_length(note) <= 140),
  items jsonb not null default '[]',
  total int not null default 0,
  agreed_to_pay boolean not null default false,
  agreed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_status (
  user_id uuid primary key references public.preorders (user_id) on delete cascade,
  stage text not null default 'received' check (stage in ('received', 'ordered', 'ready', 'picked')),
  paid boolean not null default false,
  method text not null default '',
  paid_amount int not null default 0,
  paid_at timestamptz,
  picked_up_at timestamptz,
  stock_deducted boolean not null default false,
  updated_at timestamptz not null default now()
);

create table if not exists public.inventory (
  sku text primary key,
  pid text not null,
  name text not null default '',
  color text not null,
  size text not null,
  on_hand int not null default 0,
  keep int not null default 0 check (keep >= 0),
  updated_at timestamptz not null default now()
);

create table if not exists public.suggestions (
  id uuid primary key default gen_random_uuid(),
  text text not null check (char_length(text) between 3 and 200),
  kind text not null default 'Other' check (kind in ('Clothing', 'Accessories', 'School supplies', 'Other')),
  author uuid not null default auth.uid() references auth.users on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.votes (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  suggestion_id uuid not null references public.suggestions on delete cascade,
  primary key (user_id, suggestion_id)
);

-- 4) Row level security: who can see and change what.
alter table public.staff enable row level security;
alter table public.settings enable row level security;
alter table public.drops enable row level security;
alter table public.preorders enable row level security;
alter table public.order_status enable row level security;
alter table public.inventory enable row level security;
alter table public.suggestions enable row level security;
alter table public.votes enable row level security;

do $$ declare r record; begin
  for r in select policyname, tablename from pg_policies where schemaname = 'public'
    and tablename in ('staff','settings','drops','preorders','order_status','inventory','suggestions','votes')
  loop execute format('drop policy %I on public.%I', r.policyname, r.tablename); end loop;
end $$;

-- staff: you can see your own row; staff can see the list; only the owner edits it
create policy staff_read on public.staff for select using (email = public.my_email() or public.is_staff());
create policy staff_write on public.staff for all using (public.is_owner()) with check (public.is_owner());

-- settings and drops: anyone can see them (so the shop shows before sign-in); only the owner changes them
create policy settings_read on public.settings for select using (true);
create policy settings_write on public.settings for update using (public.is_owner()) with check (public.is_owner());
create policy drops_read on public.drops for select using (true);
create policy drops_write on public.drops for all using (public.is_owner()) with check (public.is_owner());

-- preorders: buyers see and change only their own; staff see all.
-- Buyers can't change or cancel once the order has left the "received" stage or the store is closed.
create policy preorders_read on public.preorders for select using (user_id = auth.uid() or public.is_staff());
create policy preorders_insert on public.preorders for insert
  with check (user_id = auth.uid() and public.is_member() and (select open from public.settings where id = 1));
create policy preorders_update on public.preorders for update
  using (user_id = auth.uid() and public.is_member() and (select open from public.settings where id = 1)
         and not exists (select 1 from public.order_status s where s.user_id = preorders.user_id and s.stage <> 'received'))
  with check (user_id = auth.uid());
create policy preorders_delete on public.preorders for delete
  using (user_id = auth.uid() and (select open from public.settings where id = 1)
         and not exists (select 1 from public.order_status s where s.user_id = preorders.user_id and s.stage <> 'received'));

-- order status: buyers can see their own; only staff change it
create policy status_read on public.order_status for select using (user_id = auth.uid() or public.is_staff());
create policy status_write on public.order_status for all using (public.is_staff()) with check (public.is_staff());

-- inventory: staff only
create policy inventory_all on public.inventory for all using (public.is_staff()) with check (public.is_staff());

-- ideas and votes: anyone can see them; you post and vote as yourself
create policy sugg_read on public.suggestions for select using (true);
create policy sugg_insert on public.suggestions for insert with check (public.is_member() and author = auth.uid());
create policy sugg_delete on public.suggestions for delete using (author = auth.uid() or public.is_staff());
create policy votes_read on public.votes for select using (true);
create policy votes_insert on public.votes for insert with check (public.is_member() and user_id = auth.uid());
create policy votes_delete on public.votes for delete using (user_id = auth.uid());

-- 5) Live updates
do $$ declare t text; begin
  foreach t in array array['settings','drops','preorders','order_status','inventory','suggestions','votes'] loop
    begin execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null; end;
  end loop;
end $$;

-- 6) YOUR STAFF LIST. Replace these with real emails (lowercase), then run the file.
-- One 'owner' (you) and as many 'manager' rows as you like. Only these emails can sign in.
insert into public.staff (email, role) values
  ('you@chapin.edu', 'owner')
  -- , ('manager1@chapin.edu', 'manager')
  -- , ('manager2@chapin.edu', 'manager')
  -- , ('manager3@chapin.edu', 'manager')
  -- , ('manager4@chapin.edu', 'manager')
on conflict (email) do update set role = excluded.role;
