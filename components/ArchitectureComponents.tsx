'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ArchitectureComponent } from '@/lib/projects';

interface ArchitectureComponentsProps {
  components: ArchitectureComponent[];
}

export default function ArchitectureComponents({
  components,
}: ArchitectureComponentsProps) {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    if (components[0]) {
      initial[components[0].name] = true;
    }
    return initial;
  });

  const allExpanded = components.every((item) => Boolean(openItems[item.name]));

  const toggleItem = (name: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const toggleAll = () => {
    const nextState = !allExpanded;
    const next: Record<string, boolean> = {};
    for (const item of components) {
      next[item.name] = nextState;
    }
    setOpenItems(next);
  };

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between gap-4">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/50">
          Key Architecture Components
        </h3>
        <button
          type="button"
          onClick={toggleAll}
          className="rounded-md px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#171717]/60 transition-colors hover:bg-[#171717]/6 hover:text-[#171717] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fc8a7d]"
        >
          {allExpanded ? 'Collapse All' : 'Expand All'}
        </button>
      </div>

      <div className="mt-3.5 flex flex-col gap-2.5">
        {components.map((component, index) => {
          const isOpen = Boolean(openItems[component.name]);
          const panelId = `arch-component-panel-${index}`;
          const triggerId = `arch-component-trigger-${index}`;

          return (
            <div
              key={component.name}
              className="overflow-hidden rounded-2xl border border-[#171717]/10 bg-white/60 transition-colors hover:border-[#171717]/20"
            >
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(component.name)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#fc8a7d]"
              >
                <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#fc8a7d]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-base font-semibold tracking-[-0.02em] text-[#171717]">
                    {component.name}
                  </span>
                  {component.path && (
                    <span className="rounded-md border border-[#171717]/10 bg-[#171717]/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#171717]/65">
                      {component.path}
                    </span>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[#171717]/45 sm:inline">
                    {component.role}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 text-[#171717]/55 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#171717]' : ''
                    }`}
                  />
                </div>
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="border-t border-[#171717]/8 px-5 pb-5 pt-4"
                >
                  <p className="text-sm leading-6 text-[#171717]/80">
                    {component.summary}
                  </p>

                  {component.responsibilities &&
                    component.responsibilities.length > 0 && (
                      <ul className="mt-3.5 flex flex-col gap-2">
                        {component.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-6 text-[#171717]/75"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#fc8a7d]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
