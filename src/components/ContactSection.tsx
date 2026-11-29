import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { profile } from '../content/profile';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-3xl border border-border bg-surface p-8 sm:p-12">
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent sm:text-sm">
            {profile.contact.eyebrow}
          </p>
          <h2 className="text-2xl font-extrabold tracking-tight text-text sm:text-4xl">
            {profile.contact.heading}
          </h2>
          <p className="mt-3 max-w-xl text-base text-muted">{profile.contact.description}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-contrast transition hover:bg-accent-hover"
            >
              Email Me
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 py-2.5 text-sm font-semibold text-text transition hover:border-accent hover:text-accent"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-surface-elevated px-5 py-2.5 text-sm font-semibold text-text transition hover:border-accent hover:text-accent"
            >
              LinkedIn
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-surface-elevated px-5 py-2.5 text-sm font-semibold text-text transition hover:border-accent hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-border bg-surface-elevated px-5 py-2.5 text-sm font-semibold text-text transition hover:border-accent hover:text-accent"
            >
              Download Resume
            </a>
          </div>

          <p className="mt-5 font-mono text-sm text-muted">{profile.email}</p>

          <div role="status" aria-live="polite" className="sr-only">
            {copied ? 'Email address copied to clipboard.' : ''}
          </div>
        </div>
      </div>
    </section>
  );
}
