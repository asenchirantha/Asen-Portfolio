import Link from 'next/link';
import { getJournalPosts } from '@/lib/cms';

export const metadata = {
  title: 'Writing, Publications & Research | Asen Chirantha',
  description: 'Articles, publications, and research by Asen Chirantha.'
};

const kindLabels = { article: 'Article', publication: 'Publication', research: 'Research' };

export default async function WritingPage() {
  const posts = await getJournalPosts();

  return (
    <section className="min-h-screen bg-[#080d18] px-6 pb-24 pt-36 text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(ellipse_at_top,rgba(0,102,255,0.15),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"><span aria-hidden="true">←</span> Home</Link>
        <header className="mb-12 mt-10 max-w-3xl">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Ideas & inquiry</span>
          <h1 className="mt-5 text-5xl font-semibold tracking-tight sm:text-7xl">Writing, research,<br /><span className="text-slate-400">and things learned.</span></h1>
          <p className="mt-6 max-w-xl leading-7 text-slate-400">A home for articles, research, publications, and notes. New work is published from the admin studio.</p>
        </header>

        {posts.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article key={post.id} className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition hover:border-blue-300/30">
                {post.cover_url ? <Link href={`/writing/${post.slug}`}><img src={post.cover_url} alt="" className="h-52 w-full object-cover" /></Link> : <div className="h-52 bg-gradient-to-br from-blue-500/15 via-indigo-950/20 to-violet-500/10"><div className="h-full bg-grid opacity-20" /></div>}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-semibold uppercase tracking-[0.15em] text-blue-300">{kindLabels[post.kind]}</span>
                    <time className="text-slate-500" dateTime={post.published_at}>{new Date(post.published_at).toLocaleDateString('en', { year: 'numeric', month: 'short', day: 'numeric' })}</time>
                  </div>
                  <h2 className="mt-4 text-xl font-semibold leading-snug"><Link href={`/writing/${post.slug}`} className="transition group-hover:text-blue-200">{post.title}</Link></h2>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{post.excerpt}</p>
                  <Link href={`/writing/${post.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white">Read more <span aria-hidden="true">↗</span></Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-slate-400">
            Writing and research will appear here when published.
          </div>
        )}
      </div>
    </section>
  );
}
