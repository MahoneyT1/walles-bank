/**
 * Supabase migration for profiles table
 */

create table if not exists Profile.profiles (
    id uuid primary key references auth.users(id) on delete cascade,
    first_name text not null,
    last_name text not null,
    email text not null unique,
    date_of_birth date not null,
    role text not null check (role in ('user', 'admin')),
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
)