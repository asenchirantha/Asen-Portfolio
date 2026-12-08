import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import MarkdownContent from '@/components/MarkdownContent';
import { getProject } from '@/lib/cms';

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: 'Project not found | Asen Chirantha' };
  return {
    title: `${project.title} | Asen Chirantha`,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, images: project.hero_url || project.cover_url ? [project.hero_url || project.cover_url] : [] }
  };
}

function getVideoEmbed(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'youtu.be') return `https://www.youtube-nocookie.com/embed/${parsed.pathname.slice(1)}`;
    if (parsed.hostname.endsWith('youtube.com')) {
      const videoId = parsed.searchParams.get('v');
      return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : null;
    }
    if (parsed.hostname.endsWith('vimeo.com')) {
      const videoId = parsed.pathname.split('/').filter(Boolean).pop();
      return videoId ? `https://player.vimeo.com/video/${videoId}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const videoEmbed = project.video_url ? getVideoEmbed(project.video_url) : null;

  return (
    <article className="min-h-screen bg-[#080d18] pb-24 text-white">
      <header className="relative isolate flex min-h-[65vh] items-end overflow-hidden px-6 pb-12 pt-36 sm:min-h-[75vh] sm:pb-16">
        {project.hero_url || project.cover_url ? (
          <img src={project.hero_url || project.cover_url} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0 -z-20 bg-gradient-to-br from-blue-500/25 via-indigo-950/30 to-[#080d18]">
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="absolute -right-20 -top-20 h-[36rem] w-[36rem] rounded-full border border-white/10" />
          </div>
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#080d18] via-[#080d18]/50 to-[#080d18]/10" />
        <div className="mx-auto w-full max-w-5xl">
          <Link href="/portfolio" className="mb-10 inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-white">
            <span aria-hidden="true">←</span> All projects
          </Link>
          <div className="flex flex-wrap gap-2">
            {project.category && <span className="rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-xs text-white/85 backdrop-blur">{project.category}</span>}
            {project.year && <span className="rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-xs text-white/85 backdrop-blur">{project.year}</span>}
          </div>
          <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight sm:text-7xl">{project.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">{project.summary}</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-12 px-6 pt-12 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="min-w-0">
          {project.content ? <MarkdownContent content={project.content} /> : <p className="text-slate-400">A detailed case study will be added soon.</p>}
        </div>
        <aside className="space-y-8">
          {project.tools.length > 0 && (
            <div><h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">Tools & skills</h2><ul className="mt-4 flex flex-wrap gap-2">{project.tools.map((tool) => <li key={tool} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300">{tool}</li>)}</ul></div>
          )}
          {project.url && <a href={project.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-blue-300/30 px-4 py-2.5 text-sm font-semibold text-blue-200 transition hover:bg-blue-300/10">Visit project <span aria-hidden="true">↗</span></a>}
        </aside>
      </div>

      {project.gallery_urls.length > 0 && (
        <div className="mx-auto mt-16 grid max-w-7xl gap-4 px-6 sm:grid-cols-2">
          {project.gallery_urls.map((image, index) => <img key={`${image}-${index}`} src={image} alt={`${project.title} project image ${index + 1}`} className="w-full rounded-2xl border border-white/10 object-cover" />)}
        </div>
      )}

      {project.video_url && (
        <div className="mx-auto mt-16 max-w-5xl px-6">
          <div className="aspect-video overflow-hidden rounded-3xl border border-white/10 bg-black">
            {videoEmbed ? (
              <iframe src={videoEmbed} title={`${project.title} video`} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
            ) : (
              <video src={project.video_url} controls preload="metadata" className="h-full w-full" />
            )}
          </div>
        </div>
      )}
    </article>
  );
}
