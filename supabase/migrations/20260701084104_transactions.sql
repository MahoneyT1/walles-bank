--Supabase Migration: Create transactions table


create schema if not exists Transaction;


create table if not exists Transaction.transactions (

    id uuid primary key default gen_random_uuid(),

    account_id uuid not null
        references Account.accounts(id)
        on delete restrict,

    transaction_type_id smallint not null
        references TransactionTypes.transactionTypes(id),

    amount numeric(18,2) not null
        check (amount > 0),

    balance_before numeric(18,2) not null,

    balance_after numeric(18,2) not null,
    transfer_id uuid
        references Transaction.transfers(id),

    description text,

    status text not null default 'pending'
        check (status in (
            'pending',
            'completed',
            'failed',
            'reversed'
        )),

    created_at timestamptz not null default now()
);