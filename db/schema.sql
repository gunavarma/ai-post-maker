-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. USERS (Public profile mirroring auth.users)
create table public.users (
  id uuid references auth.users on delete cascade not null primary key,
  email text not null,
  full_name text,
  subscription_tier text default 'free',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS: Users can only see their own data
alter table public.users enable row level security;
create policy "Users can view own data" on public.users for select using (auth.uid() = id);
create policy "Users can update own data" on public.users for update using (auth.uid() = id);

-- Trigger to create public.users profile on signup
create or replace function public.handle_new_user() 
returns trigger as $$
begin
  insert into public.users (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- 2. BRANDS (Multi-brand support)
create table public.brands (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  name text not null,
  voice_settings jsonb default '{}'::jsonb, -- e.g. { "tone": "professional", "emojis": true }
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.brands enable row level security;
create policy "Users can CRUD their own brands" on public.brands
  for all using (auth.uid() = user_id);


-- 3. SOCIAL ACCOUNTS (Connected platforms)
create table public.social_accounts (
  id uuid default uuid_generate_v4() primary key,
  brand_id uuid references public.brands(id) on delete cascade not null,
  platform text not null, -- 'linkedin', 'facebook', 'instagram'
  access_token text not null, -- Ideally encrypted
  refresh_token text,
  expires_at timestamp with time zone,
  profile_data jsonb, -- { "id": "123", "name": "Page Name", "picture": "url" }
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.social_accounts enable row level security;
create policy "Users can CRUD their own social accounts" on public.social_accounts
  for all using (
    exists (select 1 from public.brands where id = social_accounts.brand_id and user_id = auth.uid())
  );


-- 4. POSTS (Content)
create table public.posts (
  id uuid default uuid_generate_v4() primary key,
  brand_id uuid references public.brands(id) on delete cascade not null,
  content text not null,
  media_urls text[], -- Array of image URLs
  platform text not null,
  status text default 'draft', -- 'draft', 'scheduled', 'published', 'failed'
  scheduled_at timestamp with time zone,
  published_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.posts enable row level security;
create policy "Users can CRUD their own posts" on public.posts
  for all using (
    exists (select 1 from public.brands where id = posts.brand_id and user_id = auth.uid())
  );
