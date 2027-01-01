import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getAllProjects } from '@/lib/projects';
import { FadeInView, StaggerGroup, StaggerItem } from '@/components/HomeMotion';
import OpenSourceContributions from '@/components/OpenSourceContributions';
import ProjectCard from '@/components/ProjectCard';
import ProjectsBackdrop from '@/components/ProjectsBackdrop';

const projects = getAllProjects();
const featuredProjects = projects.slice(0, 3);

export default function ProjectsSection() {
  return (
    <section
      id="work"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden border-t border-[#171717]/10 bg-[#f0ece6] px-6 py-20 text-[#171717] sm:px-10 sm:py-28 lg:px-[6vw]"
    >
      {/* Geometric background shapes */}
      <ProjectsBackdrop />

      {/* Top section marker */}
      <FadeInView y={10} duration={0.5} className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
          04 / SELECTED WORK
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35">
          WORK—{String(projects.length).padStart(2, '0')}
        </span>
      </FadeInView>

      {/* Section header */}
      <div className="relative z-10 mx-auto mt-12 max-w-6xl sm:mt-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <FadeInView y={20} duration={0.65}>
            <h2
              id="projects-heading"
              className="text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#171717]"
            >
              Things I&apos;ve built.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 tracking-[-0.015em] text-[#171717]/65 sm:text-lg">
              A collection of systems, tools and experiments I&apos;ve worked on.
            </p>
          </FadeInView>

          <FadeInView y={14} delay={0.12} duration={0.55}>
            <Link
              href="/projects"
              className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-full border border-[#171717]/15 bg-[#171717] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#f0ece6] transition-all duration-200 hover:border-[#fc8a7d] hover:bg-[#171717]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f0ece6]"
            >
              <span>View All</span>
              <span className="text-[#fc8a7d]">({projects.length})</span>
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </FadeInView>
        </div>

        {/* Project cards grid */}
        <StaggerGroup
          stagger={0.1}
          delayChildren={0.08}
          className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {featuredProjects.map((project) => (
            <StaggerItem key={project.id} y={26} duration={0.65} className="h-full">
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        {/* Open source contributions card */}
        <FadeInView y={22} delay={0.12} duration={0.65} className="mt-14 sm:mt-16">
          <OpenSourceContributions />
        </FadeInView>
      </div>

      {/* Bottom markers */}
      <FadeInView
        y={10}
        duration={0.5}
        className="relative z-10 mt-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35"
      >
        <span>04 / SELECTED WORK</span>
        <span>YJ—004</span>
      </FadeInView>
    </section>
  );
}
