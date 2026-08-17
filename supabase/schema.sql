create extension if not exists pgcrypto;
create extension if not exists "uuid-ossp";

-- Enable Supabase Auth schema for auth.uid() function
-- This is done automatically by Supabase, but we document it here

create table if not exists public.categories (
  id serial primary key,
  name text not null unique,
  slug text not null unique,
  description text,
  icon text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.regions (
  id serial primary key,
  name text not null unique,
  slug text not null unique,
  description text,
  image text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.recipes (
  id text primary key,
  name text not null,
  slug text not null unique,
  description text,
  image text,
  category_id integer references public.categories(id) on delete set null,
  region_id integer references public.regions(id) on delete set null,
  sub_region text,
  prep_time integer not null default 0,
  cook_time integer not null default 0,
  servings integer not null default 2,
  difficulty text not null default 'Easy',
  ingredients jsonb not null default '[]'::jsonb,
  instructions jsonb not null default '[]'::jsonb,
  tips jsonb default '[]'::jsonb,
  tags text[] not null default '{}',
  cultural_background text,
  variations jsonb default '[]'::jsonb,
  source text,
  -- User ownership and moderation fields
  author_id uuid references auth.users(id) on delete cascade,
  source_type text not null default 'system' check (source_type in ('system', 'user')),
  status text not null default 'published' check (status in ('pending', 'published', 'rejected')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_recipes_category_id
  on public.recipes (category_id);

create index if not exists idx_recipes_region_id
  on public.recipes (region_id);

create index if not exists idx_recipes_author_id
  on public.recipes (author_id);

create index if not exists idx_recipes_status
  on public.recipes (status);

create index if not exists idx_recipes_source_type
  on public.recipes (source_type);

create index if not exists idx_recipes_name
  on public.recipes using gin (to_tsvector('english', name));

create index if not exists idx_recipes_tags
  on public.recipes using gin (tags);

-- Profiles table for user information
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_created_at
  on public.profiles (created_at);

alter table public.categories enable row level security;
alter table public.regions enable row level security;
alter table public.recipes enable row level security;
alter table public.profiles enable row level security;

-- CATEGORIES: Public can read, only future admins/system can modify
create policy "Public can read categories"
on public.categories
for select
using (true);

-- REGIONS: Public can read, only future admins/system can modify
create policy "Public can read regions"
on public.regions
for select
using (true);

-- RECIPES: Complex policies for system vs user recipes
-- System recipes (author_id IS NULL, source_type='system') are public read-only
-- User recipes are owned by author_id with status-based visibility

-- 1. Public can read published system recipes and published user recipes
create policy "Public can read published recipes"
on public.recipes
for select
using (
  (source_type = 'system' and status = 'published') 
  or 
  (author_id is not null and status = 'published')
);

-- 2. Authenticated users can read their own recipes (any status)
create policy "Users can read own recipes"
on public.recipes
for select
using (auth.uid() = author_id);

-- 3. Authenticated users can create recipes (will default to pending/user)
create policy "Authenticated users can create recipes"
on public.recipes
for insert
with check (
  auth.uid() is not null
  and auth.uid() = author_id
  and source_type = 'user'
  and status = 'pending'
);

-- 4. Users can update only their own recipes
create policy "Users can update own recipes"
on public.recipes
for update
using (auth.uid() = author_id)
with check (
  auth.uid() = author_id
  and author_id is not null
);

-- 5. Users can delete only their own recipes
create policy "Users can delete own recipes"
on public.recipes
for delete
using (auth.uid() = author_id and author_id is not null);

-- PROFILES: Users can read all profiles but update only their own
create policy "Public can read profiles"
on public.profiles
for select
using (true);

create policy "Users can update own profile"
on public.profiles
for update
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "Users can insert own profile"
on public.profiles
for insert
with check (auth.uid() = id);

create or replace function public.update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_categories_updated_at
before update on public.categories
for each row execute function public.update_updated_at_column();

create trigger update_regions_updated_at
before update on public.regions
for each row execute function public.update_updated_at_column();

create trigger update_recipes_updated_at
before update on public.recipes
for each row execute function public.update_updated_at_column();

create trigger update_profiles_updated_at
before update on public.profiles
for each row execute function public.update_updated_at_column();

-- Auto-create profile when user signs up
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, split_part(new.email, '@', 1));
  return new;
end;
$$ language plpgsql security definer set search_path = public;

-- This trigger automatically creates a profile entry when a user signs up
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

/*
  STORAGE BUCKET SETUP
  
  Create the following bucket in Supabase Dashboard -> Storage:
  - Bucket name: recipe-images
  - Privacy: Private
  - File size limit: 10 MB per file
  
  Then add the following RLS policies to the bucket:
  
  1. Users can upload their own images
     - Bucket: recipe-images
     - Policy: CREATE
     - Condition: (bucket_id = 'recipe-images') and (auth.uid()::text = (storage.foldername(name))[1])
  
  2. Users can read their own images
     - Bucket: recipe-images
     - Policy: SELECT
     - Condition: (bucket_id = 'recipe-images') and (auth.uid()::text = (storage.foldername(name))[1])
  
  3. Users can update their own images
     - Bucket: recipe-images
     - Policy: UPDATE
     - Condition: (bucket_id = 'recipe-images') and (auth.uid()::text = (storage.foldername(name))[1])
  
  4. Users can delete their own images
     - Bucket: recipe-images
     - Policy: DELETE
     - Condition: (bucket_id = 'recipe-images') and (auth.uid()::text = (storage.foldername(name))[1])
  
  5. Public can read images (for displaying recipes)
     - Bucket: recipe-images
     - Policy: SELECT
     - Condition: bucket_id = 'recipe-images'
     - ALLOW (no user requirement)
*/
