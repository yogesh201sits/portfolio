'use client';

import { useMemo, useState } from 'react';
import type { Project } from '@/lib/projects';
import ProjectCard from '@/components/ProjectCard';

interface ProjectsFilterGridProps {
  projects: Project[];
}

const FILTER_GROUPS: { id: string; label: string; categories: string[] }[] = [
  { id: 'ALL', label: 'ALL', categories: [] },
  {
    id: 'INFRASTRUCTURE',
    label: 'INFRASTRUCTURE',
    categories: ['AI INFRASTRUCTURE', 'WORKFLOW INFRASTRUCTURE'],
  },
  {
    id: 'AI & TOOLS',
    label: 'AI & TOOLS',
    categories: ['AI OBSERVABILITY', 'AI CODING AGENT'],
  },
  {
    id: 'APPS',
    label: 'APPS',
    categories: ['PRODUCTIVITY', 'AI AGENTS'],
  },
];

export default function ProjectsFilterGrid({ projects }: ProjectsFilterGridProps) {
  const [selectedGroup, setSelectedGroup] = useState<string>('ALL');

  const filterOptions = useMemo(() => {
    return FILTER_GROUPS.map((group) => {
      const count =
        group.id === 'ALL'
          ? projects.length
          : projects.filter((p) => group.categories.includes(p.category)).length;
      return { ...group, count };
    }).filter((group) => group.id === 'ALL' || group.count > 0);
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedGroup === 'ALL') return projects;
    const active = FILTER_GROUPS.find((g) => g.id === selectedGroup);
    if (!active) return projects;
    return projects.filter((project) => active.categories.includes(project.category));
  }, [projects, selectedGroup]);

  return (
    <div>
      {/* Elevated glass category filter bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/75 bg-[#f7f4ef]/65 p-1.5 shadow-[0_18px_40px_-24px_rgba(23,23,23,0.3),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl"
        >
          {filterOptions.map((group) => {
            const isActive = selectedGroup === group.id;

            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedGroup(group.id)}
                aria-pressed={isActive}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f0ece6] ${
                  isActive
                    ? 'border-[#171717] bg-[#171717] text-[#f0ece6] shadow-[0_10px_24px_-12px_rgba(23,23,23,0.65),0_0_0_1px_rgba(252,138,125,0.28)]'
                    : 'border-transparent bg-transparent text-[#171717]/65 hover:border-[#171717]/10 hover:bg-white/75 hover:text-[#171717] hover:shadow-[0_6px_16px_-10px_rgba(23,23,23,0.22)]'
                }`}
              >
                <span>{group.label}</span>
                <span
                  className={`text-[10px] ${
                    isActive ? 'text-[#fc8a7d]' : 'text-[#171717]/40'
                  }`}
                >
                  {String(group.count).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#171717]/45">
          Showing {String(filteredProjects.length).padStart(2, '0')} of{' '}
          {String(projects.length).padStart(2, '0')}
        </span>
      </div>

      {/* Projects grid with soft warm backlight */}
      <div className="relative mt-10 sm:mt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-8 top-12 h-[60%] rounded-full opacity-60 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(252, 138, 125, 0.22) 0%, rgba(255, 250, 245, 0.45) 45%, rgba(252, 138, 125, 0) 75%)',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-[20px] transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
