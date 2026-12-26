'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import GooeyNav, { type GooeyNavItem } from './GooeyNav';
import { EASE_EDITORIAL } from './HomeMotion';

const SECTIONS = [
  { id: 'intro', label: 'Intro' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
] as const;

const DESKTOP_ITEMS: GooeyNavItem[] = SECTIONS.map((section) => ({
  label: section.label,
}));

const MOBILE_ITEMS: GooeyNavItem[] = SECTIONS.slice(0, 4).map((section) => ({
  label: section.label,
}));

export default function PortfolioNav() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const lockUntilRef = useRef(0);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 639px)');
    const syncViewport = () => setIsMobile(media.matches);
    syncViewport();
    media.addEventListener('change', syncViewport);
    return () => media.removeEventListener('change', syncViewport);
  }, []);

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

    const clearScrollLock = () => {
      lockUntilRef.current = 0;
    };

    const onScrollEnd = () => {
      if (lockUntilRef.current > 0) {
        lockUntilRef.current = 0;
        updateActiveFromScroll();
      }
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('scrollend', onScrollEnd, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll, { passive: true });
    window.addEventListener('wheel', clearScrollLock, { passive: true });
    window.addEventListener('touchstart', clearScrollLock, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('scrollend', onScrollEnd);
      window.removeEventListener('resize', updateActiveFromScroll);
      window.removeEventListener('wheel', clearScrollLock);
      window.removeEventListener('touchstart', clearScrollLock);
    };
  }, []);

  const handleChange = (index: number) => {
    const distance = Math.abs(index - activeIndex);
    setActiveIndex(index);
    lockUntilRef.current = performance.now() + Math.max(900, distance * 400);

    const target = document.getElementById(SECTIONS[index].id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isMobileContact = isMobile && activeIndex === SECTIONS.length - 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.15, ease: EASE_EDITORIAL }}
      className="pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-4"
    >
      <div className="relative flex items-center justify-center">
        <div
          className={`transition-all duration-300 ease-out ${
            isMobileContact
              ? 'pointer-events-none scale-95 opacity-0'
              : 'pointer-events-auto scale-100 opacity-100'
          }`}
          aria-hidden={isMobileContact}
        >
          <GooeyNav
            items={isMobile ? MOBILE_ITEMS : DESKTOP_ITEMS}
            activeIndex={isMobile ? Math.min(activeIndex, MOBILE_ITEMS.length - 1) : activeIndex}
            onChange={handleChange}
            theme="light"
            color="#171717"
            activeTextColor="#f0ece6"
            colors={['#171717', '#fc8a7d']}
            size={isMobile ? 'sm' : 'md'}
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

        <div
          className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ease-out ${
            isMobileContact
              ? 'pointer-events-auto scale-100 opacity-100'
              : 'pointer-events-none scale-95 opacity-0'
          }`}
          aria-hidden={!isMobileContact}
        >
          <div className="flex items-center gap-1.5 rounded-full border border-[#171717]/10 bg-[#f0ece6]/70 p-1.5 pl-3.5 shadow-[0_22px_44px_-22px_rgba(23,23,23,0.22),0_6px_16px_-10px_rgba(23,23,23,0.12)] backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-[#fc8a7d]" />
            <span className="pr-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#171717]">
              05 / Contact
            </span>
            <button
              type="button"
              onClick={() => handleChange(0)}
              className="inline-flex items-center gap-1 rounded-full bg-[#171717] px-3 py-1.5 text-xs font-medium text-[#f0ece6] transition-transform active:scale-95"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
