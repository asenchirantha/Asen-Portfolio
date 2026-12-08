# Asen Chirantha — Portfolio

A dark-first creative portfolio built with Next.js, Tailwind CSS, and Framer Motion. The public site showcases project case studies, media, client logos, testimonials, and writing. A private admin studio manages the content with Supabase.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set the Supabase variables in `.env.local` before using the CMS. The site can still be previewed without Supabase; it uses local portfolio examples and displays no CMS-only content.

## Connect Supabase

1. Create a Supabase project.
2. In **Project Settings → API**, copy the project URL and anon/public key into `.env.local`:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

3. Run the SQL files in `supabase/migrations/` in timestamp order in the Supabase SQL Editor. The first creates the content tables, row-level security policies, and the public `portfolio-media` bucket. The profile migration adds the existing bio, photo path, and social links without overwriting profile values already customized in the database.
4. In **Authentication → Users**, create your own user with a secure password. Do not enable public sign-ups.
5. Promote that account to site admin in the SQL Editor, replacing the email:

   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = 'you@example.com'
   on conflict (user_id) do nothing;
   ```

6. Visit `/admin`, sign in, and update your profile, metrics, education, experience, projects, writing, clients, and testimonials.

Never put a Supabase service-role key in the website or its `NEXT_PUBLIC_*` environment variables. The CMS uses Supabase Auth and database/storage policies instead.

## Deploy to Vercel

Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to the Vercel project’s Environment Variables for Preview and Production, then redeploy. Keep the Supabase service-role key out of Vercel unless a future server-only integration explicitly requires it.

The Supabase media bucket accepts images, MP4/WebM video, and PDFs up to 100 MB. Uploaded media is publicly viewable as portfolio content; uploads, edits, and deletes require an admin session.

## Content model

- **Profile:** name, headline, introduction, contact email, hero/profile images, metrics, skills, education, experience, and social links. The dedicated About page is at `/about`.
- **Projects:** category, cover/banner images, gallery images, tools, Markdown case study, video, live link, featured status, and publication status. Each published project gets a page at `/portfolio/[slug]`.
- **Writing:** articles, publications, and research with cover art, Markdown content, source links, and publication status. Pages live at `/writing/[slug]`.
- **Clients & testimonials:** add and publish client logos and quotes from the admin studio.

Markdown content is sanitized before rendering. Legacy `/blog` links redirect to `/writing`.

## Validation

```bash
npm run build
```
