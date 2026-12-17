import SkillCapsule3D, { type SkillSceneVariant } from './SkillCapsule3D';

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
    left: ['Node.js', 'Express'],
    right: ['Hono'],
    variant: 'backend',
  },
  {
    index: '04',
    category: 'DATABASE & TOOLS',
    left: ['PostgreSQL', 'Redis'],
    right: ['Git', 'Docker', 'Bun'],
    variant: 'database',
  },
  {
    index: '05',
    category: 'GEN AI',
    left: ['LangChain', 'LangGraph'],
    right: ['RAG', 'Agentic AI'],
    variant: 'genai',
  },
];

function SkillTokens({ items }: { items: string[] }) {
  return (
    <span className="inline-flex flex-wrap items-baseline justify-center gap-x-2 sm:gap-x-3.5">
      {items.map((item, idx) => (
        <span key={item} className="inline-flex items-baseline gap-x-2 sm:gap-x-3.5">
          <span>{item}</span>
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
      className="relative overflow-hidden border-t border-[#171717]/10 bg-[#f0ece6] px-6 py-20 text-[#171717] sm:px-10 sm:py-28 lg:px-[6vw]"
    >
      {/* Top section marker */}
      <div className="relative z-10 flex items-center justify-between">
        <h2
          id="skills-heading"
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45"
        >
          02 / SKILLS
        </h2>
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35">
          STACK—05
        </span>
      </div>

      {/* Editorial skill rows */}
      <div className="relative z-10 mx-auto mt-14 flex max-w-6xl flex-col divide-y divide-[#171717]/10 sm:mt-16">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.index}
            className="group flex flex-col items-center py-8 text-center first:pt-0 last:pb-0 sm:py-10"
          >
            <div className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45 sm:mb-4">
              <span className="text-[#fc8a7d]">{group.index}</span> — {group.category}
            </div>

            <div className="flex flex-col items-center justify-center gap-y-3 text-[clamp(1.4rem,3.3vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.04em] sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-3 lg:gap-x-6">
              <SkillTokens items={group.left} />
              <SkillCapsule3D
                variant={group.variant}
                className="h-11 w-28 shrink-0 sm:h-14 sm:w-32 lg:h-[4.25rem] lg:w-40"
              />
              <SkillTokens items={group.right} />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom markers */}
      <div className="relative z-10 mt-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35">
        <span>02 / SKILLS</span>
        <span>YJ—002</span>
      </div>
    </section>
  );
}
