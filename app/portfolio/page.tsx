import Link from 'next/link';
import PortfolioFilter from '@/components/PortfolioFilter';
import { getProjects } from '@/lib/cms';

export const metadata = {
  title: 'Portfolio | Asen Chirantha',
  description: 'Explore selected design, development, and digital projects by Asen Chirantha.'
};

export default async function PortfolioPage() {
  const projects = await getProjects();

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#080d18] px-6 pb-24 pt-32 text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(ellipse_at_top,rgba(0,102,255,0.16),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
        >
          <span aria-hidden="true">←</span> Back to home
        </Link>

        <header className="mb-12 mt-10 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-200">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            The portfolio
          </span>
          <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-7xl">
            Work that makes
            <br />
            <span className="text-slate-400">an impression.</span>
          </h1>
          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-xl text-base leading-7 text-slate-400">
              Explore projects across design, product experiences, and software development.
              Use the categories below to find the work you&apos;re interested in.
            </p>
            <span className="shrink-0 text-sm text-slate-500">
              {projects.length} projects
            </span>
          </div>
        </header>

        <PortfolioFilter projects={projects} />
      </div>
    </section>
  );
}
