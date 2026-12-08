create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_portfolio_admin()
returns boolean
language sql
stable
security definer
set search_path = public
set row_security = off
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

revoke all on function public.is_portfolio_admin() from public;
grant execute on function public.is_portfolio_admin() to authenticated;

create table if not exists public.site_profile (
  id integer primary key check (id = 1),
  name text not null default 'Asen Chirantha',
  title text not null default '',
  headline text not null default '',
  about text not null default '',
  email text not null default '',
  avatar_url text not null default '',
  hero_image_url text not null default '',
  metrics jsonb not null default '[]'::jsonb,
  skills jsonb not null default '[]'::jsonb,
  education jsonb not null default '[]'::jsonb,
  experience jsonb not null default '[]'::jsonb,
  social_links jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

insert into public.site_profile (id, name, title, headline, about)
values (
  1,
  'Asen Chirantha',
  'Designer & Developer',
  'Design-led digital experiences, built with purpose.',
  'A designer and developer focused on creating useful, considered digital experiences.'
)
on conflict (id) do nothing;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text not null default '',
  category text not null default '',
  cover_url text not null default '',
  hero_url text not null default '',
  gallery_urls jsonb not null default '[]'::jsonb,
  video_url text not null default '',
  content text not null default '',
  tools jsonb not null default '[]'::jsonb,
  year text not null default '',
  url text not null default '',
  featured boolean not null default false,
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.journal_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  body text not null default '',
  kind text not null default 'article' check (kind in ('article', 'publication', 'research')),
  cover_url text not null default '',
  external_url text not null default '',
  document_url text not null default '',
  is_published boolean not null default false,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text not null default '',
  website_url text not null default '',
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null default '',
  company text not null default '',
  quote text not null,
  avatar_url text not null default '',
  is_published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
alter table public.site_profile enable row level security;
alter table public.projects enable row level security;
alter table public.journal_posts enable row level security;
alter table public.clients enable row level security;
alter table public.testimonials enable row level security;

create policy "Admins can read their own admin record"
  on public.admin_users for select to authenticated
  using (user_id = auth.uid());

create policy "Public can read the site profile"
  on public.site_profile for select to anon, authenticated using (true);
create policy "Admins can manage the site profile"
  on public.site_profile for all to authenticated
  using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

create policy "Public can read published projects"
  on public.projects for select to anon, authenticated using (is_published);
create policy "Admins can manage projects"
  on public.projects for all to authenticated
  using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

create policy "Public can read published journal posts"
  on public.journal_posts for select to anon, authenticated using (is_published);
create policy "Admins can manage journal posts"
  on public.journal_posts for all to authenticated
  using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

create policy "Public can read published clients"
  on public.clients for select to anon, authenticated using (is_published);
create policy "Admins can manage clients"
  on public.clients for all to authenticated
  using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

create policy "Public can read published testimonials"
  on public.testimonials for select to anon, authenticated using (is_published);
create policy "Admins can manage testimonials"
  on public.testimonials for all to authenticated
  using (public.is_portfolio_admin()) with check (public.is_portfolio_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  104857600,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif', 'video/mp4', 'video/webm', 'application/pdf']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

create policy "Public can view portfolio media"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'portfolio-media');
create policy "Admins can upload portfolio media"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio-media' and public.is_portfolio_admin());
create policy "Admins can update portfolio media"
  on storage.objects for update to authenticated
  using (bucket_id = 'portfolio-media' and public.is_portfolio_admin())
  with check (bucket_id = 'portfolio-media' and public.is_portfolio_admin());
create policy "Admins can delete portfolio media"
  on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio-media' and public.is_portfolio_admin());
