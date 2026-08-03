--notification table

create schema if not exists Notification;


create table if not exists Notification.notifications (

    id uuid primary key default gen_random_uuid(),

    user_id uuid not null
        references Profile.profiles(id)
        on delete cascade,

    type text not null
        check (
            type in (
                'transaction',
                'transfer',
                'loan',
                'card',
                'security',
                'account',
                'system'
            )
        ),

    title text not null,

    message text not null,

    is_read boolean not null default false,

    read_at timestamptz,

    created_at timestamptz not null default now()
);

create index idx_notifications_user
on Notification.notifications(user_id);

create index idx_notifications_is_read
on Notification.notifications(is_read);

create index idx_notifications_created_at
on Notification.notifications(created_at desc);