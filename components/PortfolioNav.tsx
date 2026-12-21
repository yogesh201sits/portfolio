'use client';

import { useEffect, useRef, useState } from 'react';
import GooeyNav, { type GooeyNavItem } from './GooeyNav';

const SECTIONS = [
  { id: 'intro', label: 'Intro' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
] as const;

const NAV_ITEMS: GooeyNavItem[] = SECTIONS.map((section) => ({
  label: section.label,
}));

export default function PortfolioNav() {
  const [activeIndex, setActiveIndex] = useState(0);
  const lockUntilRef = useRef(0);

  useEffect(() => {
    const updateActiveFromScroll = () => {
      if (performance.now() < lockUntilRef.current) return;

      const probeY = window.innerHeight * 0.35;
      let nextIndex = 0;

      for (let i = 0; i < SECTIONS.length; i++) {
        const el = document.getElementById(SECTIONS[i].id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          nextIndex = i;
        }
      }

      setActiveIndex(nextIndex);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('resize', updateActiveFromScroll);
    };
  }, []);

  const handleChange = (index: number) => {
    setActiveIndex(index);
    lockUntilRef.current = performance.now() + 750;

    const target = document.getElementById(SECTIONS[index].id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-4">
      <div className="pointer-events-auto">
        <GooeyNav
          items={NAV_ITEMS}
          activeIndex={activeIndex}
          onChange={handleChange}
          theme="light"
          color="#171717"
          activeTextColor="#f0ece6"
          colors={['#171717', '#fc8a7d']}
          size="md"
          frame={true}
          particleCount={15}
          spread={56}
          animationTime={600}
          timeVariance={300}
          gooeyness={0.5}
          wobble={0.5}
          hoverEffect={true}
        />
      </div>
    </div>
  );
}
