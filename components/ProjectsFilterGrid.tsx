'use client';

import { useMemo, useState } from 'react';
import type { Project } from '@/lib/projects';
import ProjectCard from '@/components/ProjectCard';

interface ProjectsFilterGridProps {
  projects: Project[];
}

export default function ProjectsFilterGrid({ projects }: ProjectsFilterGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['ALL', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'ALL') return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <div>
      {/* Elevated glass category filter bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/75 bg-[#f7f4ef]/65 p-1.5 shadow-[0_18px_40px_-24px_rgba(23,23,23,0.3),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === 'ALL'
                ? projects.length
                : projects.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f0ece6] ${
                  isActive
                    ? 'border-[#171717] bg-[#171717] text-[#f0ece6] shadow-[0_10px_24px_-12px_rgba(23,23,23,0.65),0_0_0_1px_rgba(252,138,125,0.28)]'
                    : 'border-transparent bg-transparent text-[#171717]/65 hover:border-[#171717]/10 hover:bg-white/75 hover:text-[#171717] hover:shadow-[0_6px_16px_-10px_rgba(23,23,23,0.22)]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] ${
                    isActive ? 'text-[#fc8a7d]' : 'text-[#171717]/40'
                  }`}
                >
                  {String(count).padStart(2, '0')}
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
