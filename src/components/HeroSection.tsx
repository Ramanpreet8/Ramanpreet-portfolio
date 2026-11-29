import { ArrowUpRight } from 'lucide-react';
import { profile } from '../content/profile';

export function HeroSection() {
  return (
    <section id="home" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-text sm:text-sm">
          <span
            className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]"
            aria-hidden="true"
          />
          <span>{profile.statusPill}</span>
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight text-text sm:text-6xl lg:text-7xl">
          {profile.name}
        </h1>

        <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-accent sm:text-sm">
          {profile.eyebrow}
        </p>

        <p className="mt-3 max-w-4xl text-2xl font-bold tracking-tight text-text/95 sm:text-3xl lg:text-4xl">
          {profile.headlinePrefix}
          <em className="not-italic text-accent">{profile.headlineEmphasis}</em>
        </p>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {profile.lead}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-contrast transition hover:bg-accent-hover"
          >
            View Projects
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-text transition hover:border-accent hover:text-accent"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-text transition hover:border-accent hover:text-accent"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium text-muted">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition hover:text-accent"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition hover:text-accent"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a href={`mailto:${profile.email}`} className="transition hover:text-accent">
            {profile.email}
          </a>
        </div>

        <div className="mt-14">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted">
            What I Bring
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profile.whatIBring.map((item) => (
              <div
                key={item.badge}
                className="rounded-2xl border border-border bg-surface p-5 transition hover:border-accent/50"
              >
                <span className="mb-2.5 inline-block rounded-lg bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">
                  {item.badge}
                </span>
                <p className="text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
