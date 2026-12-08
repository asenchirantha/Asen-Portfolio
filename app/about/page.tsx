import type { Metadata } from 'next';
import Link from 'next/link';
import { getProfile } from '@/lib/cms';

export const metadata: Metadata = {
  title: 'About Asen Chirantha',
  description: 'Meet Asen Chirantha, a creative developer focused on beautiful, functional digital experiences.'
};

const socialInitials: Record<string, string> = {
  linkedin: 'in',
  github: 'GH',
  behance: 'Bē',
  dribbble: 'D'
};

export default async function AboutPage() {
  const profile = await getProfile();
  const bioParagraphs = profile.about.split(/\n\s*\n/).filter(Boolean);

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#080d18] px-6 pb-24 pt-36 text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] bg-[radial-gradient(ellipse_at_75%_5%,rgba(0,102,255,0.18),transparent_58%)]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-[2rem] border border-blue-300/15 rotate-3" />
            <div className="absolute -inset-4 rounded-[2rem] border border-white/[0.06] -rotate-3" />
            <img
              src={profile.avatar_url || '/images/profile.jpg'}
              alt={profile.name}
              className="relative aspect-[4/5] w-full rounded-[1.7rem] border border-white/10 object-cover object-center shadow-2xl shadow-blue-950/30"
            />
            <div className="absolute -bottom-5 -right-3 rounded-2xl border border-white/10 bg-[#111a2c]/95 px-5 py-4 shadow-xl backdrop-blur">
              <p className="font-semibold">{profile.name}</p>
              <p className="mt-1 text-sm text-blue-200">{profile.title}</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">A little about me</p>
            <h1 className="mt-5 text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Creative thinking.
              <br />
              <span className="text-slate-400">Thoughtful building.</span>
            </h1>
            <div className="mt-7 space-y-5 text-base leading-8 text-slate-300">
              {bioParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>

            {profile.skills.length > 0 && (
              <div className="mt-8">
                <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-400">What I work with</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.skills.map((skill) => <span key={skill} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300">{skill}</span>)}
                </div>
              </div>
            )}

            <div className="mt-9 flex flex-wrap gap-3">
              {profile.social_links.map((social) => {
                const platform = social.label.toLowerCase();
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit Asen on ${social.label}`}
                    className="group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-blue-300/40 hover:bg-blue-300/10 hover:text-white"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs font-bold text-white transition group-hover:bg-blue-300 group-hover:text-slate-950">
                      {socialInitials[platform] ?? social.label.slice(0, 2)}
                    </span>
                    {social.label}
                    <span aria-hidden="true" className="text-slate-500 transition group-hover:text-blue-200">↗</span>
                  </a>
                );
              })}
            </div>

            <Link href="/portfolio" className="mt-9 inline-flex items-center gap-2 text-sm font-semibold text-blue-200 transition hover:text-white">
              Explore my projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        {(profile.experience.length > 0 || profile.education.length > 0) && (
          <div className="mt-24 grid gap-12 border-t border-white/[0.08] pt-12 md:grid-cols-2">
            {profile.experience.length > 0 && (
              <section>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-300">Experience</p>
                <div className="mt-6 space-y-6">
                  {profile.experience.map((item, index) => (
                    <article key={`${item.organization}-${index}`} className="border-l border-blue-300/30 pl-5">
                      <h2 className="font-semibold">{item.role}</h2>
                      <p className="mt-1 text-slate-400">{item.organization}</p>
                      <p className="mt-1 text-xs text-slate-500">{item.period}</p>
                      {item.detail && <p className="mt-3 text-sm leading-6 text-slate-400">{item.detail}</p>}
                    </article>
                  ))}
                </div>
              </section>
            )}
            {profile.education.length > 0 && (
              <section>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet-300">Education</p>
                <div className="mt-6 space-y-6">
                  {profile.education.map((item, index) => (
                    <article key={`${item.institution}-${index}`} className="border-l border-violet-300/30 pl-5">
                      <h2 className="font-semibold">{item.qualification}</h2>
                      <p className="mt-1 text-slate-400">{item.institution}</p>
                      <p className="mt-1 text-xs text-slate-500">{item.year}</p>
                      {item.detail && <p className="mt-3 text-sm leading-6 text-slate-400">{item.detail}</p>}
                    </article>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
