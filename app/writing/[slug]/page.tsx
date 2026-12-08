import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import MarkdownContent from '@/components/MarkdownContent';
import { getJournalPost } from '@/lib/cms';

type PageProps = { params: Promise<{ slug: string }> };
const kindLabels = { article: 'Article', publication: 'Publication', research: 'Research' };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getJournalPost(slug);
  if (!post) return { title: 'Writing not found | Asen Chirantha' };
  return {
    title: `${post.title} | Asen Chirantha`,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: post.cover_url ? [post.cover_url] : [] }
  };
}

export default async function WritingDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getJournalPost(slug);
  if (!post) notFound();

  return (
    <article className="min-h-screen bg-[#080d18] px-6 pb-24 pt-36 text-white">
      <div className="mx-auto max-w-4xl">
        <Link href="/writing" className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"><span aria-hidden="true">←</span> All writing</Link>
        <header className="mb-12 mt-12">
          <span className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-300">{kindLabels[post.kind]}</span>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-8 text-slate-400">{post.excerpt}</p>
          <time className="mt-5 block text-sm text-slate-500" dateTime={post.published_at}>{new Date(post.published_at).toLocaleDateString('en', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
        </header>
        {post.cover_url && <img src={post.cover_url} alt="" className="mb-12 max-h-[34rem] w-full rounded-3xl border border-white/10 object-cover" />}
        {post.external_url && <a href={post.external_url} target="_blank" rel="noreferrer" className="mb-10 inline-flex items-center gap-2 rounded-full border border-blue-300/25 px-4 py-2.5 text-sm font-semibold text-blue-200 transition hover:bg-blue-300/10">View source or publication <span aria-hidden="true">↗</span></a>}
        {post.document_url && <a href={post.document_url} target="_blank" rel="noreferrer" className="mb-10 ml-3 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/5">Read PDF <span aria-hidden="true">↗</span></a>}
        <MarkdownContent content={post.body} />
      </div>
    </article>
  );
}
