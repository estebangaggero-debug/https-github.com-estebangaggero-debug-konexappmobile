-- Users are handled by Supabase Auth (auth.users)
-- We create a public profile table linked to auth.users

-- 1. PROFILES
create table public.profiles (
  id uuid references auth.users not null primary key,
  full_name text,
  avatar_url text,
  department text,
  updated_at timestamp with time zone,
  
  constraint username_length check (char_length(full_name) >= 3)
);

alter table public.profiles enable row level security;

create policy "Users can view own profile" on profiles
  for select using (auth.uid() = id);

create policy "Users can update own profile" on profiles
  for update using (auth.uid() = id);

-- 2. CARDS
create table public.cards (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  last_4 varchar(4) not null,
  balance decimal(12,2) default 0.00,
  currency varchar(3) default 'USD',
  status varchar(20) default 'active', -- active, frozen, cancelled
  valid_thru date not null,
  created_at timestamp with time zone default now()
);

alter table public.cards enable row level security;

create policy "Users can view own cards" on cards
  for select using (auth.uid() = user_id);

-- 3. TRANSACTIONS
create table public.transactions (
  id uuid default uuid_generate_v4() primary key,
  card_id uuid references public.cards(id),
  user_id uuid references public.profiles(id) not null,
  merchant_name text not null,
  amount decimal(12,2) not null,
  category text, -- 'food', 'travel', 'software', 'office'
  transaction_date timestamp with time zone default now(),
  status varchar(20) default 'pending' -- pending, completed, disputed
);

alter table public.transactions enable row level security;

create policy "Users can view own transactions" on transactions
  for select using (auth.uid() = user_id);

-- 4. TICKETS (Expense Proofs)
create table public.tickets (
  id uuid default uuid_generate_v4() primary key,
  transaction_id uuid references public.transactions(id),
  user_id uuid references public.profiles(id) not null,
  storage_path text not null, -- Path in Supabase Storage bucket
  uploaded_at timestamp with time zone default now(),
  status varchar(20) default 'analyzing' -- analyzing, verified, rejected
);

alter table public.tickets enable row level security;

create policy "Users can view and upload own tickets" on tickets
  for all using (auth.uid() = user_id);

-- STORAGE BUCKET POLICIES (Assuming bucket named 'receipts')
-- insert into storage.buckets (id, name) values ('receipts', 'receipts');
-- create policy "Ticket Access" on storage.objects for select using (bucket_id = 'receipts' and auth.uid()::text = (storage.foldername(name))[1]);
-- create policy "Ticket Upload" on storage.objects for insert with check (bucket_id = 'receipts' and auth.uid()::text = (storage.foldername(name))[1]);
