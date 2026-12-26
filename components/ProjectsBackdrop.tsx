'use client';

import { motion } from 'framer-motion';

export default function ProjectsBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Ambient soft circular light orbs */}
      <div
        className="absolute -right-28 -top-28 h-[520px] w-[520px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(252, 138, 125, 0.32) 0%, rgba(255, 196, 184, 0.14) 45%, rgba(252, 138, 125, 0) 72%)',
        }}
      />
      <div
        className="absolute -left-28 top-[30%] h-[420px] w-[420px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(252, 138, 125, 0.24) 0%, rgba(255, 245, 238, 0.16) 50%, rgba(252, 138, 125, 0) 75%)',
        }}
      />
      <div
        className="absolute -bottom-32 right-[18%] h-[440px] w-[440px] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(23, 23, 23, 0.08) 0%, rgba(23, 23, 23, 0) 70%)',
        }}
      />

      {/* Circular shapes behind cards & lit coral spheres on the sides */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Directional light gradients */}
          <linearGradient id="pb-coral-glass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffb3a8" stopOpacity="0.5" />
            <stop offset="52%" stopColor="#fc8a7d" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#e86f61" stopOpacity="0.14" />
          </linearGradient>

          <linearGradient id="pb-coral-soft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff7f4" stopOpacity="0.7" />
            <stop offset="45%" stopColor="#fc8a7d" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#d9584a" stopOpacity="0.14" />
          </linearGradient>

          <linearGradient id="pb-ink-glass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#171717" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#171717" stopOpacity="0.11" />
          </linearGradient>

          <linearGradient id="pb-ring-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="38%" stopColor="#fc8a7d" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#e06b5e" stopOpacity="0.22" />
          </linearGradient>

          {/* Lit 3D coral sphere gradient matching the glossy orb */}
          <radialGradient id="pb-orb-light" cx="30%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#fffaf8" stopOpacity="1" />
            <stop offset="22%" stopColor="#ffd2ca" stopOpacity="0.96" />
            <stop offset="58%" stopColor="#fc9588" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#e4786b" stopOpacity="0.68" />
          </radialGradient>

          {/* Soft drop shadows */}
          <filter id="pb-shadow-ink" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#171717" floodOpacity="0.1" />
          </filter>

          <filter id="pb-shadow-coral" x="-35%" y="-35%" width="170%" height="170%">
            <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#d9584a" floodOpacity="0.22" />
          </filter>

          <filter id="pb-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* --- Original lit coral sphere --- */}
        <motion.circle
          cx="520"
          cy="210"
          r="22"
          fill="url(#pb-orb-light)"
          filter="url(#pb-shadow-coral)"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* --- Minimal side lit 3D coral spheres --- */}
        <motion.circle
          cx="96"
          cy="215"
          r="32"
          fill="url(#pb-orb-light)"
          filter="url(#pb-shadow-coral)"
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="78"
          cy="710"
          r="24"
          fill="url(#pb-orb-light)"
          filter="url(#pb-shadow-coral)"
          animate={{ y: [0, -11, 0] }}
          transition={{ duration: 7.2, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="1348"
          cy="270"
          r="26"
          fill="url(#pb-orb-light)"
          filter="url(#pb-shadow-coral)"
          animate={{ y: [0, -9, 0] }}
          transition={{ duration: 7.6, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="1320"
          cy="695"
          r="32"
          fill="url(#pb-orb-light)"
          filter="url(#pb-shadow-coral)"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 8.5, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* --- Shapes positioned behind the cards grid --- */}
        {/* Sculpted triangle behind center-top of cards */}
        <motion.g
          filter="url(#pb-shadow-coral)"
          style={{ transformOrigin: '720px 390px' }}
          animate={{ rotate: [14, 19, 14], y: [0, -8, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        >
          <polygon
            points="720,335 782,435 658,435"
            fill="url(#pb-coral-soft)"
            stroke="#ffffff"
            strokeOpacity="0.65"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* Soft frosted circle behind center card */}
        <motion.g
          filter="url(#pb-shadow-coral)"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 9.5, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle
            cx="715"
            cy="575"
            r="84"
            fill="url(#pb-coral-glass)"
            stroke="#ffffff"
            strokeOpacity="0.55"
            strokeWidth="1.25"
          />
          <circle cx="688" cy="546" r="22" fill="#ffffff" fillOpacity="0.3" />
        </motion.g>
      </svg>
    </div>
  );
}
