

create schema if not exists Transaction;


create table if not exists Transaction.transfers (

    id uuid primary key default gen_random_uuid(),

    from_account_id uuid not null
        references Account.accounts(id)
        on delete restrict,

    to_account_id uuid not null
        references Account.accounts(id)
        on delete restrict,

    amount numeric(18,2) not null
        check (amount > 0),

    reference text not null unique,

    description text,

    status text not null default 'pending'
        check (
            status in (
                'pending',
                'completed',
                'failed',
                'reversed'
            )
        ),

    created_at timestamptz not null default now(),

    check (from_account_id <> to_account_id)
);