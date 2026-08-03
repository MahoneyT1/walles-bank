-- card table 

create schema if not exists Acount;


create table if not exists Account.cards (

    id uuid primary key default gen_random_uuid(),

    account_id uuid not null
        references Account.accounts(id)
        on delete restrict,

    card_number text not null unique,

    last_four_digits char(4) not null,

    cardholder_name text not null,

    card_type text not null
        check (
            card_type in (
                'debit',
                'credit',
                'virtual',
                'prepaid'
            )
        ),

    network text not null
        check (
            network in (
                'visa',
                'mastercard',
                'verve',
                'american_express'
            )
        ),

    expiry_month smallint not null
        check (expiry_month between 1 and 12),

    expiry_year smallint not null
        check (expiry_year >= extract(year from current_date)),

    status text not null default 'inactive'
        check (
            status in (
                'inactive',
                'active',
                'blocked',
                'expired',
                'cancelled'
            )
        ),

    daily_limit numeric(18,2) not null default 500000.00,

    is_contactless boolean not null default true,

    pin_retry_count smallint not null default 0,

    issued_at timestamptz not null default now(),

    activated_at timestamptz,

    blocked_at timestamptz,

    cancelled_at timestamptz,

    created_at timestamptz not null default now(),

    updated_at timestamptz not null default now()
);

create index idx_cards_account_id
on Account.cards(account_id);

create index idx_cards_status
on Account.cards(status);