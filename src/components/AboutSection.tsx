import { profile } from '../content/profile';

export function AboutSection() {
  const { about } = profile;

  return (
    <section id="about" className="border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent sm:text-sm">
          {about.eyebrow}
        </p>
        <h2 className="mb-10 text-2xl font-extrabold tracking-tight text-text sm:text-4xl">
          {about.heading}
        </h2>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-7">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-base leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}

            <div className="pt-2">
              <h3 className="mb-2 text-lg font-bold text-text">{about.whyThisMajorHeading}</h3>
              <p className="text-base leading-relaxed text-muted">{about.whyThisMajorText}</p>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
              <div className="relative mb-5 overflow-hidden rounded-xl border border-border bg-surface-elevated">
                <img
                  src={about.photo.src}
                  alt={about.photo.alt}
                  width={768}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (!target.dataset.fallbackApplied) {
                      target.dataset.fallbackApplied = 'true';
                      target.src = about.photo.fallbackSrc;
                    }
                  }}
                  className="aspect-[4/4.3] w-full object-cover object-top"
                />
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-border bg-bg/85 px-3 py-1 text-xs font-medium text-text backdrop-blur">
                  <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                  <span>{about.photo.location}</span>
                </div>
              </div>

              <div className="mb-5 flex items-center gap-4 rounded-xl border border-border bg-surface-elevated p-4">
                <div className="text-3xl font-extrabold tracking-tight text-accent">
                  {about.gpa.value}
                </div>
                <div>
                  <strong className="block text-sm font-semibold text-text">
                    {about.gpa.label}
                  </strong>
                  <span className="text-xs text-muted">{about.gpa.sub}</span>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="rounded-xl border border-border bg-surface-elevated p-4">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    {about.degree.label}
                  </span>
                  <span className="mt-1 block font-semibold text-text">{about.degree.value}</span>
                  <span className="mt-0.5 block text-xs text-muted">{about.degree.sub}</span>
                </div>

                <div className="rounded-xl border border-border bg-surface-elevated p-4">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted">
                    {about.fellowships.label}
                  </span>
                  <span className="mt-1 block font-semibold text-text">
                    {about.fellowships.value}
                  </span>
                  <span className="mt-0.5 block text-xs text-muted">{about.fellowships.sub}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
