'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { PortfolioProject } from '@/lib/cms';

export default function PortfolioFilter({ projects }: { projects: PortfolioProject[] }) {
  const categories = ['All', ...Array.from(new Set(projects.map((project) => project.category).filter(Boolean)))];
  const [active, setActive] = useState('All');
  const filteredProjects = active === 'All' ? projects : projects.filter((project) => project.category === active);

  return (
    <div>
      <div className="mb-9 flex flex-wrap gap-2" aria-label="Filter projects by category">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              active === category
                ? 'border-blue-300/40 bg-blue-400/15 text-blue-100'
                : 'border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="group relative isolate min-h-[340px] overflow-hidden rounded-3xl border border-white/10 bg-[#0d1424] transition duration-300 hover:border-blue-300/30 sm:min-h-[420px]"
            >
              <Link href={`/portfolio/${project.slug}`} aria-label={`Read the ${project.title} case study`} className="absolute inset-0 z-10" />
              {project.cover_url ? (
                <img src={project.cover_url} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
              ) : (
                <div className={`absolute inset-0 -z-20 bg-gradient-to-br ${index % 2 ? 'from-violet-500/25 via-indigo-950/20 to-[#080d18]' : 'from-cyan-500/20 via-blue-950/20 to-[#080d18]'}`}>
                  <div className="absolute inset-0 bg-grid opacity-25" />
                  <div className="absolute -right-10 -top-20 h-80 w-80 rounded-full border border-white/10" />
                </div>
              )}
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#050912] via-[#050912]/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span className="rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-xs text-white/80 backdrop-blur">{project.category}</span>
                  {project.year && <span className="text-sm text-white/50">{project.year}</span>}
                </div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{project.title}</h2>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">{project.summary}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-lg transition group-hover:border-blue-300 group-hover:bg-blue-400 group-hover:text-slate-950" aria-hidden="true">↗</span>
                </div>
              </div>
              {project.url && <a href={project.url} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()} className="absolute right-6 top-6 z-20 rounded-full border border-white/20 bg-black/35 px-3 py-2 text-xs font-medium text-white backdrop-blur hover:bg-black/60">Visit live ↗</a>}
            </article>
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <p className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-slate-400">No projects in this category yet.</p>
      )}
    </div>
  );
}
