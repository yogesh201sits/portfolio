import { getAllProjects } from '@/lib/projects';
import ProjectCard from '@/components/ProjectCard';

const projects = getAllProjects();

export default function ProjectsSection() {
  return (
    <section
      id="work"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden border-t border-[#171717]/10 bg-[#f0ece6] px-6 py-20 text-[#171717] sm:px-10 sm:py-28 lg:px-[6vw]"
    >
      {/* Geometric background shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Top-right coral orb */}
        <div className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[#fc8a7d]/25 blur-2xl" />

        {/* Mid-left warm capsule */}
        <div className="absolute -left-20 top-1/3 h-64 w-[420px] -rotate-12 rounded-full bg-[#fc8a7d]/20 blur-xl" />

        {/* Bottom-right subtle ink circle */}
        <div className="absolute -bottom-28 right-1/4 h-[380px] w-[380px] rounded-full bg-[#171717]/[0.05] blur-2xl" />

        {/* Crisp architectural vector shapes */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Large concentric rings */}
          <circle cx="1180" cy="220" r="190" stroke="#171717" strokeOpacity="0.08" strokeWidth="1.5" />
          <circle cx="1180" cy="220" r="130" stroke="#fc8a7d" strokeOpacity="0.35" strokeWidth="1.5" />

          {/* Tilted rounded rectangle behind cards */}
          <rect
            x="220"
            y="430"
            width="280"
            height="280"
            rx="48"
            transform="rotate(-14 220 430)"
            fill="#fc8a7d"
            fillOpacity="0.12"
          />
          <rect
            x="250"
            y="460"
            width="220"
            height="220"
            rx="36"
            transform="rotate(8 250 460)"
            stroke="#171717"
            strokeOpacity="0.09"
            strokeWidth="1.5"
          />

          {/* Right-side floating diamond & pill */}
          <rect
            x="1040"
            y="560"
            width="160"
            height="160"
            rx="28"
            transform="rotate(24 1040 560)"
            fill="#171717"
            fillOpacity="0.045"
          />
          <rect
            x="640"
            y="300"
            width="240"
            height="72"
            rx="36"
            transform="rotate(-18 640 300)"
            fill="#fc8a7d"
            fillOpacity="0.18"
          />

          {/* Minimal geometric accents */}
          <circle cx="520" cy="210" r="18" fill="#fc8a7d" fillOpacity="0.35" />
          <circle cx="880" cy="690" r="28" stroke="#fc8a7d" strokeOpacity="0.45" strokeWidth="2" />
          <path
            d="M140 240 L164 240 M152 228 L152 252"
            stroke="#171717"
            strokeOpacity="0.2"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M1260 660 L1284 660 M1272 648 L1272 672"
            stroke="#fc8a7d"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Top section marker */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
          04 / SELECTED WORK
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35">
          WORK—{String(projects.length).padStart(2, '0')}
        </span>
      </div>

      {/* Section header */}
      <div className="relative z-10 mx-auto mt-12 max-w-6xl sm:mt-16">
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
      <div className="relative z-10 mt-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35">
        <span>04 / SELECTED WORK</span>
        <span>YJ—004</span>
      </div>
    </section>
  );
}
