-- New private intake tables only. Existing blog posts/questions/store untouched.
create table if not exists site_inquiries (
  id uuid primary key,
  kind text not null check (kind in ('quote','memorial','support')),
  locale text not null check (locale in ('ko','en')),
  contact_name text not null check (char_length(contact_name)<=80),
  contact text not null check (char_length(contact) between 3 and 200),
  message text not null check (char_length(message) between 2 and 4000),
  dedupe_hash text not null unique,
  status text not null default 'new' check (status in ('new','resolved')),
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);
create index if not exists site_inquiries_status_idx on site_inquiries(status,created_at desc);
create table if not exists site_inquiry_rate_limits (
  bucket_hash text not null,
  window_start timestamptz not null,
  request_count integer not null,
  primary key(bucket_hash,window_start)
);
create table if not exists site_notification_queue (
  kind text not null check (kind in ('question','inquiry')),
  entity_id uuid not null,
  state text not null default 'pending' check (state in ('pending','sending','sent','failed')),
  attempts integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  sent_at timestamptz,
  primary key(kind,entity_id)
);
create index if not exists site_notification_queue_state_idx on site_notification_queue(state,created_at desc);
