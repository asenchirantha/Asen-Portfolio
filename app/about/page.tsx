import type { Metadata } from 'next';
import Link from 'next/link';
import BrandMark from '@/components/BrandMark';
import ScrollReveal from '@/components/ScrollReveal';
import { getProfile } from '@/lib/cms';

export const metadata: Metadata = {
  title: 'About Asen Chirantha',
  description: 'Meet Asen Chirantha, a creative developer focused on thoughtful, functional digital experiences.'
};

const approach = [
  { number: '01', title: 'Understand', description: 'Start with the people, the purpose, and the problem worth solving.' },
  { number: '02', title: 'Shape', description: 'Turn ideas into clear, considered experiences with a strong visual point of view.' },
  { number: '03', title: 'Build', description: 'Bring the design to life with reliable, responsive, and maintainable code.' },
  { number: '04', title: 'Refine', description: 'Polish the details, test the experience, and make every interaction feel intentional.' }
];

export default async function AboutPage() {
  const profile = await getProfile();
  const bioParagraphs = profile.about.split(/\n\s*\n/).filter(Boolean);

  return (
    <div className="min-h-screen overflow-hidden bg-[#080d18] text-white">
      <section className="relative px-6 pb-24 pt-36 sm:pb-28">
        <div aria-hidden="true" className="about-aurora pointer-events-none absolute inset-x-0 top-0 h-[38rem]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-grid opacity-[0.08]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <ScrollReveal className="relative mx-auto w-full max-w-md">
              <div className="about-photo-frame absolute -inset-4 rounded-[2rem] border border-blue-300/15" />
              <div className="absolute -inset-4 rotate-[-4deg] rounded-[2rem] border border-white/[0.06]" />
              <img
                src={profile.avatar_url || '/images/profile.jpg'}
                alt={profile.name}
                className="relative aspect-[4/5] w-full rounded-[1.7rem] border border-white/10 object-cover object-center shadow-2xl shadow-blue-950/30"
              />
              <div className="absolute -bottom-5 -right-3 rounded-2xl border border-white/10 bg-[#111a2c]/95 px-5 py-4 shadow-xl backdrop-blur">
                <p className="font-semibold">{profile.name}</p>
                <p className="mt-1 text-sm text-blue-200">{profile.title}</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">A little about me</p>
              <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
                Creative thinking.
                <br />
                <span className="text-slate-400">Thoughtful building.</span>
              </h1>
              <div className="mt-7 max-w-2xl space-y-5 text-base leading-8 text-slate-300">
                {bioParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                {profile.social_links.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit Asen on ${social.label}`}
                    className="social-link group inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-blue-300/40 hover:bg-blue-300/10 hover:text-white"
                  >
                    <BrandMark name={social.label} variant="inline" />
                    {social.label}
                    <span aria-hidden="true" className="text-slate-500 transition group-hover:text-blue-200">↗</span>
                  </a>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/portfolio" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-blue-100">
                  Explore my projects <span aria-hidden="true">↗</span>
                </Link>
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-blue-300/40 hover:bg-white/[0.04]">
                  Start a conversation <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section id="toolkit" className="border-y border-white/[0.07] bg-white/[0.02] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-9 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200">The toolkit</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Tools I use to bring ideas to life.</h2>
            <p className="mt-4 leading-7 text-slate-400">A living collection of the technologies and creative tools I work with.</p>
          </ScrollReveal>
          {profile.skills.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {profile.skills.map((skill, index) => (
                <ScrollReveal key={skill} delay={index * 0.04}>
                  <BrandMark name={skill} variant="tile" />
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <ScrollReveal>
              <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.02] p-7 sm:p-9">
                <p className="text-lg font-semibold">Your tools and skills will show here.</p>
                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">Add the tools you prefer in your admin profile and their recognizable brand marks will appear in this toolkit.</p>
                <Link href="/admin" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-200 transition hover:text-white">Update my toolkit <span aria-hidden="true">↗</span></Link>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">How I work</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">A thoughtful process, from idea to impact.</h2>
          </ScrollReveal>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {approach.map((step, index) => (
              <ScrollReveal key={step.number} delay={index * 0.07}>
                <article className="approach-card h-full rounded-3xl border border-white/10 bg-white/[0.025] p-6 transition sm:p-7">
                  <span className="text-xs font-semibold tracking-[0.18em] text-blue-300">{step.number}</span>
                  <h3 className="mt-8 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{step.description}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {profile.metrics.length > 0 && (
        <section className="border-y border-white/[0.07] bg-white/[0.02] px-6 py-16">
          <ScrollReveal>
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 md:grid-cols-4">
              {profile.metrics.map((metric, index) => (
                <div key={`${metric.label}-${index}`} className="rounded-2xl border border-white/[0.08] bg-black/10 px-5 py-5">
                  <p className="text-3xl font-semibold tracking-tight">{metric.value}{metric.suffix}</p>
                  <p className="mt-2 text-sm text-slate-500">{metric.label}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>
      )}

      {(profile.experience.length > 0 || profile.education.length > 0) && (
        <section className="px-6 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 border-t border-white/[0.08] pt-12 md:grid-cols-2">
            {profile.experience.length > 0 && (
              <ScrollReveal>
                <section aria-labelledby="experience-heading">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-300">Career</p>
                  <h2 id="experience-heading" className="mt-3 text-2xl font-semibold">Experience</h2>
                  <div className="mt-7 space-y-7">
                    {profile.experience.map((item, index) => (
                      <article key={`${item.organization}-${index}`} className="timeline-entry border-l border-blue-300/30 pl-5">
                        <h3 className="font-semibold">{item.role}</h3>
                        <p className="mt-1 text-slate-400">{item.organization}</p>
                        <p className="mt-1 text-xs text-slate-500">{item.period}</p>
                        {item.detail && <p className="mt-3 text-sm leading-6 text-slate-400">{item.detail}</p>}
                      </article>
                    ))}
                  </div>
                </section>
              </ScrollReveal>
            )}
            {profile.education.length > 0 && (
              <ScrollReveal delay={0.1}>
                <section aria-labelledby="education-heading">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-violet-300">Learning</p>
                  <h2 id="education-heading" className="mt-3 text-2xl font-semibold">Education</h2>
                  <div className="mt-7 space-y-7">
                    {profile.education.map((item, index) => (
                      <article key={`${item.institution}-${index}`} className="timeline-entry border-l border-violet-300/30 pl-5">
                        <h3 className="font-semibold">{item.qualification}</h3>
                        <p className="mt-1 text-slate-400">{item.institution}</p>
                        <p className="mt-1 text-xs text-slate-500">{item.year}</p>
                        {item.detail && <p className="mt-3 text-sm leading-6 text-slate-400">{item.detail}</p>}
                      </article>
                    ))}
                  </div>
                </section>
              </ScrollReveal>
            )}
          </div>
        </section>
      )}

      <section className="px-6 pb-24 sm:pb-32">
        <ScrollReveal>
          <div className="about-cta relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-blue-300/15 bg-gradient-to-br from-blue-500/15 via-[#111a2c] to-violet-500/10 p-8 sm:p-12">
            <div aria-hidden="true" className="contact-orbit absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10" />
            <div className="relative max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">A good place to start</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">Have an idea in mind?</h2>
              <p className="mt-4 max-w-xl leading-7 text-slate-300">Explore a few selected projects or get in touch to talk through what you&apos;re working on.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/portfolio" className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-blue-100">See my work ↗</Link>
                <Link href="/contact" className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-white transition hover:border-blue-300/40 hover:bg-white/[0.04]">Contact me ↗</Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
