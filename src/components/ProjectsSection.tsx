import { projects } from '../content/projects';
import { ProjectCard } from './ProjectCard';

export function ProjectsSection() {
  return (
    <section id="projects" className="border-t border-border py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent sm:text-sm">
          Featured Projects
        </p>
        <h2 className="mb-10 text-2xl font-extrabold tracking-tight text-text sm:text-4xl">
          Engineering &amp; Architecture
        </h2>

        <div className="grid gap-6 lg:grid-cols-1">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
