--database schema and table

create schema if not exists Loan;

create table if not exists Loan.loans (

    id uuid primary key default gen_random_uuid(),

    account_id uuid not null
        references Account.accounts(id)
        on delete restrict,

    loan_number text not null unique,

    principal_amount numeric(18,2) not null
        check (principal_amount > 0),

    interest_rate numeric(5,2) not null
        check (interest_rate >= 0),

    term_months integer not null
        check (term_months > 0),

    monthly_payment numeric(18,2) not null,

    total_amount numeric(18,2) not null,

    amount_paid numeric(18,2) not null default 0,

    outstanding_balance numeric(18,2) not null,

    status text not null default 'pending'
        check (
            status in (
                'pending',
                'approved',
                'active',
                'completed',
                'defaulted',
                'rejected'
            )
        ),

    approved_at timestamptz,

    disbursed_at timestamptz,

    completed_at timestamptz,

    created_at timestamptz not null default now(),

    updated_at timestamptz not null default now()
);

create index idx_loans_account_id
on Loan.loans(account_id);

create index idx_loans_status
on Loan.loans(status);