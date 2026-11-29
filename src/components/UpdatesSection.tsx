import { notes } from '../content/notes';

export function UpdatesSection() {
  return (
    <section id="updates" className="border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent sm:text-sm">
          Reflections &amp; Milestones
        </p>
        <h2 className="mb-10 text-2xl font-extrabold tracking-tight text-text sm:text-4xl">
          Field notes &amp; recent events
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {notes.map((note) => (
            <article
              key={note.id}
              className="flex flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm transition hover:border-accent/50"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-muted">{note.date}</span>
                <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                  {note.badge}
                </span>
              </div>

              <h3 className="text-lg font-bold tracking-tight text-text">{note.title}</h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">{note.description}</p>

              <div className="mt-4 rounded-xl border border-border bg-surface-elevated p-3.5 text-xs leading-relaxed text-muted">
                <strong className="font-semibold text-text">Key Reflection: </strong>
                {note.keyReflection}
              </div>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {note.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-border bg-surface-elevated px-2.5 py-1 text-xs font-medium text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
