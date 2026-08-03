--Supabase migration for accounts table

-- create account schema if not exist
create schema if not exists Account;

create table if not exists Account.accounts (
    id uuid primary key default gen_random_uuid(),

    user_id uuid not null
        references Profile.profiles(id)
        on delete cascade,

    account_number text not null unique,

    account_type text not null
        check (account_type in ('savings','checking','business')),

    currency text not null
        check (currency in ('USD','EUR','GBP','JPY','CAD')),

    status text not null default 'active'
        check (status in ('active','inactive','suspended','closed')),

    balance numeric(18,2) not null default 0.00,

    created_at timestamptz not null default now(),

    updated_at timestamptz not null default now()
);

create index idx_accounts_user_id
on Account.accounts(user_id);