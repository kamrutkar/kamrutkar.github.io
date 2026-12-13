"use client";

import { useRef } from "react";
import { profile } from "@/data/profile";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={onMove}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-16"
    >
      {/* Background layers */}
      <div className="grid-bg absolute inset-0 -z-10" aria-hidden />
      <div
        className="blob absolute -top-32 left-[10%] -z-10 h-[28rem] w-[28rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--accent-1), transparent 65%)", opacity: 0.35 }}
        aria-hidden
      />
      <div
        className="blob absolute bottom-0 right-[5%] -z-10 h-[24rem] w-[24rem] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--accent-2), transparent 65%)", opacity: 0.25, animationDelay: "-7s" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(500px circle at var(--mx, 50%) var(--my, 40%), var(--glow), transparent 60%)" }}
        aria-hidden
      />

      <div className="mx-auto w-full max-w-6xl px-6">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-elev/60 px-3.5 py-1.5 font-mono text-xs text-muted backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {profile.subRole} · {profile.location}
        </p>

        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
          Hi, I&apos;m {profile.firstName}.
          <br />
          <span className="text-gradient">I craft interfaces</span> that feel effortless.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{profile.tagline}</p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition hover:opacity-85"
          >
            View my work
            <span className="transition group-hover:translate-x-0.5">→</span>
          </a>
          <a
            href="#contact"
            className="rounded-full border border-line px-6 py-3 text-sm font-medium transition hover:border-accent hover:text-accent"
          >
            Get in touch
          </a>
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-muted transition hover:text-accent"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                <path d="M14 3v6h6M12 18v-6M9 15l3 3 3-3" />
              </svg>
              Résumé
            </a>
          )}
        </div>

        <ul className="mt-16 flex flex-wrap gap-x-8 gap-y-2 font-mono text-xs text-muted">
          {["React", "Next.js", "TypeScript", "Redux", "AG Grid", "Playwright"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-accent" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-muted transition hover:text-fg sm:block"
      >
        <svg className="h-5 w-5 animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </section>
  );
}
