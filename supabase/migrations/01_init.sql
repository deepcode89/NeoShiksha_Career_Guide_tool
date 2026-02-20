-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ==============================================================================
-- 1. PROFILES TABLE
-- Stores user data extended from the Supabase Auth schema.
-- ==============================================================================
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text not null,
  role text default 'student'::text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Turn on Row Level Security (RLS)
alter table public.profiles enable row level security;

-- RLS Policies for Profiles
-- Users can only read their own profile
create policy "Users can view own profile" 
on public.profiles for select 
using ( auth.uid() = id );

-- Users can only update their own profile
create policy "Users can update own profile" 
on public.profiles for update 
using ( auth.uid() = id );

-- Insert a profile row automatically whenever a new user signs up in auth.users
create function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- ==============================================================================
-- 2. ASSESSMENTS TABLE
-- Stores the psychometric context payload and the resulting AI analysis.
-- ==============================================================================
create table public.assessments (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  type text not null, -- e.g., 'full_profile'
  raw_data jsonb not null, -- Stores the React context answers
  ai_analysis jsonb, -- Stores the JSON output from Gemini API
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Turn on Row Level Security (RLS)
alter table public.assessments enable row level security;

-- RLS Policies for Assessments
-- Users can only view their own assessments
create policy "Users can view own assessments" 
on public.assessments for select 
using ( auth.uid() = user_id );

-- Users can only insert their own assessments
create policy "Users can insert own assessments" 
on public.assessments for insert 
with check ( auth.uid() = user_id );

-- Optional: Block users from updating or deleting historical assessments representing past state
create policy "Users cannot update assessments" 
on public.assessments for update 
using ( false );

create policy "Users cannot delete assessments" 
on public.assessments for delete 
using ( false );
