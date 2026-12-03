import type { CSSProperties, ReactNode } from 'react';
import type { Metadata } from 'next';
import ExperienceAccordion from './ExperienceAccordion';
import {
  CONTACT,
  EDUCATION,
  FEATURED_WORK,
  HIGHLIGHT_SKILLS,
  OWN_APPS,
  PERSONAL_PROJECT,
  PROFILE,
  PROOF_STATS,
  FEATURED_RECOMMENDATIONS,
  type OwnApp,
} from './content';

export const metadata: Metadata = {
  title: { absolute: `${CONTACT.name} — Portfolio` },
  description: `${CONTACT.title}. ${PROFILE.valueLine}`,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  alternates: { canonical: '/p/portfolio/' },
};

/**
 * Page-scoped styles. Colours come from the site tokens (--ndl-*) so both themes work;
 * per-app accents arrive as --a-d / --a-l custom properties on each card.
 */
const PF_CSS = `
.pf-root{--pf-blue:#60a5fa;--pf-violet:#a78bfa;--pf-amber:#fbbf24}
[data-theme="light"] .pf-root{--pf-blue:#2563eb;--pf-violet:#7c3aed;--pf-amber:#b45309}

.pf-hero{position:relative;isolation:isolate;overflow:hidden;border-bottom:1px solid var(--ndl-border)}
.pf-hero::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;
  background:
    radial-gradient(42rem 28rem at 85% 10%, rgba(99,102,241,.22), transparent 65%),
    radial-gradient(34rem 24rem at 10% 0%, rgba(59,130,246,.16), transparent 60%),
    radial-gradient(30rem 20rem at 70% 100%, rgba(245,158,11,.10), transparent 60%)}
[data-theme="light"] .pf-hero::before{
  background:
    radial-gradient(42rem 28rem at 85% 10%, rgba(99,102,241,.14), transparent 65%),
    radial-gradient(34rem 24rem at 10% 0%, rgba(59,130,246,.12), transparent 60%),
    radial-gradient(30rem 20rem at 70% 100%, rgba(245,158,11,.10), transparent 60%)}

.pf-eyebrow{display:inline-flex;align-items:center;gap:.5rem;font-size:.7rem;font-weight:600;letter-spacing:.18em;
  text-transform:uppercase;color:var(--pf-blue);background:color-mix(in srgb,var(--pf-blue) 10%,transparent);
  border:1px solid color-mix(in srgb,var(--pf-blue) 28%,transparent);border-radius:999px;padding:.35rem .85rem}
.pf-name-accent{background:linear-gradient(110deg,var(--pf-blue),var(--pf-violet) 55%,var(--pf-amber));
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}

.pf-btn{display:inline-flex;align-items:center;gap:.5rem;height:2.75rem;padding:0 1.25rem;border-radius:999px;
  font-size:.875rem;font-weight:600;text-decoration:none;transition:transform .2s,box-shadow .2s,border-color .2s,background .2s}
.pf-btn-primary{color:#fff;background:linear-gradient(135deg,#3b82f6,#6366f1);box-shadow:0 10px 30px -10px rgba(79,70,229,.7)}
.pf-btn-primary:hover{transform:translateY(-1px);box-shadow:0 14px 34px -10px rgba(79,70,229,.85)}
.pf-btn-ghost{color:var(--ndl-text);border:1px solid var(--ndl-border);background:var(--ndl-surface)}
.pf-btn-ghost:hover{border-color:color-mix(in srgb,var(--pf-blue) 50%,var(--ndl-border))}

.pf-stat{border:1px solid var(--ndl-border);background:color-mix(in srgb,var(--ndl-surface) 70%,transparent);
  border-radius:1rem;padding:1rem 1.1rem;backdrop-filter:blur(6px)}
.pf-stat-num{font-size:1.9rem;line-height:1;font-weight:600;letter-spacing:-.02em;
  background:linear-gradient(135deg,var(--ndl-text),var(--pf-blue));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}

.pf-phone{position:absolute;width:12.5rem;aspect-ratio:9/19;border-radius:2rem;overflow:hidden;
  border:6px solid #0f1420;background:#0f1420;box-shadow:0 30px 60px -20px rgba(2,6,23,.65),0 0 0 1px rgba(148,163,184,.18)}
.pf-phone img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}

.pf-section-num{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:.75rem;color:var(--pf-blue)}
.pf-section-rule{flex:1;height:1px;background:linear-gradient(90deg,var(--ndl-border),transparent)}

.pf-card{background:var(--ndl-surface);border:1px solid var(--ndl-border);border-radius:1.25rem;
  transition:transform .25s ease,border-color .25s ease,box-shadow .25s ease}
.pf-card:hover{transform:translateY(-2px);box-shadow:0 20px 40px -24px rgba(2,6,23,.55)}

.pf-chip{display:inline-flex;align-items:center;font-size:.75rem;line-height:1;padding:.4rem .65rem;border-radius:999px;
  border:1px solid var(--ndl-border);color:var(--ndl-text-secondary);background:var(--ndl-surface-2)}

.pf-app{--a:var(--a-d)}
[data-theme="light"] .pf-app{--a:var(--a-l)}
.pf-app:hover{border-color:color-mix(in srgb,var(--a) 45%,var(--ndl-border))}
.pf-app-glow{position:absolute;inset:auto -20% -40% auto;width:22rem;height:22rem;border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,color-mix(in srgb,var(--a) 22%,transparent),transparent 65%)}
.pf-accent{color:var(--a)}
.pf-tick{flex:none;width:1.1rem;height:1.1rem;border-radius:999px;display:inline-flex;align-items:center;justify-content:center;
  margin-top:.2rem;color:var(--a);background:color-mix(in srgb,var(--a) 16%,transparent)}
.pf-app-phone{width:100%;max-width:11rem;aspect-ratio:9/16;border-radius:1.5rem;overflow:hidden;
  border:5px solid #0f1420;background:#0f1420;box-shadow:0 24px 50px -22px color-mix(in srgb,var(--a) 70%,#020617)}
.pf-app-phone img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}

.pf-link{display:inline-flex;align-items:center;gap:.35rem;font-size:.875rem;font-weight:500;color:var(--pf-blue);text-decoration:none}
.pf-link:hover{text-decoration:underline;text-underline-offset:4px}

.pf-spotlight{padding:1px;border-radius:1.5rem;background:linear-gradient(135deg,rgba(245,158,11,.7),rgba(99,102,241,.55) 55%,rgba(34,211,238,.5))}
.pf-spotlight-inner{border-radius:calc(1.5rem - 1px);background:var(--ndl-surface);position:relative;overflow:hidden}
.pf-spotlight-inner::before{content:"";position:absolute;inset:-30% -10% auto auto;width:28rem;height:28rem;border-radius:50%;pointer-events:none;
  background:radial-gradient(circle,rgba(245,158,11,.14),transparent 65%)}
.pf-mini{border:1px solid var(--ndl-border);background:var(--ndl-surface-2);border-radius:.9rem;padding:1rem}
.pf-status{display:inline-flex;align-items:center;gap:.4rem;font-size:.7rem;font-weight:600;letter-spacing:.08em;text-transform:uppercase;
  color:#34d399;background:rgba(16,185,129,.12);border:1px solid rgba(52,211,153,.3);border-radius:999px;padding:.25rem .65rem}
[data-theme="light"] .pf-status{color:#047857;background:#d1fae5;border-color:#6ee7b7}

.pf-quote{position:relative;padding:1.75rem 1.5rem 1.5rem}
.pf-quote-mark{position:absolute;top:.4rem;right:1.1rem;font-size:4.5rem;line-height:1;font-family:Georgia,serif;
  color:color-mix(in srgb,var(--pf-violet) 30%,transparent);pointer-events:none}

@media (prefers-reduced-motion: reduce){.pf-card,.pf-btn{transition:none}.pf-card:hover,.pf-btn-primary:hover{transform:none}}
`;

function cssVars(vars: Record<string, string>): CSSProperties {
  return vars as CSSProperties;
}

function SectionHeading({ num, label, title, intro }: { num: string; label: string; title: string; intro?: ReactNode }) {
  return (
    <header className="mb-8 sm:mb-10">
      <div className="flex items-center gap-3 mb-3">
        <span className="pf-section-num">{num}</span>
        <span className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-400">{label}</span>
        <span className="pf-section-rule" aria-hidden="true" />
      </div>
      <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-[var(--ndl-text)]">{title}</h2>
      {intro ? <p className="mt-3 text-base text-slate-400 font-light leading-relaxed max-w-2xl">{intro}</p> : null}
    </header>
  );
}

function MailIcon() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function ContactButtons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href={`mailto:${CONTACT.email}`} className="pf-btn pf-btn-primary ndl-on-accent" title={CONTACT.email}>
        <MailIcon />
        Email
      </a>
      <a href={CONTACT.linkedInUrl} target="_blank" rel="noopener noreferrer" className="pf-btn pf-btn-ghost">
        <LinkedInIcon />
        LinkedIn
      </a>
    </div>
  );
}

function TextLink({ href, label }: { href: string; label: string }) {
  const external = href.startsWith('http');
  return (
    <a href={href} className="pf-link" {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {label}
      <span aria-hidden="true">↗</span>
    </a>
  );
}

const STORE_BADGES = {
  play: { src: '/badges/google-play-badge.png', alt: 'Get it on Google Play', width: 135 },
  apple: { src: '/badges/app-store-badge.svg', alt: 'Download on the App Store', width: 120 },
} as const;

function StoreBadge({ href, store }: { href: string; store: keyof typeof STORE_BADGES }) {
  const badge = STORE_BADGES[store];
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex leading-none">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={badge.src} alt={badge.alt} width={badge.width} height={40} className="block h-10 w-auto" />
    </a>
  );
}

function Chips({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5 list-none p-0 m-0">
      {items.map((item) => (
        <li key={item} className="pf-chip">{item}</li>
      ))}
    </ul>
  );
}

function Tick() {
  return (
    <span className="pf-tick" aria-hidden="true">
      <svg className="h-2.5 w-2.5" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M2.5 6.5l2.2 2.2L9.5 3.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** Fanned phones in the hero, built from the own-app screenshots. */
function HeroPhones() {
  const [a, b, c] = OWN_APPS;
  const phones = [
    { app: b, style: { left: '0', top: '2.5rem', transform: 'rotate(-9deg)' } },
    { app: c, style: { right: '0', top: '2.5rem', transform: 'rotate(9deg)' } },
    { app: a, style: { left: '50%', top: '0', transform: 'translateX(-50%)', zIndex: 2 } },
  ];
  return (
    <div className="relative mx-auto hidden lg:block w-[25rem] h-[29rem]" aria-hidden="true">
      {phones.map(({ app, style }) =>
        app ? (
          <div key={app.name} className="pf-phone" style={style as CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={app.screenshot} alt="" width={540} height={1140} />
          </div>
        ) : null,
      )}
    </div>
  );
}

function AppCard({ app, index }: { app: OwnApp; index: number }) {
  const flip = index % 2 === 1;
  return (
    <article
      className="pf-card pf-app relative overflow-hidden"
      style={cssVars({ '--a-d': app.accent.dark, '--a-l': app.accent.light })}
    >
      <div className="pf-app-glow" aria-hidden="true" />
      <div className={`relative grid gap-8 p-6 sm:p-8 md:items-center ${flip ? 'md:grid-cols-[11rem_1fr]' : 'md:grid-cols-[1fr_11rem]'}`}>
        <div className={flip ? 'md:order-2' : ''}>
          <div className="flex items-center gap-4 mb-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={app.icon} alt="" width={56} height={56} className="h-14 w-14 rounded-2xl shadow-lg" />
            <div>
              <h3 className="text-2xl font-medium tracking-tight text-[var(--ndl-text)]">{app.name}</h3>
              <p className="pf-accent text-xs font-semibold tracking-[0.14em] uppercase mt-0.5">{app.tagline}</p>
            </div>
          </div>
          <p className="text-base text-slate-400 font-light leading-relaxed mb-5">{app.blurb}</p>
          <ul className="space-y-2.5 mb-6 list-none p-0">
            {app.highlights.map((item) => (
              <li key={item} className="flex gap-3 text-sm text-slate-400 font-light leading-relaxed">
                <Tick />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mb-6">
            <Chips items={app.tech} />
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <StoreBadge href={app.playStore} store="play" />
            {app.appStore ? <StoreBadge href={app.appStore} store="apple" /> : null}
            <TextLink href={app.productPage} label="Details" />
            {app.webTool ? <TextLink href={app.webTool} label="Web tool" /> : null}
          </div>
        </div>
        <div className={`flex justify-center ${flip ? 'md:order-1' : ''}`}>
          <div className="pf-app-phone">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={app.screenshot} alt={`${app.name} app screen`} width={540} height={960} loading="lazy" />
          </div>
        </div>
      </div>
    </article>
  );
}

export default function PrivatePortfolioPage() {
  return (
    <main className="pf-root min-h-screen bg-[var(--ndl-bg)] text-[var(--ndl-text)]">
      <style>{PF_CSS}</style>

      {/* Hero */}
      <section className="pf-hero">
        <div className="pointer-events-none absolute inset-0 ndl-dot-grid opacity-60" aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20 grid lg:grid-cols-[1.15fr_1fr] gap-12 items-center">
          <div>
            <p className="pf-eyebrow mb-6">{PROFILE.eyebrow}</p>
            <h1 className="text-5xl sm:text-6xl font-light tracking-tight leading-[1.05] mb-4">
              {CONTACT.name.split(' ')[0]}{' '}
              <span className="pf-name-accent font-normal">{CONTACT.name.split(' ').slice(1).join(' ')}</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-300 font-light mb-5">{CONTACT.title}</p>
            <p className="text-base sm:text-lg text-slate-400 font-light leading-relaxed max-w-xl mb-8">
              {PROFILE.valueLine}
            </p>
            <ContactButtons />
            <dl className="mt-10 grid grid-cols-3 gap-3 max-w-lg">
              {PROOF_STATS.map((stat) => (
                <div key={stat.label} className="pf-stat">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="pf-stat-num m-0">{stat.value}</dd>
                  <dd className="text-[0.7rem] tracking-wide text-slate-400 uppercase mt-2 leading-snug m-0">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <HeroPhones />
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-16 sm:py-24 space-y-24 sm:space-y-28">
        {/* Personal project spotlight */}
        <section>
          <SectionHeading num="01" label="Personal project" title="Building a SaaS, solo, end to end" />
          <div className="pf-spotlight">
            <article className="pf-spotlight-inner p-6 sm:p-10">
              <div className="relative">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3 className="text-3xl font-medium tracking-tight text-[var(--ndl-text)]">{PERSONAL_PROJECT.name}</h3>
                  <span className="pf-status">
                    <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                    {PERSONAL_PROJECT.status}
                  </span>
                </div>
                <p className="text-sm font-medium tracking-wide text-amber-500 mb-5">{PERSONAL_PROJECT.tagline}</p>
                <p className="text-base sm:text-lg text-slate-400 font-light leading-relaxed mb-8 max-w-3xl">
                  {PERSONAL_PROJECT.pitch}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none p-0 m-0 mb-8">
                  {PERSONAL_PROJECT.highlights.map((h) => (
                    <li key={h.title} className="pf-mini">
                      <h4 className="text-base font-medium text-[var(--ndl-text)] mb-1.5">{h.title}</h4>
                      <p className="text-sm text-slate-400 font-light leading-relaxed">{h.desc}</p>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                  <Chips items={PERSONAL_PROJECT.tech} />
                  <a href={PERSONAL_PROJECT.liveUrl} className="pf-btn pf-btn-primary ndl-on-accent shrink-0 self-start sm:self-auto">
                    Try FreelanceOS <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Own apps */}
        <section>
          <SectionHeading
            num="02"
            label="Apps I built & ship"
            title="My own apps, live in the stores"
            intro="Designed, built and published end-to-end under Nexus Digital Labs — product, UX, code, monetisation and Play Store and App Store releases."
          />
          <div className="space-y-6">
            {OWN_APPS.map((app, i) => (
              <AppCard key={app.name} app={app} index={i} />
            ))}
          </div>
        </section>

        {/* Client & employer work */}
        <section>
          <SectionHeading num="03" label="Client & employer work" title="Products shipped with teams" />
          <div className="grid gap-6 md:grid-cols-2">
            {FEATURED_WORK.map((project) => (
              <article key={project.name} className="pf-card flex flex-col p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-slate-500 mb-2">{project.company}</p>
                <h3 className="text-2xl font-medium tracking-tight text-[var(--ndl-text)] mb-3">{project.name}</h3>
                <p className="text-base text-slate-400 font-light leading-relaxed mb-5">{project.blurb}</p>
                <ul className="space-y-2.5 mb-6 list-none p-0 pf-app" style={cssVars({ '--a-d': '#60a5fa', '--a-l': '#2563eb' })}>
                  {project.outcomes.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-slate-400 font-light leading-relaxed">
                      <Tick />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mb-6">
                  <Chips items={project.tech} />
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3">
                  {project.stores.playStore ? <StoreBadge href={project.stores.playStore} store="play" /> : null}
                  {project.stores.appStore ? <StoreBadge href={project.stores.appStore} store="apple" /> : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Recommendations */}
        <section>
          <SectionHeading num="04" label="Recommendations" title="What people I've worked with say" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_RECOMMENDATIONS.map((rec) => (
              <figure key={`${rec.name}-${rec.date}`} className="pf-card pf-quote m-0 flex flex-col">
                <span className="pf-quote-mark" aria-hidden="true">&ldquo;</span>
                <blockquote className="m-0 mb-6">
                  <p className="text-base text-slate-300 font-light leading-relaxed">{rec.quote}</p>
                </blockquote>
                <figcaption className="mt-auto border-t border-[var(--ndl-border)] pt-4">
                  <p className="text-sm text-[var(--ndl-text)] font-medium leading-snug">{rec.title}</p>
                  <p className="text-xs tracking-wide text-slate-500 uppercase mt-1.5">
                    {rec.relationship} · {rec.date}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-8 text-sm text-slate-500">
            More recommendations on <TextLink href={CONTACT.linkedInUrl} label="LinkedIn" />
          </p>
        </section>

        {/* Experience + stack */}
        <section>
          <SectionHeading num="05" label="Experience" title="13+ years across mobile and web" />
          <div className="grid gap-10 lg:grid-cols-[1fr_18rem]">
            <ExperienceAccordion />
            <aside className="space-y-6 lg:sticky lg:top-8 self-start">
              <div className="pf-card p-6">
                <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-400 mb-4">Core stack</h3>
                <Chips items={HIGHLIGHT_SKILLS} />
              </div>
              <div className="pf-card p-6">
                <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-400 mb-4">Education</h3>
                <ul className="space-y-4 list-none p-0 m-0">
                  {EDUCATION.map((ed) => (
                    <li key={ed.credential}>
                      <p className="text-base font-medium text-[var(--ndl-text)] leading-snug">{ed.credential}</p>
                      <p className="text-sm text-slate-400 font-light mt-0.5">{ed.school}</p>
                      <p className="text-xs tracking-wide text-slate-500 uppercase mt-1">{ed.period}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </div>

      <footer className="border-t border-[var(--ndl-border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-base font-medium text-[var(--ndl-text)]">{CONTACT.name}</p>
            <p className="text-sm text-slate-500">{CONTACT.title}</p>
          </div>
          <ContactButtons />
        </div>
      </footer>
    </main>
  );
}
