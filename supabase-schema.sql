-- FarmSaathi Supabase Schema (Paste into Supabase SQL Editor -> Run)

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default 'Farmer',
  phone text,
  location text default 'Nagpur',
  crops text,
  language text default 'English',
  created_at timestamptz default now()
);

create table if not exists public.community_posts (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  author_name text not null,
  district text,
  topic text not null,
  title text not null,
  body text not null,
  likes int not null default 0,
  created_at timestamptz default now()
);

create table if not exists public.community_replies (
  id bigint generated always as identity primary key,
  post_id bigint not null references public.community_posts(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  author_name text not null,
  body text not null,
  created_at timestamptz default now()
);

create table if not exists public.soil_records (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  field_name text not null,
  ph numeric(4,2),
  test_date date,
  note text,
  created_at timestamptz default now()
);

create table if not exists public.farm_expenses (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  entry_type text not null check (entry_type in ('expense','income')),
  item text not null,
  amount numeric(12,2) not null,
  entry_date date default current_date,
  created_at timestamptz default now()
);

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.community_posts enable row level security;
alter table public.community_replies enable row level security;
alter table public.soil_records enable row level security;
alter table public.farm_expenses enable row level security;

-- Policies: Users manage their own private records; everyone can read community posts
create policy "Own profile" on public.profiles for all using (auth.uid() = id);
create policy "Own soil records" on public.soil_records for all using (auth.uid() = user_id);
create policy "Own expenses" on public.farm_expenses for all using (auth.uid() = user_id);
create policy "Public read posts" on public.community_posts for select using (true);
create policy "Auth create posts" on public.community_posts for insert with check (auth.uid() = user_id);
create policy "Public read replies" on public.community_replies for select using (true);
create policy "Auth create replies" on public.community_replies for insert with check (auth.uid() = user_id);
