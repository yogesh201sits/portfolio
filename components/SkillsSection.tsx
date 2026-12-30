import { FadeInView, StaggerGroup, StaggerItem } from './HomeMotion';
import LeetCodeCard from './LeetCodeCard';
import SkillCapsule3D, { type SkillSceneVariant } from './SkillCapsule3D';
import TechLogo from './TechLogo';

interface SkillGroup {
  index: string;
  category: string;
  left: string[];
  right: string[];
  variant: SkillSceneVariant;
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    category: 'LANGUAGES',
    left: ['TypeScript', 'Java'],
    right: ['Python', 'SQL'],
    variant: 'languages',
  },
  {
    index: '02',
    category: 'FRONTEND',
    left: ['React', 'Next.js'],
    right: ['Tailwind CSS'],
    variant: 'frontend',
  },
  {
    index: '03',
    category: 'BACKEND',
    left: ['Node.js', 'Bun'],
    right: ['Express', 'Hono'],
    variant: 'backend',
  },
  {
    index: '04',
    category: 'DATABASES',
    left: ['PostgreSQL', 'MongoDB'],
    right: ['MySQL', 'ChromaDB'],
    variant: 'database',
  },
  {
    index: '05',
    category: 'TOOLS',
    left: ['Git', 'GitHub'],
    right: ['Docker', 'MCP'],
    variant: 'tools',
  },
  {
    index: '06',
    category: 'GEN AI',
    left: ['LangChain', 'LangGraph'],
    right: ['RAG', 'Agentic AI'],
    variant: 'genai',
  },
];

function SkillTokens({ items }: { items: string[] }) {
  return (
    <span className="inline-flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3.5">
      {items.map((item, idx) => (
        <span key={item} className="inline-flex items-center gap-x-2 sm:gap-x-3.5">
          <span className="inline-flex items-center gap-x-1.5 sm:gap-x-2">
            <TechLogo name={item} size="0.78em" />
            <span>{item}</span>
          </span>
          {idx < items.length - 1 && (
            <span aria-hidden="true" className="text-[#fc8a7d]">
              ·
            </span>
          )}
        </span>
      ))}
    </span>
  );
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-hidden border-t border-[#171717]/10 bg-[#f0ece6] px-6 py-14 text-[#171717] sm:px-10 sm:py-20 lg:px-[6vw]"
    >
      {/* Top section marker */}
      <FadeInView y={10} duration={0.5} className="relative z-10 flex items-center justify-between">
        <h2
          id="skills-heading"
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45"
        >
          02 / SKILLS
        </h2>
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35">
          STACK—{String(SKILL_GROUPS.length).padStart(2, '0')}
        </span>
      </FadeInView>

      {/* Editorial skill rows */}
      <StaggerGroup
        stagger={0.07}
        delayChildren={0.05}
        className="relative z-10 mx-auto mt-10 flex max-w-6xl flex-col divide-y divide-[#171717]/10 sm:mt-12"
      >
        {SKILL_GROUPS.map((group) => (
          <StaggerItem
            key={group.index}
            y={18}
            duration={0.55}
            className="group flex flex-col items-center py-4 text-center first:pt-0 last:pb-0 sm:py-5"
          >
            <div className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45 sm:mb-2">
              <span className="text-[#fc8a7d]">{group.index}</span> — {group.category}
            </div>

            <div className="flex flex-col items-center justify-center gap-y-2 text-[clamp(1.2rem,2.2vw,2.15rem)] font-semibold leading-[1.1] tracking-[-0.035em] sm:flex-row sm:flex-wrap sm:gap-x-4 sm:gap-y-2 lg:gap-x-5">
              <SkillTokens items={group.left} />
              <SkillCapsule3D
                variant={group.variant}
                className="h-9 w-24 shrink-0 sm:h-11 sm:w-28 lg:h-12 lg:w-32"
              />
              <SkillTokens items={group.right} />
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>

      {/* LeetCode live stats card */}
      <FadeInView y={20} duration={0.6} delay={0.1} className="relative z-10 mx-auto mt-12 max-w-6xl sm:mt-16">
        <LeetCodeCard />
      </FadeInView>

      {/* Bottom markers */}
      <FadeInView
        y={10}
        duration={0.5}
        className="relative z-10 mt-12 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35 sm:mt-14"
      >
        <span>02 / SKILLS</span>
        <span>YJ—002</span>
      </FadeInView>
    </section>
  );
}
