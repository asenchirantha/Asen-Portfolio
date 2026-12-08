import Link from 'next/link';
import ScrollReveal from '@/components/ScrollReveal';
import { getClients, getJournalPosts, getProfile, getProjects, getTestimonials } from '@/lib/cms';

export const metadata = {
  title: 'Asen Chirantha — Portfolio',
  description: 'Selected projects, writing, research, and digital work by Asen Chirantha.'
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

const motionPhrases = ['Design with intent', 'Make it useful', 'Build with care', 'Stay curious'];

export default async function HomePage() {
  const [profile, allProjects, clients, testimonials, writing] = await Promise.all([
    getProfile(),
    getProjects(),
    getClients(),
    getTestimonials(),
    getJournalPosts()
  ]);
  const featuredProjects = allProjects.filter((project) => project.featured).slice(0, 4);
  const projectsToShow = featuredProjects.length ? featuredProjects : allProjects.slice(0, 4);

  return (
    <div className="min-h-screen overflow-hidden bg-[#080d18] text-white">
      <section id="hero" className="relative flex min-h-[88vh] items-center overflow-hidden px-6 py-32 sm:min-h-[92vh] sm:py-36">
        {profile.hero_image_url && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{ backgroundImage: `url("${profile.hero_image_url.replace(/["\\]/g, '')}")` }}
          />
        )}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_28%,rgba(0,135,255,0.22),transparent_36%),linear-gradient(180deg,rgba(8,13,24,0.05),#080d18_95%)]" />
        <div className="absolute inset-0 bg-grid opacity-[0.12]" />
        <div aria-hidden="true" className="hero-aurora absolute inset-0" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div className="portfolio-hero-copy max-w-4xl">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-sm text-blue-200">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              {profile.title || 'Independent designer & developer'}
            </p>
            <h1 className="text-5xl font-semibold leading-[1.03] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
              {profile.headline || 'Making digital things that matter.'}
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              {profile.about}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/portfolio" className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-blue-100">
                Explore selected work <Arrow />
              </Link>
              <Link href="/writing" className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/[0.07]">
                Writing & research <Arrow />
              </Link>
            </div>
          </div>
          <aside className="portfolio-hero-art relative mx-auto h-[360px] w-full max-w-[520px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c1424] shadow-2xl shadow-blue-950/30" aria-label="Abstract animated artwork for design and development">
            <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(56,189,248,0.18),transparent_36%),linear-gradient(145deg,#111d34,#0b1020_70%)]" />
            <div aria-hidden="true" className="hero-orbit absolute -right-16 -top-24 h-80 w-80 rounded-full border border-cyan-200/15" />
            <div aria-hidden="true" className="absolute -right-3 top-8 h-64 w-64 rounded-full border border-blue-200/10" />
            <div aria-hidden="true" className="absolute inset-0 bg-grid opacity-20" />
            <svg className="hero-graphic absolute inset-0 h-full w-full" viewBox="0 0 520 460" fill="none" aria-hidden="true">
              <defs>
                <radialGradient id="hero-core" cx="0" cy="0" r="1" gradientTransform="translate(260 225) rotate(90) scale(130)">
                  <stop stopColor="#67E8F9" stopOpacity=".85" />
                  <stop offset=".48" stopColor="#6366F1" stopOpacity=".42" />
                  <stop offset="1" stopColor="#111827" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="hero-line" x1="88" y1="136" x2="412" y2="326" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#67E8F9" />
                  <stop offset=".52" stopColor="#818CF8" />
                  <stop offset="1" stopColor="#E879F9" />
                </linearGradient>
                <linearGradient id="hero-panel" x1="170" y1="143" x2="354" y2="308" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#1E293B" stopOpacity=".94" />
                  <stop offset="1" stopColor="#111827" stopOpacity=".7" />
                </linearGradient>
              </defs>
              <circle cx="260" cy="230" r="136" fill="url(#hero-core)" />
              <ellipse className="hero-art-orbit" cx="260" cy="230" rx="195" ry="91" stroke="url(#hero-line)" strokeOpacity=".6" />
              <ellipse className="hero-art-orbit hero-art-orbit-reverse" cx="260" cy="230" rx="144" ry="203" stroke="white" strokeOpacity=".15" />
              <path className="hero-art-trail" d="M82 330C145 291 173 293 215 322C259 352 302 360 438 276" stroke="url(#hero-line)" strokeWidth="1.5" strokeLinecap="round" />
              <circle className="hero-art-dot" cx="112" cy="306" r="5" fill="#67E8F9" />
              <circle className="hero-art-dot hero-art-dot-delay" cx="418" cy="154" r="4" fill="#C4B5FD" />
              <g className="hero-art-card">
                <rect x="164" y="139" width="192" height="174" rx="28" fill="url(#hero-panel)" stroke="white" strokeOpacity=".2" />
                <rect x="184" y="160" width="152" height="82" rx="17" fill="#0B1220" stroke="white" strokeOpacity=".12" />
                <circle cx="260" cy="201" r="27" fill="url(#hero-core)" />
                <path d="M236 207L252 190L266 203L278 193" stroke="url(#hero-line)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="184" y="258" width="86" height="7" rx="3.5" fill="white" fillOpacity=".76" />
                <rect x="184" y="275" width="126" height="5" rx="2.5" fill="white" fillOpacity=".24" />
                <rect x="184" y="287" width="102" height="5" rx="2.5" fill="white" fillOpacity=".14" />
              </g>
            </svg>
            <div className="hero-float-card absolute left-5 top-5 max-w-[205px] rounded-2xl border border-white/10 bg-[#080d18]/75 p-4 shadow-xl backdrop-blur-xl sm:left-7 sm:top-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-200">Creative practice</p>
              <p className="mt-2 text-sm leading-5 text-white">Thoughtful design, brought to life with code.</p>
            </div>
            <div className="hero-float-card hero-float-card-reverse absolute bottom-5 right-5 rounded-2xl border border-white/10 bg-[#080d18]/75 px-4 py-3 shadow-xl backdrop-blur-xl sm:bottom-7 sm:right-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white">Design <span className="text-blue-300">×</span> Technology</p>
              <p className="mt-1 text-xs text-slate-400">From first sketch to final detail</p>
            </div>
          </aside>
        </div>
      </section>

      <div className="motion-marquee border-y border-white/[0.07] bg-white/[0.02] py-4" aria-hidden="true">
        <div className="motion-marquee-track">
          {[0, 1].map((loop) => (
            <span key={loop} className="motion-marquee-group">
              {motionPhrases.map((phrase) => (
                <span key={phrase} className="inline-flex items-center gap-8">
                  <span>{phrase}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/70" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {profile.metrics.length > 0 && (
        <section className="px-6 pb-16">
          <ScrollReveal>
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 md:grid-cols-4">
              {profile.metrics.map((metric, index) => (
                <div key={`${metric.label}-${index}`} className="rounded-2xl border border-white/[0.08] bg-white/[0.025] px-5 py-5">
                  <p className="text-3xl font-semibold tracking-tight text-white">{metric.value}{metric.suffix}</p>
                  <p className="mt-2 text-sm text-slate-500">{metric.label}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>
      )}

      <section id="work" className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Selected work</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Projects with a point of view.</h2>
              </div>
              <Link href="/portfolio" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white">
                View all projects <Arrow />
              </Link>
            </div>
          </ScrollReveal>
          {projectsToShow.length ? (
            <div className="grid gap-5 md:grid-cols-2">
              {projectsToShow.map((project, index) => (
                <ScrollReveal key={project.id} className="h-full" delay={index * 0.08}>
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="project-card group relative isolate block min-h-[340px] overflow-hidden rounded-3xl border border-white/10 bg-[#0d1424] sm:min-h-[440px]"
                  >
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
                        <span className="text-sm text-white/50">{project.year}</span>
                      </div>
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{project.title}</h3>
                          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">{project.summary}</p>
                        </div>
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-lg transition group-hover:border-blue-300 group-hover:bg-blue-400 group-hover:text-slate-950"><Arrow /></span>
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <p className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-slate-400">Projects will appear here as soon as they are published from the admin panel.</p>
          )}
        </div>
      </section>

      {(profile.skills.length > 0 || profile.education.length > 0 || profile.experience.length > 0) && (
        <section id="about" className="border-y border-white/[0.07] bg-white/[0.02] px-6 py-20 sm:py-24">
          <ScrollReveal>
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">A little about me</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight">Ideas, craft, and the details in between.</h2>
                <p className="mt-5 leading-7 text-slate-400">{profile.about}</p>
                {profile.skills.length > 0 && (
                  <div className="mt-8 flex flex-wrap gap-2">
                    {profile.skills.map((skill) => <span key={skill} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300">{skill}</span>)}
                  </div>
                )}
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                {profile.experience.length > 0 && (
                  <div>
                    <h3 className="mb-5 text-lg font-semibold">Experience</h3>
                    <div className="space-y-5">
                      {profile.experience.map((item, index) => <div key={`${item.organization}-${index}`} className="border-l border-blue-400/30 pl-4">
                        <p className="font-medium">{item.role}</p><p className="mt-1 text-sm text-slate-400">{item.organization}</p><p className="mt-1 text-xs text-slate-500">{item.period}</p>
                      </div>)}
                    </div>
                  </div>
                )}
                {profile.education.length > 0 && (
                  <div>
                    <h3 className="mb-5 text-lg font-semibold">Education</h3>
                    <div className="space-y-5">
                      {profile.education.map((item, index) => <div key={`${item.institution}-${index}`} className="border-l border-violet-400/30 pl-4">
                        <p className="font-medium">{item.qualification}</p><p className="mt-1 text-sm text-slate-400">{item.institution}</p><p className="mt-1 text-xs text-slate-500">{item.year}</p>
                      </div>)}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </ScrollReveal>
        </section>
      )}

      <section id="clients" className="border-y border-white/[0.07] bg-white/[0.02] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Selected collaborations</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Good work brings people together.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-400">A few of the teams and people I&apos;ve had the pleasure of working with.</p>
          </ScrollReveal>
          {clients.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {clients.map((client, index) => (
                <ScrollReveal key={client.id} delay={index * 0.06}>
                  <a
                    href={client.website_url || undefined}
                    target={client.website_url ? '_blank' : undefined}
                    rel={client.website_url ? 'noreferrer' : undefined}
                    className="client-logo-card group flex min-h-24 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition"
                  >
                    {client.logo_url
                      ? <img src={client.logo_url} alt={client.name} className="h-10 max-w-36 object-contain opacity-60 grayscale transition duration-300 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0" />
                      : <span className="text-center text-base font-semibold tracking-tight text-slate-400 transition group-hover:text-white">{client.name}</span>}
                  </a>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <ScrollReveal>
              <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-12 text-center">
                <div aria-hidden="true" className="mb-5 flex -space-x-3">
                  <span className="collab-mark flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#111a2c]"><span className="h-4 w-4 rounded-full border border-cyan-200/70" /></span>
                  <span className="collab-mark collab-mark-delay flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#111a2c]"><span className="h-4 w-4 rotate-45 rounded-sm border border-blue-200/70" /></span>
                  <span className="collab-mark collab-mark-slow flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#111a2c]"><span className="h-4 w-4 rounded-full bg-violet-200/70" /></span>
                </div>
                <p className="text-lg font-semibold text-white">Your collaborators belong here.</p>
                <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">Add client names and logos in the admin studio to create your own collaboration wall.</p>
                <Link href="/admin" className="mt-5 text-sm font-semibold text-blue-200 transition hover:text-white">Manage client logos <Arrow /></Link>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      <section id="testimonials" className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Kind words</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight">What collaborators say.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-400">A few words from the people behind the work.</p>
          </ScrollReveal>
          {testimonials.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {testimonials.slice(0, 4).map((testimonial, index) => (
                <ScrollReveal key={testimonial.id} delay={index * 0.08}>
                  <blockquote className="testimonial-card h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition sm:p-8">
                    <span className="text-3xl text-blue-300">“</span>
                    <p className="mt-2 text-lg leading-8 text-slate-200">{testimonial.quote}</p>
                    <footer className="mt-7 flex items-center gap-3">
                      {testimonial.avatar_url && <img src={testimonial.avatar_url} alt="" className="h-10 w-10 rounded-full object-cover" />}
                      <div><p className="text-sm font-semibold">{testimonial.name}</p><p className="mt-1 text-xs text-slate-500">{[testimonial.role, testimonial.company].filter(Boolean).join(' · ')}</p></div>
                    </footer>
                  </blockquote>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <ScrollReveal>
              <div className="testimonial-empty relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-400/[0.06] via-white/[0.025] to-violet-400/[0.06] p-8 sm:p-10">
                <span aria-hidden="true" className="absolute -right-4 -top-14 text-[12rem] leading-none text-white/[0.025]">“</span>
                <div className="relative max-w-2xl">
                  <p className="text-2xl font-medium leading-9 text-white sm:text-3xl">The best work is built together.</p>
                  <p className="mt-3 text-sm leading-6 text-slate-400">Client feedback will appear here once you add testimonials in the admin studio.</p>
                  <Link href="/admin" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-200 transition hover:text-white">Add a testimonial <Arrow /></Link>
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {writing.length > 0 && (
        <section className="border-y border-white/[0.07] bg-white/[0.02] px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <ScrollReveal className="mb-9">
              <div className="flex items-end justify-between gap-5">
                <div><p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Notes & research</p><h2 className="mt-4 text-4xl font-semibold tracking-tight">Ideas worth sharing.</h2></div>
                <Link href="/writing" className="hidden items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white sm:inline-flex">All writing <Arrow /></Link>
              </div>
            </ScrollReveal>
            <div className="grid gap-4 md:grid-cols-3">
              {writing.slice(0, 3).map((post, index) => (
                <ScrollReveal key={post.id} delay={index * 0.08}>
                  <Link href={`/writing/${post.slug}`} className="group block overflow-hidden rounded-3xl border border-white/10 bg-[#0a1020] transition hover:border-blue-300/30">
                    {post.cover_url && <img src={post.cover_url} alt="" className="h-48 w-full object-cover transition duration-500 group-hover:scale-[1.02]" />}
                    <div className="p-6"><p className="text-xs font-semibold uppercase tracking-[0.15em] text-blue-300">{post.kind}</p><h3 className="mt-3 text-xl font-semibold">{post.title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{post.excerpt}</p></div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="contact" className="px-6 py-24 sm:py-32">
        <ScrollReveal>
          <div className="contact-panel relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-blue-300/15 bg-gradient-to-br from-blue-500/15 via-[#111a2c] to-violet-500/10 p-8 sm:p-14">
            <div className="contact-orbit absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10" />
            <div className="relative max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-200">Have a good one in mind?</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-6xl">Let&apos;s make something meaningful.</h2>
              <p className="mt-5 max-w-xl leading-7 text-slate-300">For project enquiries, research collaborations, or a thoughtful hello, I&apos;d love to hear from you.</p>
              {profile.email && <a href={`mailto:${profile.email}`} className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-blue-100">Get in touch <Arrow /></a>}
              <div className="mt-8 flex flex-wrap gap-5">
                {profile.social_links.map((link) => <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="text-sm text-slate-300 underline decoration-white/20 underline-offset-4 hover:text-white">{link.label} ↗</a>)}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
