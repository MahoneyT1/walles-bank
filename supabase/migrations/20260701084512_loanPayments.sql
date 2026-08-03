--schema and data table for loan

create schema if not exists Loan;

create table if not exists Loan.loan_payments (

    id uuid primary key default gen_random_uuid(),

    loan_id uuid not null
        references Loan.loans(id)
        on delete restrict,

    transaction_id uuid not null
        references Transaction.transactions(id)
        on delete restrict,

    payment_number integer not null
        check (payment_number > 0),

    payment_amount numeric(18,2) not null
        check (payment_amount > 0),

    principal_paid numeric(18,2) not null default 0
        check (principal_paid >= 0),

    interest_paid numeric(18,2) not null default 0
        check (interest_paid >= 0),

    penalty_paid numeric(18,2) not null default 0
        check (penalty_paid >= 0),

    remaining_balance numeric(18,2) not null
        check (remaining_balance >= 0),

    status text not null default 'completed'
        check (
            status in (
                'pending',
                'completed',
                'failed',
                'reversed'
            )
        ),

    payment_date timestamptz not null default now(),

    created_at timestamptz not null default now()
);

create index idx_loan_payments_loan_id
on Loan.loan_payments(loan_id);

create index idx_loan_payments_transaction_id
on Loan.loan_payments(transaction_id);