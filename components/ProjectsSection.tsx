import projectsData from '@/data/projects.json';
import ProjectCard, { type Project } from '@/components/ProjectCard';

const projects: Project[] = projectsData;

export default function ProjectsSection() {
  return (
    <section
      id="work"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden border-t border-[#171717]/10 bg-[#f0ece6] px-6 py-20 text-[#171717] sm:px-10 sm:py-28 lg:px-[6vw]"
    >
      {/* Top section marker */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
          03 / SELECTED WORK
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35">
          WORK—{String(projects.length).padStart(2, '0')}
        </span>
      </div>

      {/* Section header */}
      <div className="mx-auto mt-12 max-w-6xl sm:mt-16">
        <h2
          id="projects-heading"
          className="text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#171717]"
        >
          Things I&apos;ve built.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-7 tracking-[-0.015em] text-[#171717]/65 sm:text-lg">
          A collection of systems, tools and experiments I&apos;ve worked on.
        </p>

        {/* Project cards grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      {/* Bottom markers */}
      <div className="mt-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35">
        <span>03 / SELECTED WORK</span>
        <span>YJ—003</span>
      </div>
    </section>
  );
}
