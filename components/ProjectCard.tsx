import { ArrowUpRight } from 'lucide-react';
import ReflectiveCard from '@/components/ReflectiveCard';

export interface Project {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl: string | null;
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="h-full w-full">
      <ReflectiveCard
        theme="dark"
        tint="#fc8a7d"
        metalness={0.65}
        roughness={0.4}
        shine={0.8}
        glare={0.3}
        enableTilt={true}
        tiltStrength={8}
        intro={true}
        webcam={false}
        width="100%"
        height="auto"
        radius={20}
        className="min-h-[340px] w-full sm:h-[360px]"
      >
        <div className="flex h-full flex-col justify-between text-white">
          {/* Top metadata */}
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-white/75">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#fc8a7d]"
              />
              {project.number}
            </span>
            <span className="truncate font-mono text-[10px] uppercase tracking-[0.18em] text-white/70">
              {project.category}
            </span>
          </div>

          {/* Title & description */}
          <div className="my-auto py-4">
            <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white">
              {project.name}
            </h3>
            <p className="mt-2.5 text-[14px] leading-6 text-white/80">
              {project.description}
            </p>
          </div>

          {/* Tech stack & GitHub action */}
          <div className="flex flex-col gap-4 border-t border-white/15 pt-4">
            <ul
              aria-label={`${project.name} technologies`}
              className="flex flex-wrap gap-1.5"
            >
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-white/15 bg-white/10 px-2 py-0.5 font-mono text-[10px] tracking-[0.04em] text-white/90"
                >
                  {tech}
                </li>
              ))}
            </ul>

            {project.githubUrl ? (
              <div className="flex items-center justify-between">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.name} source on GitHub (opens in a new tab)`}
                  className="group/link relative z-10 inline-flex items-center gap-1.5 rounded-sm font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/90 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d] focus-visible:ring-offset-2 motion-reduce:transition-none"
                >
                  <span className="border-b border-white/30 pb-0.5 transition-colors duration-200 group-hover/link:border-[#fc8a7d] motion-reduce:transition-none">
                    GitHub
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-white/70 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-[#fc8a7d] motion-reduce:transition-none motion-reduce:group-hover/link:translate-x-0 motion-reduce:group-hover/link:translate-y-0"
                  />
                </a>
              </div>
            ) : (
              <div className="h-[22px]" aria-hidden="true" />
            )}
          </div>
        </div>
      </ReflectiveCard>
    </article>
  );
}
