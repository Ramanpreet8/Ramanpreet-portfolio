import { useId } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Code2, FlaskConical } from 'lucide-react';
import { usePortfolioActions } from '../context/PortfolioActionsContext';
import type { ProjectItem } from '../types/portfolio';
import { MermaidDiagram } from './MermaidDiagram';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { expandedProjectId, toggleProjectExpanded } = usePortfolioActions();
  const expanded = expandedProjectId === project.id;
  const contentId = useId();

  return (
    <article
      id={`project-${project.id}`}
      className="flex min-w-0 flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm transition hover:border-accent/50"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
          {project.badge}
        </span>
      </div>

      <h3 className="text-xl font-bold tracking-tight text-text">
        {project.titleHref ? (
          <a
            href={project.titleHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-accent"
          >
            <span>{project.title}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        ) : (
          project.title
        )}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

      <p className="mt-3 text-sm leading-relaxed text-text/90">
        <strong className="font-semibold text-text">My Role: </strong>
        {project.role}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-lg border border-border bg-surface-elevated px-2.5 py-1 text-xs font-medium text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {project.liveDemoUrl && (
          <a
            href={project.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-accent-contrast transition hover:bg-accent-hover"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface-elevated px-4 py-2 text-xs font-semibold text-text transition hover:border-accent hover:text-accent"
        >
          <span>GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>

      <div className="mt-6 border-t border-border pt-4">
        <button
          type="button"
          onClick={() => toggleProjectExpanded(project.id)}
          aria-expanded={expanded}
          aria-controls={contentId}
          className="flex w-full items-center justify-between rounded-xl bg-surface-elevated px-4 py-2.5 text-left text-sm font-semibold text-text transition hover:bg-accent-soft hover:text-accent"
        >
          <span>{expanded ? 'Hide Case Study' : 'Read Case Study'}</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              expanded ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              id={contentId}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="mt-5 min-w-0 space-y-5">
                <figure className="overflow-hidden rounded-xl border border-border bg-surface-elevated">
                  <img
                    src={project.media.src}
                    alt={project.media.alt}
                    width={project.media.width}
                    height={project.media.height}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full object-cover"
                  />
                  <figcaption className="border-t border-border px-3 py-2 text-xs text-muted">
                    {project.media.caption}
                  </figcaption>
                </figure>

                <div className="space-y-4 text-sm leading-relaxed">
                  <div>
                    <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-accent">
                      Problem
                    </h4>
                    <p className="text-muted">{project.caseStudy.problem}</p>
                  </div>

                  <div>
                    <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-accent">
                      {project.caseStudy.architectureHeading}
                    </h4>
                    <p className="text-muted">{project.caseStudy.architecture}</p>
                  </div>

                  <div>
                    <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-accent">
                      Hard Bug &amp; Tradeoff
                    </h4>
                    <div className="space-y-2 text-muted">
                      {project.caseStudy.hardBugAndTradeoffParagraphs.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-accent">
                      Result
                    </h4>
                    <p className="text-muted">{project.caseStudy.result}</p>
                  </div>

                  <div>
                    <h4 className="mb-1 text-xs font-bold uppercase tracking-wider text-accent">
                      What I&apos;d Do Differently
                    </h4>
                    <p className="text-muted">{project.caseStudy.whatIdDoDifferently}</p>
                  </div>
                </div>

                {project.technicalEvidence.length > 0 && (
                  <div className="space-y-4 border-t border-border pt-5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-text">
                      <Code2 className="h-4 w-4 text-accent" aria-hidden="true" />
                      <span>Technical Evidence</span>
                    </div>

                    {project.technicalEvidence.map((block) => (
                      <div key={block.title} className="space-y-2">
                        <h5 className="text-xs font-semibold text-text">{block.title}</h5>

                        {block.kind === 'diagram' && <MermaidDiagram chart={block.mermaid} />}

                        {block.kind === 'code' && (
                          <pre className="overflow-x-auto rounded-xl border border-border bg-[var(--code-bg)] p-4 font-mono text-xs leading-relaxed text-text">
                            <code>{block.code}</code>
                          </pre>
                        )}

                        {block.kind === 'test' && (
                          <div className="space-y-2 rounded-xl border border-border bg-[var(--code-bg)] p-4 font-mono text-xs text-text">
                            <div className="flex items-center gap-2 text-accent">
                              <FlaskConical className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <code>{block.command}</code>
                            </div>
                            {block.output && (
                              <pre className="overflow-x-auto whitespace-pre-wrap text-muted">
                                {block.output}
                              </pre>
                            )}
                            {block.note && (
                              <p className="font-sans text-xs leading-relaxed text-muted">
                                {block.note}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}
