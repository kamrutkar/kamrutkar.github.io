import { education, experience, profile, projects, skills } from "@/data/profile";
import Reveal from "./Reveal";
import Section from "./Section";
import CopyEmail from "./CopyEmail";

export function About() {
  return (
    <Section id="about" index="01" eyebrow="About" title={<>Engineer by training, <span className="text-gradient">designer at heart.</span></>}>
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          {profile.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={120} className="grid grid-cols-3 gap-3 self-start lg:grid-cols-1">
          {profile.stats.map((s) => (
            <div key={s.label} className="card p-5 sm:p-6">
              <p className="text-3xl font-semibold tracking-tight sm:text-4xl">
                <span className="text-gradient">{s.value}</span>
              </p>
              <p className="mt-1 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" index="02" eyebrow="Toolkit" title="The stack I reach for.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 70} className="card p-6 transition hover:-translate-y-1 hover:border-accent/40">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{g.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="rounded-full border border-line bg-fg/[0.03] px-3 py-1 text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" index="03" eyebrow="Experience" title="Where I've shipped.">
      <ol className="relative border-l border-line">
        {experience.map((job, i) => (
          <li key={job.company} className="relative pb-14 pl-8 last:pb-0 sm:pl-12">
            <span
              className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-bg ${
                i === 0 ? "bg-accent shadow-[0_0_0_6px_var(--glow)]" : "bg-muted/60"
              }`}
              aria-hidden
            />
            <Reveal>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-xl font-semibold tracking-tight">
                  {job.role} <span className="text-muted">· {job.company}</span>
                </h3>
                <p className="font-mono text-xs text-muted">{job.period}</p>
              </div>
              <p className="mt-1 text-sm text-muted">{job.context}</p>
              <ul className="mt-4 space-y-2 text-[15px] leading-relaxed text-muted">
                {job.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2">
                {job.stack.map((t) => (
                  <li key={t} className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-xs text-accent">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Work() {
  return (
    <Section id="work" index="04" eyebrow="Selected work" title="Things I've helped build.">
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 100}>
            <article className="card group relative h-full overflow-hidden p-7 transition duration-300 hover:-translate-y-1 hover:border-accent/40">
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-0 blur-3xl transition duration-500 group-hover:opacity-100"
                style={{ background: "radial-gradient(circle, var(--glow), transparent 70%)" }}
                aria-hidden
              />
              <p className="font-mono text-xs text-muted">
                {String(i + 1).padStart(2, "0")} · {p.org}
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noreferrer" className="after:absolute after:inset-0">
                    {p.title} <span className="inline-block transition group-hover:translate-x-1">↗</span>
                  </a>
                ) : (
                  p.title
                )}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{p.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" index="05" eyebrow="Education" title="Foundations.">
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 100} className="card p-7">
            <p className="font-mono text-xs text-muted">{e.period}</p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">{e.degree}</h3>
            <p className="mt-1 text-accent">{e.focus}</p>
            <p className="mt-3 text-muted">{e.school}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <Reveal>
        <div className="card relative isolate overflow-hidden px-8 py-16 text-center sm:px-16 sm:py-24">
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{ background: "radial-gradient(600px circle at 50% 0%, var(--glow), transparent 70%)" }}
            aria-hidden
          />
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">06 — Contact</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Let&apos;s build something <span className="text-gradient">great together.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
            Open to frontend and UI engineering roles. My inbox is always open — I usually reply within a day.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-full bg-fg px-7 py-3.5 text-sm font-medium text-bg transition hover:opacity-85"
            >
              Say hello →
            </a>
            <CopyEmail email={profile.email} />
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-line px-7 py-3.5 text-sm font-medium transition hover:border-accent hover:text-accent"
              >
                Download résumé ↓
              </a>
            )}
          </div>
          <ul className="mt-10 flex justify-center gap-6 text-sm">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-muted underline-offset-4 transition hover:text-fg hover:underline">
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-8 font-mono text-xs text-muted sm:flex-row">
        <p>© 2026 {profile.name}</p>
        <p>Built with Next.js, React &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
