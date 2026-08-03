/**
    * @migration 20260701083912_transactionTypes
    * @description Add transaction types table
    * @author Your Name
    * @created 2026-07-01 08:39:12
*/


create schema if not exists TransactionTypes;


create table if not exists TransactionTypes.transactionTypes (
    id serial primary key,
    name text not null unique,
    code text not null unique,
    description text,

    balance_effect text not null
        check(balance_effect in ('credit', 'debit')),
    
    is_active boolean default true,
    created_at timestamptz default now()
);