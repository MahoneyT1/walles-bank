-- beneficiary account table

create schema if not exists Account;


create table if not exists Account.beneficiaries (

    id uuid primary key default gen_random_uuid(),

    user_id uuid not null
        references Profile.profiles(id)
        on delete cascade,

    beneficiary_account_id uuid not null
        references Account.accounts(id)
        on delete set null,

    account_number text not null,

    account_name text not null,

    bank_name text not null,

    nick_name text,

    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now(),

    unique (user_id, account_number)
    
)