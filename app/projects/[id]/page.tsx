import { Suspense } from 'react';
import type { Metadata } from 'next';
import { IBM_Plex_Mono } from 'next/font/google';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, Cpu, Wrench, Target } from 'lucide-react';
import ArchitectureComponents from '@/components/ArchitectureComponents';
import MermaidDiagram from '@/components/MermaidDiagram';
import ProjectLogo from '@/components/ProjectLogo';
import {
  getAdjacentProjects,
  getAllProjects,
  getProjectById,
} from '@/lib/projects';

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-plex-mono',
  weight: ['400', '500'],
});

export function generateStaticParams() {
  return getAllProjects().map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<'/projects/[id]'>): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    return {
      title: 'Project Not Found — Yogesh Jamdade',
    };
  }

  return {
    title: `${project.name} — Yogesh Jamdade`,
    description: project.description,
  };
}

export default function ProjectPage({
  params,
}: PageProps<'/projects/[id]'>) {
  return (
    <main
      className={`${plexMono.variable} min-h-screen bg-[#f0ece6] text-[#171717]`}
    >
      <header className="border-b border-[#171717]/10 px-6 py-5 sm:px-10 lg:px-[6vw]">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 rounded-sm font-mono text-[11px] uppercase tracking-[0.16em] text-[#171717]/70 transition-colors hover:text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d] focus-visible:ring-offset-2"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
            />
            <span>Back to Work</span>
          </Link>

          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/40">
            YJ—WORK
          </span>
        </div>
      </header>

      <Suspense fallback={<ProjectDetailsSkeleton />}>
        <ProjectDetails params={params} />
      </Suspense>
    </main>
  );
}

async function ProjectDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.id);

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 sm:px-10 sm:py-20 lg:px-0">
      <section aria-labelledby="project-title" className="pb-14">
        <div className="flex flex-wrap items-center gap-4">
          <ProjectLogo
            projectId={project.id}
            size={70}
            className="shrink-0 rounded-2xl shadow-sm ring-1 ring-[#171717]/10"
          />
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#171717]/55">
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#fc8a7d]"
                />
                {project.number}
              </span>
              <span aria-hidden="true">/</span>
              <span>{project.category}</span>
            </div>
            <h1
              id="project-title"
              className="text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#171717]"
            >
              {project.name}
            </h1>
          </div>
        </div>

        <p className="mt-6 max-w-2xl text-lg leading-8 tracking-[-0.015em] text-[#171717]/75 sm:text-xl">
          {project.description}
        </p>

        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#f0ece6] transition-colors hover:bg-[#171717]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d] focus-visible:ring-offset-2"
              >
                <span>View on GitHub</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-[#fc8a7d] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-white/50 px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#171717] transition-colors hover:border-[#171717]/40 hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d] focus-visible:ring-offset-2"
              >
                <span>Live Demo</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-[#171717]/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            )}
          </div>
        )}
      </section>

      <section
        aria-labelledby="tech-stack-heading"
        className="border-t border-[#171717]/10 py-12"
      >
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
          <Cpu aria-hidden="true" className="h-3.5 w-3.5 text-[#fc8a7d]" />
          <h2 id="tech-stack-heading">Tech Stack</h2>
        </div>

        <ul
          aria-label={`${project.name} tech stack`}
          className="mt-5 flex flex-wrap gap-2.5"
        >
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-lg border border-[#171717]/12 bg-white/60 px-3.5 py-2 font-mono text-xs font-medium tracking-[0.04em] text-[#171717]"
            >
              {tech}
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="problem-heading"
        className="border-t border-[#171717]/10 py-12"
      >
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
          <Target aria-hidden="true" className="h-3.5 w-3.5 text-[#fc8a7d]" />
          <h2 id="problem-heading">Problem It Solves</h2>
        </div>

        <p className="mt-5 max-w-3xl text-base leading-7 tracking-[-0.01em] text-[#171717]/80 sm:text-[17px]">
          {project.problem}
        </p>
      </section>

      <section
        aria-labelledby="project-info-heading"
        className="border-t border-[#171717]/10 py-12"
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
          <h2 id="project-info-heading">Project Info</h2>
        </div>

        <div className="mt-5 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
          <p className="text-base leading-7 tracking-[-0.01em] text-[#171717]/80 sm:text-[17px]">
            {project.overview}
          </p>

          <div className="rounded-2xl border border-[#171717]/10 bg-white/55 p-6">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/50">
              Key Capabilities
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-6 text-[#171717]/80"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#fc8a7d]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {project.architecture && (
        <section
          aria-labelledby="architecture-heading"
          className="border-t border-[#171717]/10 py-12"
        >
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
            <Layers aria-hidden="true" className="h-3.5 w-3.5 text-[#fc8a7d]" />
            <h2 id="architecture-heading">Architecture</h2>
          </div>

          <p className="mt-5 max-w-3xl text-base leading-7 tracking-[-0.01em] text-[#171717]/80">
            {project.architecture.summary}
          </p>

          {project.architecture.diagram && (
            <MermaidDiagram
              chart={project.architecture.diagram}
              title={`${project.name} Architecture`}
            />
          )}

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
            {project.architecture.layers.map((layer, index) => (
              <div
                key={layer.name}
                className="flex flex-col justify-between rounded-2xl border border-[#171717]/12 bg-[#171717] p-6 text-[#f0ece6]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f0ece6]/50">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span className="text-[#fc8a7d]">{layer.role}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-white">
                    {layer.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#f0ece6]/75">
                    {layer.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {project.architecture.components &&
            project.architecture.components.length > 0 && (
              <ArchitectureComponents
                components={project.architecture.components}
              />
            )}
        </section>
      )}

      <section
        aria-labelledby="decisions-heading"
        className="border-t border-[#171717]/10 py-12"
      >
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
          <Wrench aria-hidden="true" className="h-3.5 w-3.5 text-[#fc8a7d]" />
          <h2 id="decisions-heading">Engineering Decisions</h2>
        </div>

        <div className="mt-6 flex flex-col gap-4">
          {project.engineeringDecisions.map((entry, index) => (
            <article
              key={entry.title}
              className="rounded-2xl border border-[#171717]/10 bg-white/60 p-6 sm:p-7"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#fc8a7d]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#171717]">
                  {entry.title}
                </h3>
              </div>

              <div className="mt-4 grid gap-4 border-t border-[#171717]/8 pt-4 sm:grid-cols-2 sm:gap-6">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#171717]/45">
                    Decision
                  </span>
                  <p className="mt-1.5 text-sm leading-6 text-[#171717]/85">
                    {entry.decision}
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#171717]/45">
                    Rationale
                  </span>
                  <p className="mt-1.5 text-sm leading-6 text-[#171717]/75">
                    {entry.rationale}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <nav
        aria-label="Project navigation"
        className="mt-6 grid grid-cols-1 gap-4 border-t border-[#171717]/10 pt-10 sm:grid-cols-2"
      >
        {previous ? (
          <Link
            href={`/projects/${previous.id}`}
            className="group flex items-center justify-between rounded-2xl border border-[#171717]/10 bg-white/50 p-5 transition-colors hover:border-[#171717]/25 hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d]"
          >
            <div className="flex items-center gap-3">
              <ArrowLeft
                aria-hidden="true"
                className="h-4 w-4 text-[#171717]/50 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-[#171717]"
              />
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#171717]/45">
                  Previous
                </span>
                <span className="mt-0.5 block text-base font-semibold tracking-[-0.02em] text-[#171717]">
                  {previous.name}
                </span>
              </div>
            </div>
            <ProjectLogo projectId={previous.id} size={32} />
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={`/projects/${next.id}`}
            className="group flex items-center justify-between rounded-2xl border border-[#171717]/10 bg-white/50 p-5 transition-colors hover:border-[#171717]/25 hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d]"
          >
            <ProjectLogo projectId={next.id} size={32} />
            <div className="flex items-center gap-3 text-right">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#171717]/45">
                  Next
                </span>
                <span className="mt-0.5 block text-base font-semibold tracking-[-0.02em] text-[#171717]">
                  {next.name}
                </span>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 text-[#171717]/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#171717]"
              />
            </div>
          </Link>
        ) : (
          <div />
        )}
      </nav>

      <div className="mt-16 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35">
        <span>
          {project.number} / {project.name.toUpperCase()}
        </span>
        <span>YJ—WORK</span>
      </div>
    </div>
  );
}

function ProjectDetailsSkeleton() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading project details"
      className="mx-auto max-w-5xl animate-pulse px-6 py-14 sm:px-10 sm:py-20 lg:px-0"
    >
      <div className="pb-14">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-2xl bg-[#171717]/10" />
          <div className="flex flex-col gap-2">
            <div className="h-3 w-36 rounded bg-[#171717]/10" />
            <div className="h-12 w-56 rounded-lg bg-[#171717]/10" />
          </div>
        </div>
        <div className="mt-6 h-6 w-full max-w-xl rounded bg-[#171717]/10" />
        <div className="mt-8 h-10 w-40 rounded-full bg-[#171717]/10" />
      </div>

      <div className="border-t border-[#171717]/10 py-12">
        <div className="h-3 w-24 rounded bg-[#171717]/10" />
        <div className="mt-5 flex gap-2.5">
          <div className="h-9 w-24 rounded-lg bg-[#171717]/10" />
          <div className="h-9 w-20 rounded-lg bg-[#171717]/10" />
          <div className="h-9 w-28 rounded-lg bg-[#171717]/10" />
        </div>
      </div>

      <div className="border-t border-[#171717]/10 py-12">
        <div className="h-3 w-28 rounded bg-[#171717]/10" />
        <div className="mt-5 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <div className="space-y-3">
            <div className="h-4 w-full rounded bg-[#171717]/10" />
            <div className="h-4 w-11/12 rounded bg-[#171717]/10" />
            <div className="h-4 w-4/5 rounded bg-[#171717]/10" />
          </div>
          <div className="h-40 rounded-2xl bg-[#171717]/10" />
        </div>
      </div>
    </div>
  );
}
