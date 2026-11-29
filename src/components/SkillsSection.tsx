import { useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { certifications } from '../content/certifications';
import { skillCategories } from '../content/skills';
import type { CertificationItem } from '../types/portfolio';
import { CertModal } from './CertModal';

export function SkillsSection() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);

  return (
    <section id="skills" className="border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent sm:text-sm">
          Technical Skills
        </p>
        <h2 className="mb-10 text-2xl font-extrabold tracking-tight text-text sm:text-4xl">
          Tools of the trade
        </h2>

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
            >
              <h3 className="mb-4 text-lg font-bold text-text">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-text"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
            <h3 className="mb-1 text-lg font-bold text-text">Certifications &amp; Training</h3>
            <p className="mb-4 text-xs text-muted">
              Click any certificate to view verified PDF credential:
            </p>
            <div className="flex flex-col gap-2.5">
              {certifications.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-border bg-surface-elevated px-3.5 py-2.5 text-left text-xs font-medium text-text transition hover:border-accent hover:text-accent"
                >
                  <span className="flex items-center gap-2.5">
                    <FileText className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{cert.name}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                    <span>PDF Proof</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CertModal certification={selectedCert} onClose={() => setSelectedCert(null)} />
    </section>
  );
}
