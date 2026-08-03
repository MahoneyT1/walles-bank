--table and schema for currencies

create schema if not exists Reference;


create table if not exists Reference.currencies (

    id smallserial primary key,

    code char(3) not null unique,

    name text not null,

    symbol text not null,

    decimal_places smallint not null default 2
        check (decimal_places between 0 and 4),

    is_active boolean not null default true,

    created_at timestamptz not null default now()
);