import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import {
  Award,
  ChevronDown,
  Clock3,
  Database,
  Download,
  FileText,
  GraduationCap,
  Languages,
  Mail,
  Menu,
  TrendingUp,
  Users,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { content } from './content'

const { assets, nav, hero, results, help, achievements, experience, skills, education, languages, contact, footer } =
  content

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden="true">
      <path d="M20.45 2H3.55C2.69 2 2 2.69 2 3.55v16.9c0 .86.69 1.55 1.55 1.55h16.9c.86 0 1.55-.69 1.55-1.55V3.55c0-.86-.69-1.55-1.55-1.55ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.98a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.77h-2.94V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.53V9.2h2.82v1.3h.04c.39-.75 1.35-1.54 2.78-1.54 2.97 0 3.52 1.95 3.52 4.49v5.3Z" />
    </svg>
  )
}

function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries, activeObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            activeObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="section">
      <div className="container-page">
        <h2 id={`${id}-heading`} className="section-heading" data-reveal>
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}

function InfoCard({ icon: Icon, title, body }: { icon: LucideIcon; title: string; body: string }) {
  return (
    <article className="card lift p-6" data-reveal>
      <span
        className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-soft text-primary"
        aria-hidden="true"
      >
        <Icon size={21} strokeWidth={1.8} />
      </span>
      <h3 className="mt-5 font-heading text-lg font-bold text-foreground">{title}</h3>
      <p className="body-text mt-2 text-muted-foreground">{body}</p>
    </article>
  )
}

function RoleList({ roles }: { roles: ReadonlyArray<{ role: string; company: string; dates: string }> }) {
  return (
    <ul className="mt-5 divide-y divide-border">
      {roles.map((item) => (
        <li
          key={`${item.role}-${item.company}-${item.dates}`}
          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3"
        >
          <span className="font-medium text-foreground">
            {item.role}
            <span className="text-muted-foreground"> · {item.company}</span>
          </span>
          <span className="text-sm text-muted-foreground">{item.dates}</span>
        </li>
      ))}
    </ul>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <nav aria-label="Main navigation" className="container-page flex h-[72px] items-center justify-between gap-4">
        <a href="#top" className="font-heading text-base font-bold tracking-tight text-foreground">
          {nav.name}
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <a
            className="btn btn-primary btn-sm"
            href={assets.resume}
            download={assets.resumeFilename}
            aria-label={`${nav.downloadLabel} — ${nav.name}`}
          >
            <Download size={16} aria-hidden="true" />
            {nav.downloadLabel}
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            className="btn btn-icon"
            href={assets.resume}
            download={assets.resumeFilename}
            aria-label={`${nav.downloadLabel} — ${nav.name}`}
          >
            <Download size={18} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="btn btn-icon"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-border bg-card md:hidden">
        <div className="container-page flex flex-col gap-1 py-4">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-[15px] font-medium text-foreground hover:bg-accent-soft hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <a
            className="btn btn-primary mt-3 justify-center"
            href={assets.resume}
            download={assets.resumeFilename}
            onClick={() => setOpen(false)}
          >
            <Download size={17} aria-hidden="true" />
            {nav.downloadLabel}
          </a>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" aria-labelledby="hero-name" className="scroll-mt-24 pt-16 md:pt-24">
      <div className="container-page">
        <div className="flex flex-col-reverse gap-12 md:grid md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-16">
          <div data-reveal>
            <span className="badge">
              <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
              {hero.badge}
            </span>
            <h1
              id="hero-name"
              className="mt-6 font-heading font-bold leading-[1.05] tracking-tight text-foreground"
              style={{ fontSize: 'clamp(40px, 6vw, 72px)' }}
            >
              {hero.name}
            </h1>
            <p className="mt-4 text-lg font-semibold text-primary">{hero.role}</p>
            <p className="body-text mt-5 max-w-xl text-muted-foreground">{hero.statement}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn btn-primary" href={assets.resume} download={assets.resumeFilename}>
                <Download size={18} aria-hidden="true" />
                {nav.downloadLabel}
              </a>
              <a className="btn btn-secondary" href={`mailto:${contact.email}`}>
                <Mail size={18} aria-hidden="true" />
                {hero.emailButton}
              </a>
            </div>
          </div>

          <div data-reveal className="relative mx-auto w-[220px] md:w-full md:max-w-[360px]">
            <div
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-xl bg-accent-soft"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border bg-card">
              <img
                src={assets.photo}
                alt={hero.photoAlt}
                width={781}
                height={1189}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Results() {
  return (
    <section id="results" aria-labelledby="results-heading" className="section pb-0 pt-12 md:pt-16">
      <div className="container-page" data-reveal>
        <h2 id="results-heading" className="sr-only">
          {nav.links[0].label}
        </h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {results.map((item) => (
            <div key={item.value} className="card lift p-5 md:p-6">
              <p className="font-heading text-3xl font-bold tracking-tight text-primary md:text-4xl">{item.value}</p>
              <p className="mt-2 text-sm leading-snug text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhatIDo() {
  const icons = [FileText, Users, Database]
  return (
    <Section id="help" title={help.heading}>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {help.items.map((item, index) => {
          const Icon = icons[index]
          return <InfoCard key={item.title} icon={Icon} title={item.title} body={item.body} />
        })}
      </div>
    </Section>
  )
}

function Achievements() {
  const icons = [TrendingUp, Award, Clock3]
  return (
    <Section id="achievements" title={achievements.heading}>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {achievements.items.map((item, index) => {
          const Icon = icons[index]
          return <InfoCard key={item.title} icon={Icon} title={item.title} body={item.body} />
        })}
      </div>
    </Section>
  )
}

function Experience() {
  const [showEarlier, setShowEarlier] = useState(false)
  const panelId = 'earlier-roles-panel'

  return (
    <Section id="experience" title={experience.heading}>
      <div className="mt-10 space-y-10">
        <div className="relative pl-8 md:pl-10" data-reveal>
          <span className="timeline-line" aria-hidden="true" />
          <span className="timeline-dot" aria-hidden="true" />
          <article className="card lift p-6 md:p-8">
            <h3 className="font-heading text-xl font-bold text-foreground">{experience.primary.company}</h3>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-1">
              {experience.primary.roles.map((role) => (
                <p key={role.title} className="text-[15px] text-foreground">
                  <span className="font-semibold">{role.title}</span>
                  <span className="text-muted-foreground"> — {role.dates}</span>
                </p>
              ))}
            </div>
            <ul className="mt-6 space-y-3">
              {experience.primary.highlights.map((line) => (
                <li key={line} className="body-text flex gap-3 text-muted-foreground">
                  <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="relative pl-8 md:pl-10" data-reveal>
          <span className="timeline-dot" aria-hidden="true" />
          <div className="card lift p-6 md:p-8">
            <h3 className="font-heading text-xl font-bold text-foreground">{experience.earlierHeading}</h3>
            <RoleList roles={experience.earlierRoles} />

            <button
              type="button"
              className="btn btn-secondary mt-6"
              aria-expanded={showEarlier}
              aria-controls={panelId}
              onClick={() => setShowEarlier((value) => !value)}
            >
              {experience.toggleLabel}
              <ChevronDown
                size={17}
                aria-hidden="true"
                className={`transition-transform duration-200 ${showEarlier ? 'rotate-180' : ''}`}
              />
            </button>

            <div id={panelId} hidden={!showEarlier}>
              <RoleList roles={experience.hiddenRoles} />
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" title={skills.heading}>
      <div className="mt-10 grid gap-5 md:grid-cols-2" data-reveal>
        {skills.groups.map((group) => (
          <div key={group.title} className="card lift p-6">
            <h3 className="font-heading text-lg font-bold text-foreground">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function EducationAndLanguages() {
  return (
    <section id="education" aria-label={`${education.heading} and ${languages.heading}`} className="section pt-0">
      <div className="container-page grid gap-5 md:grid-cols-2" data-reveal>
        <div className="card lift p-6 md:p-8">
          <span
            className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-soft text-primary"
            aria-hidden="true"
          >
            <GraduationCap size={21} strokeWidth={1.8} />
          </span>
          <h2 id="education-heading" className="mt-5 font-heading text-xl font-bold text-foreground">
            {education.heading}
          </h2>
          <ul className="mt-4 space-y-4">
            {education.items.map((item) => (
              <li key={item.title} className="body-text text-muted-foreground">
                <span className="font-semibold text-foreground">{item.title}</span>
                <span> · {item.detail}</span>
                {item.dates ? <span> · {item.dates}</span> : null}
              </li>
            ))}
          </ul>
        </div>

        <div className="card lift p-6 md:p-8">
          <span
            className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-soft text-primary"
            aria-hidden="true"
          >
            <Languages size={21} strokeWidth={1.8} />
          </span>
          <h2 id="languages-heading" className="mt-5 font-heading text-xl font-bold text-foreground">
            {languages.heading}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {languages.items.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section pt-0">
      <div className="container-page" data-reveal>
        <div className="contact-band on-teal">
          <h2 id="contact-heading" className="section-heading">
            {contact.heading}
          </h2>
          <p className="body-text mt-4 max-w-2xl text-white/90">{contact.text}</p>
          <p className="mt-6 text-[15px] text-white/85">
            <a href={`mailto:${contact.email}`} className="font-medium underline underline-offset-4">
              {contact.email}
            </a>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn btn-light" href={`mailto:${contact.email}`}>
              <Mail size={18} aria-hidden="true" />
              {contact.emailLabel}
            </a>
            <a
              className="btn btn-outline-light"
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInMark />
              {contact.linkedinLabel}
            </a>
            <a className="btn btn-outline-light" href={assets.resume} download={assets.resumeFilename}>
              <Download size={18} aria-hidden="true" />
              {nav.downloadLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="container-page text-sm text-muted-foreground">{footer}</div>
    </footer>
  )
}

export default function App() {
  useReveal()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Results />
        <WhatIDo />
        <Achievements />
        <Experience />
        <Skills />
        <EducationAndLanguages />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
