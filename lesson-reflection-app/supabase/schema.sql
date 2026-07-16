create extension if not exists pgcrypto;

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  share_id text unique not null,
  report_data jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists reports_share_id_idx on public.reports (share_id);

alter table public.reports enable row level security;

-- 이 앱은 Next.js 서버의 service role key로만 DB에 접근합니다.
-- 브라우저에서 직접 Supabase에 접근하지 않으므로 공개 RLS 정책이 필요하지 않습니다.
