import type { Metadata } from 'next';
import { IBM_Plex_Mono } from 'next/font/google';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ProjectsBackdrop from '@/components/ProjectsBackdrop';
import ProjectsFilterGrid from '@/components/ProjectsFilterGrid';
import { getAllProjects } from '@/lib/projects';

const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-plex-mono',
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'Projects — Yogesh Jamdade',
  description:
    'A complete index of systems, tools, and experiments built by Yogesh Jamdade.',
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <main
      className={`${plexMono.variable} relative min-h-screen overflow-x-clip bg-[#f0ece6] text-[#171717]`}
    >
      {/* Geometric background shapes */}
      <ProjectsBackdrop />

      {/* Studio lighting & soft atmospheric glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        {/* Overhead soft warm spotlight */}
        <div
          className="absolute left-1/2 top-[-18%] h-[520px] w-[960px] -translate-x-1/2 rounded-full opacity-90 blur-3xl"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(255, 252, 248, 0.9) 0%, rgba(252, 138, 125, 0.22) 42%, rgba(252, 138, 125, 0) 75%)',
          }}
        />
        {/* Secondary coral rim light */}
        <div
          className="absolute right-[-8%] top-[28%] h-[420px] w-[420px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(252, 138, 125, 0.24) 0%, rgba(252, 138, 125, 0) 70%)',
          }}
        />
        {/* Bottom-left grounding shadow tint */}
        <div
          className="absolute bottom-[-12%] left-[-6%] h-[460px] w-[460px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(23, 23, 23, 0.08) 0%, rgba(23, 23, 23, 0) 72%)',
          }}
        />
      </div>

      {/* Page content */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-10 sm:px-10 sm:py-14 lg:px-0">
        {/* Back button */}
        <div className="mb-8 sm:mb-10">
          <Link
            href="/#work"
            className="group inline-flex items-center gap-2 rounded-full border border-[#171717]/10 bg-white/55 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#171717]/75 shadow-[0_4px_14px_-8px_rgba(23,23,23,0.22),inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#fc8a7d]/50 hover:bg-white/80 hover:text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f0ece6]"
          >
            <ArrowLeft
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
            />
            <span>Back to Home</span>
          </Link>
        </div>
        {/* Hero header */}
        <div className="mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#171717]/10 bg-white/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/60 shadow-[0_6px_18px_-10px_rgba(23,23,23,0.2),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#fc8a7d] shadow-[0_0_8px_rgba(252,138,125,0.9)]"
            />
            04 / ALL PROJECTS
          </span>

          <h1 className="mt-5 text-[clamp(2.6rem,5.5vw,4.75rem)] font-semibold leading-[0.94] tracking-[-0.048em] text-[#171717] drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]">
            All Projects<span className="text-[#fc8a7d]">.</span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-7 tracking-[-0.015em] text-[#171717]/65 sm:text-lg">
            A complete collection of systems, infrastructure tools, and experiments I&apos;ve built.
          </p>
        </div>

        <ProjectsFilterGrid projects={projects} />

        {/* Bottom markers */}
        <footer className="mt-20 flex items-center justify-between border-t border-[#171717]/10 pt-8 font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/40">
          <span>04 / ALL PROJECTS</span>
          <span>YJ—WORK</span>
        </footer>
      </div>
    </main>
  );
}
