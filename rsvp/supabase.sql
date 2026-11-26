-- Supabase setup untuk RSVP / Wishes
-- Jalankan di SQL Editor project Supabase Anda

create table if not exists wishes (
  id bigint generated always as identity primary key,
  name text not null,
  attendance text,
  guests int default 0,
  wishes text not null,
  created_at timestamptz default now()
);

-- Izinkan anon membaca & menulis (sesuaikan jika butuh autentikasi)
alter table wishes enable row level security;

create policy "Allow public read"
  on wishes for select
  to anon
  using (true);

create policy "Allow public insert"
  on wishes for insert
  to anon
  with check (true);
