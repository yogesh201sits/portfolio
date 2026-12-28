'use client';

import Image from 'next/image';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { EASE_EDITORIAL, FadeInView } from './HomeMotion';
import RooftopCafeBackdrop from './RooftopCafeBackdrop';

const EMAIL = 'jamdadeyogesh40@gmail.com';

const CONTACT_SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/yogesh201sits',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/yogesh-jamdade-60861a291',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/yogesh_jamdade/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0Zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382h-10.173Z" />
      </svg>
    ),
  },
  {
    label: 'Resume',
    href: 'https://drive.google.com/file/d/1ZGEkuyCVDOGWgLb4AgC3-otE-hf4HTEB/view',
    icon: <FileText aria-hidden="true" className="h-3.5 w-3.5" />,
  },
] as const;

const FAIRY_BULBS = [
  // Upper sweeping strand
  { x: 1249, y: 175, r: 2.6, halo: 11, delay: 0.0, dur: 2.6 },
  { x: 1266, y: 184, r: 2.8, halo: 12, delay: 0.7, dur: 3.1 },
  { x: 1286, y: 187, r: 3.0, halo: 13, delay: 0.3, dur: 2.4 },
  { x: 1307, y: 182, r: 2.7, halo: 11, delay: 1.1, dur: 2.9 },
  { x: 1326, y: 170, r: 2.6, halo: 11, delay: 0.5, dur: 3.4 },
  { x: 1341, y: 158, r: 2.4, halo: 10, delay: 1.4, dur: 2.7 },
  // Middle diagonal strand
  { x: 1245, y: 204, r: 2.5, halo: 10, delay: 0.9, dur: 3.2 },
  { x: 1263, y: 214, r: 2.9, halo: 13, delay: 0.2, dur: 2.5 },
  { x: 1284, y: 217, r: 2.8, halo: 12, delay: 1.3, dur: 3.0 },
  { x: 1306, y: 212, r: 3.0, halo: 13, delay: 0.6, dur: 2.3 },
  { x: 1327, y: 200, r: 2.7, halo: 11, delay: 1.0, dur: 2.8 },
  { x: 1344, y: 184, r: 2.5, halo: 10, delay: 0.4, dur: 3.3 },
  // Lower wrap strand
  { x: 1261, y: 234, r: 2.5, halo: 10, delay: 0.8, dur: 2.6 },
  { x: 1282, y: 241, r: 2.8, halo: 12, delay: 0.1, dur: 3.1 },
  { x: 1306, y: 238, r: 2.7, halo: 11, delay: 1.2, dur: 2.4 },
  { x: 1326, y: 227, r: 2.5, halo: 10, delay: 0.6, dur: 2.9 },
] as const;

const FAIRY_BACK_BULBS = [
  { x: 1255, y: 156, r: 2.2, halo: 9, delay: 0.4 },
  { x: 1336, y: 162, r: 2.2, halo: 9, delay: 1.1 },
  { x: 1250, y: 221, r: 2.1, halo: 8, delay: 0.8 },
  { x: 1339, y: 212, r: 2.2, halo: 9, delay: 0.2 },
] as const;

const LEFT_FAIRY_BULBS = [
  // Upper sweeping strand
  { x: 47, y: 517, r: 2.4, halo: 10, delay: 0.2, dur: 2.7 },
  { x: 62, y: 525, r: 2.7, halo: 11, delay: 0.9, dur: 3.0 },
  { x: 80, y: 528, r: 2.8, halo: 12, delay: 0.4, dur: 2.4 },
  { x: 99, y: 523, r: 2.6, halo: 11, delay: 1.2, dur: 2.9 },
  { x: 116, y: 513, r: 2.5, halo: 10, delay: 0.6, dur: 3.3 },
  { x: 129, y: 502, r: 2.3, halo: 9, delay: 1.5, dur: 2.6 },
  // Middle diagonal strand
  { x: 44, y: 543, r: 2.3, halo: 9, delay: 1.0, dur: 3.1 },
  { x: 60, y: 552, r: 2.7, halo: 12, delay: 0.3, dur: 2.5 },
  { x: 78, y: 555, r: 2.6, halo: 11, delay: 1.4, dur: 2.9 },
  { x: 98, y: 550, r: 2.8, halo: 12, delay: 0.7, dur: 2.3 },
  { x: 116, y: 539, r: 2.5, halo: 10, delay: 1.1, dur: 2.8 },
  { x: 131, y: 525, r: 2.3, halo: 9, delay: 0.5, dur: 3.2 },
  // Lower wrap strand
  { x: 58, y: 570, r: 2.3, halo: 9, delay: 0.9, dur: 2.6 },
  { x: 77, y: 576, r: 2.6, halo: 11, delay: 0.2, dur: 3.0 },
  { x: 98, y: 573, r: 2.5, halo: 10, delay: 1.3, dur: 2.4 },
  { x: 115, y: 563, r: 2.3, halo: 9, delay: 0.7, dur: 2.9 },
] as const;

const LEFT_FAIRY_BACK_BULBS = [
  { x: 53, y: 500, r: 2.1, halo: 8, delay: 0.5 },
  { x: 124, y: 506, r: 2.1, halo: 8, delay: 1.2 },
  { x: 48, y: 558, r: 2.0, halo: 8, delay: 0.9 },
  { x: 127, y: 550, r: 2.1, halo: 8, delay: 0.3 },
] as const;

const ROPE_BULBS = [
  // Left swag
  { x: 115, y: 31, cord: 10 },
  { x: 238, y: 51, cord: 12 },
  { x: 360, y: 59, cord: 11 },
  { x: 482, y: 56, cord: 13 },
  { x: 605, y: 42, cord: 10 },
  // Center knot bulb
  { x: 720, y: 18, cord: 14 },
  // Right swag
  { x: 835, y: 42, cord: 10 },
  { x: 958, y: 56, cord: 13 },
  { x: 1080, y: 59, cord: 11 },
  { x: 1202, y: 51, cord: 12 },
  { x: 1325, y: 31, cord: 10 },
] as const;

// Only a few hanging bulbs softly flicker like real cafe string lights
const ROPE_FLICKER_CONFIG: Record<
  number,
  { glow: number[]; bulb: number[]; times: number[]; duration: number; delay: number }
> = {
  2: {
    glow: [0.84, 0.84, 0.28, 0.82, 0.42, 0.84, 0.84],
    bulb: [1, 1, 0.55, 1, 0.68, 1, 1],
    times: [0, 0.68, 0.72, 0.76, 0.8, 0.84, 1],
    duration: 5.4,
    delay: 0.4,
  },
  6: {
    glow: [0.84, 0.84, 0.34, 0.84, 0.84, 0.52, 0.84],
    bulb: [1, 1, 0.62, 1, 1, 0.76, 1],
    times: [0, 0.42, 0.46, 0.5, 0.82, 0.86, 1],
    duration: 7.2,
    delay: 1.8,
  },
  9: {
    glow: [0.84, 0.84, 0.22, 0.78, 0.3, 0.84, 0.84],
    bulb: [1, 1, 0.48, 0.94, 0.58, 1, 1],
    times: [0, 0.56, 0.59, 0.62, 0.66, 0.71, 1],
    duration: 6.3,
    delay: 0.9,
  },
};

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative flex flex-col justify-between overflow-hidden border-t border-[#171717]/10 bg-[#f0ece6] px-6 py-20 text-[#171717] sm:px-10 sm:py-28 md:min-h-[620px] lg:min-h-[680px] lg:px-[6vw]"
    >
      {/* Ambient lighting, minimal rooftop cafe vector scene, fairy orbs & steaming mug */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Subtle masked dot grid */}
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: 'radial-gradient(rgba(23, 23, 23, 0.14) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            maskImage:
              'radial-gradient(ellipse 88% 78% at 50% 45%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.28) 55%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 88% 78% at 50% 45%, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.28) 55%, transparent 100%)',
          }}
        />

        {/* Soft ambient gradients */}
        <div
          className="absolute -right-28 -top-28 h-[460px] w-[460px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(252, 138, 125, 0.3) 0%, rgba(255, 210, 202, 0.14) 48%, rgba(252, 138, 125, 0) 72%)',
          }}
        />
        <div
          className="absolute -bottom-32 -left-24 h-[400px] w-[400px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(23, 23, 23, 0.08) 0%, rgba(23, 23, 23, 0) 70%)',
          }}
        />

        {/* Minimal vector rooftop café scene */}
        <RooftopCafeBackdrop />

        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 700"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="cnt-orb-light" cx="30%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#fffaf8" stopOpacity="1" />
              <stop offset="22%" stopColor="#ffd2ca" stopOpacity="0.96" />
              <stop offset="58%" stopColor="#fc9588" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#e4786b" stopOpacity="0.68" />
            </radialGradient>

            <linearGradient id="cnt-ring-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#fc8a7d" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#e06b5e" stopOpacity="0.2" />
            </linearGradient>

            <filter id="cnt-shadow-coral" x="-35%" y="-35%" width="170%" height="170%">
              <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#d9584a" floodOpacity="0.22" />
            </filter>

            <radialGradient id="cnt-fairy-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff7b8" stopOpacity="0.95" />
              <stop offset="32%" stopColor="#ffd84d" stopOpacity="0.58" />
              <stop offset="68%" stopColor="#ffb703" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#ffb703" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="cnt-fairy-ambient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe169" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#ffd166" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#ffd166" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Cozy steaming pixel coffee mug resting on the rooftop café bistro table */}
          <g transform="translate(1224 412)" shapeRendering="crispEdges">
            {/* Subtle ground shadow */}
            <rect x="6" y="76" width="60" height="4" fill="#171717" fillOpacity="0.1" />
            <rect x="12" y="80" width="48" height="2" fill="#171717" fillOpacity="0.06" />

            {/* Rising pixel steam puffs */}
            <motion.g
              animate={{ y: [0, -8, -16], opacity: [0, 0.42, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeOut' }}
            >
              <rect x="18" y="10" width="5" height="5" fill="#171717" fillOpacity="0.45" />
              <rect x="23" y="4" width="5" height="5" fill="#171717" fillOpacity="0.32" />
            </motion.g>
            <motion.g
              animate={{ y: [0, -10, -18], opacity: [0, 0.48, 0] }}
              transition={{ duration: 3.8, delay: 0.9, repeat: Infinity, ease: 'easeOut' }}
            >
              <rect x="34" y="8" width="5" height="5" fill="#fc8a7d" fillOpacity="0.7" />
              <rect x="30" y="2" width="5" height="5" fill="#171717" fillOpacity="0.32" />
            </motion.g>
            <motion.g
              animate={{ y: [0, -8, -15], opacity: [0, 0.4, 0] }}
              transition={{ duration: 3.2, delay: 1.7, repeat: Infinity, ease: 'easeOut' }}
            >
              <rect x="49" y="11" width="5" height="5" fill="#171717" fillOpacity="0.4" />
              <rect x="54" y="5" width="5" height="5" fill="#171717" fillOpacity="0.28" />
            </motion.g>

            {/* Mug top rim & dark coffee */}
            <rect x="10" y="22" width="52" height="5" fill="#171717" fillOpacity="0.28" />
            <rect x="15" y="27" width="42" height="6" fill="#6f4a2e" fillOpacity="0.62" />
            <rect x="20" y="29" width="12" height="2" fill="#b5835a" fillOpacity="0.55" />

            {/* Mug body fill & shading */}
            <rect x="15" y="33" width="42" height="38" fill="#f8f4ee" fillOpacity="0.9" />
            <rect x="48" y="33" width="9" height="38" fill="#e5dbd0" fillOpacity="0.82" />
            {/* Cozy coral stripe */}
            <rect x="15" y="47" width="42" height="10" fill="#fc8a7d" fillOpacity="0.42" />
            {/* Subtle tiny pixel heart/dot accent inside band */}
            <rect x="31" y="50" width="4" height="4" fill="#fffaf8" fillOpacity="0.85" />
            <rect x="37" y="50" width="4" height="4" fill="#fffaf8" fillOpacity="0.85" />
            <rect x="34" y="53" width="4" height="4" fill="#fffaf8" fillOpacity="0.85" />

            {/* Mug outline */}
            <rect x="10" y="27" width="5" height="44" fill="#171717" fillOpacity="0.28" />
            <rect x="57" y="27" width="5" height="44" fill="#171717" fillOpacity="0.28" />
            <rect x="15" y="71" width="42" height="5" fill="#171717" fillOpacity="0.28" />

            {/* Pixel mug handle */}
            <rect x="62" y="33" width="10" height="5" fill="#171717" fillOpacity="0.28" />
            <rect x="72" y="38" width="5" height="20" fill="#171717" fillOpacity="0.28" />
            <rect x="62" y="58" width="10" height="5" fill="#171717" fillOpacity="0.28" />
            <rect x="62" y="38" width="10" height="20" fill="#f0ece6" fillOpacity="0.65" />
            <rect x="62" y="38" width="5" height="20" fill="#e5dbd0" fillOpacity="0.25" />
          </g>

          {/* Static waving avatar locked directly onto the rooftop terrace floor (desktop) */}
          <g className="hidden md:block">
            <ellipse cx="980" cy="566" rx="56" ry="6" fill="#171717" fillOpacity="0.14" />
            <image
              href="/contact-avatar.png"
              x="892"
              y="236"
              width="206"
              height="331"
              preserveAspectRatio="xMidYMax meet"
              style={{ imageRendering: 'pixelated' }}
            />
          </g>

          {/* Two glossy lit coral spheres + orbital ring & yellow fairy lights */}
          <motion.g
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Warm golden halo behind the wrapped sphere */}
            <circle cx="1295" cy="195" r="88" fill="url(#cnt-fairy-ambient)" />

            <circle
              cx="1295"
              cy="195"
              r="82"
              stroke="url(#cnt-ring-stroke)"
              strokeWidth="1.3"
              strokeDasharray="6 7"
            />

            {/* Back-side fairy light wire arcs (behind sphere) */}
            <path
              d="M 1244 176 C 1260 132, 1324 134, 1346 160"
              stroke="#5c4428"
              strokeOpacity="0.28"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M 1243 206 C 1255 156, 1326 150, 1347 184"
              stroke="#5c4428"
              strokeOpacity="0.25"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M 1254 232 C 1266 196, 1322 192, 1340 220"
              stroke="#5c4428"
              strokeOpacity="0.24"
              strokeWidth="1"
              fill="none"
            />

            {/* Back bulbs softly peeking around sphere edge */}
            {FAIRY_BACK_BULBS.map((bulb, i) => (
              <motion.g
                key={`fb-${i}`}
                animate={{ opacity: [0.45, 0.9, 0.45] }}
                transition={{
                  duration: 2.8 + (i % 2) * 0.6,
                  delay: bulb.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <circle cx={bulb.x} cy={bulb.y} r={bulb.halo} fill="url(#cnt-fairy-glow)" />
                <circle cx={bulb.x} cy={bulb.y} r={bulb.r} fill="#ffe066" />
              </motion.g>
            ))}

            {/* Glossy coral sphere */}
            <circle
              cx="1295"
              cy="195"
              r="52"
              fill="url(#cnt-orb-light)"
              filter="url(#cnt-shadow-coral)"
            />

            {/* Front fairy light wire coils wrapping across the sphere */}
            <g fill="none" strokeLinecap="round">
              {/* Upper coil */}
              <path
                d="M 1244 172 C 1268 194, 1316 192, 1346 154"
                stroke="#4d371e"
                strokeOpacity="0.52"
                strokeWidth="1.25"
              />
              {/* Middle coil */}
              <path
                d="M 1243 200 C 1269 224, 1318 222, 1347 180"
                stroke="#4d371e"
                strokeOpacity="0.5"
                strokeWidth="1.25"
              />
              {/* Lower coil */}
              <path
                d="M 1255 229 C 1278 247, 1316 244, 1336 218"
                stroke="#4d371e"
                strokeOpacity="0.46"
                strokeWidth="1.2"
              />
            </g>

            {/* Glowing warm yellow fairy bulbs on front coils */}
            {FAIRY_BULBS.map((bulb, i) => (
              <motion.g
                key={`ff-${i}`}
                animate={{ opacity: [0.68, 1, 0.72] }}
                transition={{
                  duration: bulb.dur,
                  delay: bulb.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <circle cx={bulb.x} cy={bulb.y} r={bulb.halo} fill="url(#cnt-fairy-glow)" />
                <circle cx={bulb.x} cy={bulb.y} r={bulb.r} fill="#ffd84d" />
                <circle cx={bulb.x} cy={bulb.y} r={bulb.r * 0.48} fill="#fffce0" />
              </motion.g>
            ))}

          </motion.g>

          {/* Bottom-left glossy coral sphere wrapped in glowing yellow fairy lights */}
          <motion.g
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 8.5, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Warm golden halo behind the sphere */}
            <circle cx="88" cy="535" r="78" fill="url(#cnt-fairy-ambient)" />

            {/* Back-side fairy light wire arcs (behind sphere) */}
            <path
              d="M 43 518 C 57 479, 114 481, 133 504"
              stroke="#5c4428"
              strokeOpacity="0.28"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M 42 545 C 53 500, 115 495, 134 525"
              stroke="#5c4428"
              strokeOpacity="0.25"
              strokeWidth="1"
              fill="none"
            />
            <path
              d="M 52 568 C 62 536, 112 532, 128 557"
              stroke="#5c4428"
              strokeOpacity="0.24"
              strokeWidth="1"
              fill="none"
            />

            {/* Back bulbs softly peeking around sphere edge */}
            {LEFT_FAIRY_BACK_BULBS.map((bulb, i) => (
              <motion.g
                key={`lfb-${i}`}
                animate={{ opacity: [0.45, 0.9, 0.45] }}
                transition={{
                  duration: 2.8 + (i % 2) * 0.6,
                  delay: bulb.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <circle cx={bulb.x} cy={bulb.y} r={bulb.halo} fill="url(#cnt-fairy-glow)" />
                <circle cx={bulb.x} cy={bulb.y} r={bulb.r} fill="#ffe066" />
              </motion.g>
            ))}

            {/* Glossy coral sphere */}
            <circle
              cx="88"
              cy="535"
              r="46"
              fill="url(#cnt-orb-light)"
              filter="url(#cnt-shadow-coral)"
            />

            {/* Front fairy light wire coils wrapping across the sphere */}
            <g fill="none" strokeLinecap="round">
              <path
                d="M 43 515 C 64 534, 107 532, 133 499"
                stroke="#4d371e"
                strokeOpacity="0.52"
                strokeWidth="1.2"
              />
              <path
                d="M 42 539 C 65 561, 108 559, 134 522"
                stroke="#4d371e"
                strokeOpacity="0.5"
                strokeWidth="1.2"
              />
              <path
                d="M 53 565 C 73 581, 107 578, 124 555"
                stroke="#4d371e"
                strokeOpacity="0.46"
                strokeWidth="1.15"
              />
            </g>

            {/* Glowing warm yellow fairy bulbs on front coils */}
            {LEFT_FAIRY_BULBS.map((bulb, i) => (
              <motion.g
                key={`lff-${i}`}
                animate={{ opacity: [0.68, 1, 0.72] }}
                transition={{
                  duration: bulb.dur,
                  delay: bulb.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <circle cx={bulb.x} cy={bulb.y} r={bulb.halo} fill="url(#cnt-fairy-glow)" />
                <circle cx={bulb.x} cy={bulb.y} r={bulb.r} fill="#ffd84d" />
                <circle cx={bulb.x} cy={bulb.y} r={bulb.r * 0.48} fill="#fffce0" />
              </motion.g>
            ))}
          </motion.g>
        </svg>
      </div>

      {/* Top rope with hanging warm light bulbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[5] overflow-hidden"
      >
        <svg
          className="h-auto w-full"
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="xMidYMin slice"
        >
          <defs>
            <radialGradient id="cnt-rope-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff9cc" stopOpacity="0.88" />
              <stop offset="34%" stopColor="#ffd84d" stopOpacity="0.45" />
              <stop offset="70%" stopColor="#ffb703" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#ffb703" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="cnt-rope-bulb-glass" cx="38%" cy="32%" r="70%">
              <stop offset="0%" stopColor="#fffef0" />
              <stop offset="42%" stopColor="#ffe47a" />
              <stop offset="100%" stopColor="#f4a825" />
            </radialGradient>
          </defs>

          {/* Soft rope shadow */}
          <path
            d="M 0 5 Q 360 111 720 21 Q 1080 111 1440 5"
            stroke="#3d2b18"
            strokeOpacity="0.1"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Twisted rope base */}
          <path
            d="M 0 2 Q 360 108 720 18 Q 1080 108 1440 2"
            stroke="#6b4f32"
            strokeOpacity="0.62"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Rope fiber twist highlight */}
          <path
            d="M 0 2 Q 360 108 720 18 Q 1080 108 1440 2"
            stroke="#c49d6c"
            strokeOpacity="0.58"
            strokeWidth="1.35"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />

          {/* Center rope knot */}
          <ellipse cx="720" cy="18" rx="4.5" ry="3.5" fill="#593f25" fillOpacity="0.72" />

          {/* Hanging tied light bulbs */}
          {ROPE_BULBS.map((bulb, i) => {
            const capY = bulb.y + bulb.cord;
            const glassY = capY + 11.5;
            const flicker = ROPE_FLICKER_CONFIG[i];
            return (
              <g key={`rb-${i}`}>
                {/* Tied cord & loop */}
                <line
                  x1={bulb.x}
                  y1={bulb.y}
                  x2={bulb.x}
                  y2={capY}
                  stroke="#5c4428"
                  strokeOpacity="0.58"
                  strokeWidth="1.2"
                />
                <circle cx={bulb.x} cy={bulb.y} r="2" fill="#5c4428" fillOpacity="0.7" />

                {/* Warm radial glow */}
                {flicker ? (
                  <motion.circle
                    cx={bulb.x}
                    cy={glassY}
                    r="25"
                    fill="url(#cnt-rope-glow)"
                    initial={{ opacity: 0.84 }}
                    animate={{ opacity: flicker.glow }}
                    transition={{
                      duration: flicker.duration,
                      delay: flicker.delay,
                      times: flicker.times,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                ) : (
                  <circle
                    cx={bulb.x}
                    cy={glassY}
                    r="25"
                    fill="url(#cnt-rope-glow)"
                    opacity={0.84}
                  />
                )}

                {/* Bulb socket cap */}
                <rect
                  x={bulb.x - 3.6}
                  y={capY - 0.5}
                  width="7.2"
                  height="5.2"
                  rx="1.2"
                  fill="#3f3021"
                />
                <line
                  x1={bulb.x - 2.6}
                  y1={capY + 2}
                  x2={bulb.x + 2.6}
                  y2={capY + 2}
                  stroke="#7c6347"
                  strokeWidth="0.7"
                />

                {/* Glass globe, filament & specular highlight */}
                {flicker ? (
                  <motion.g
                    initial={{ opacity: 1 }}
                    animate={{ opacity: flicker.bulb }}
                    transition={{
                      duration: flicker.duration,
                      delay: flicker.delay,
                      times: flicker.times,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  >
                    <circle
                      cx={bulb.x}
                      cy={glassY}
                      r="7.4"
                      fill="url(#cnt-rope-bulb-glass)"
                      stroke="#d9941e"
                      strokeOpacity="0.45"
                      strokeWidth="0.7"
                    />
                    <path
                      d={`M ${bulb.x - 2} ${glassY - 1} Q ${bulb.x} ${glassY + 2.2} ${bulb.x + 2} ${glassY - 1}`}
                      stroke="#fffef5"
                      strokeWidth="1.1"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <circle
                      cx={bulb.x - 2.4}
                      cy={glassY - 3}
                      r="1.4"
                      fill="#ffffff"
                      fillOpacity="0.75"
                    />
                  </motion.g>
                ) : (
                  <>
                    <circle
                      cx={bulb.x}
                      cy={glassY}
                      r="7.4"
                      fill="url(#cnt-rope-bulb-glass)"
                      stroke="#d9941e"
                      strokeOpacity="0.45"
                      strokeWidth="0.7"
                    />
                    <path
                      d={`M ${bulb.x - 2} ${glassY - 1} Q ${bulb.x} ${glassY + 2.2} ${bulb.x + 2} ${glassY - 1}`}
                      stroke="#fffef5"
                      strokeWidth="1.1"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <circle
                      cx={bulb.x - 2.4}
                      cy={glassY - 3}
                      r="1.4"
                      fill="#ffffff"
                      fillOpacity="0.75"
                    />
                  </>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Top section marker */}
      <FadeInView y={10} duration={0.5} className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
          05 / CONTACT
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/45 md:pr-44">
          GET IN TOUCH
        </span>
      </FadeInView>

      {/* Main content */}
      <div className="relative z-10 mx-auto mt-12 flex w-full max-w-6xl flex-col items-start gap-10 sm:mt-16 md:flex-row md:items-center md:gap-20 lg:gap-28">
        <FadeInView y={22} duration={0.65}>
          <div className="md:-translate-y-12 lg:-translate-y-14">
          <h2
            id="contact-heading"
            className="text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#171717]"
          >
            Let&apos;s build something.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-7 tracking-[-0.015em] text-[#171717]/65 sm:text-lg">
            Reach out for collaborations, engineering roles, or just to say hello.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <motion.a
              href={`mailto:${EMAIL}`}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 450, damping: 28 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#171717] px-5 py-3 text-sm font-medium text-[#f0ece6] transition-colors duration-200 hover:bg-[#fc8a7d] hover:text-[#171717]"
            >
              <Mail aria-hidden="true" className="h-4 w-4" />
              <span>{EMAIL}</span>
            </motion.a>

            <motion.button
              type="button"
              onClick={handleCopyEmail}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 450, damping: 28 }}
              className="inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-full border border-[#171717]/15 bg-[#f5f2ed] px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-[#171717]/80 transition-colors duration-200 hover:border-[#fc8a7d] hover:text-[#171717]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                    className="inline-flex items-center gap-2"
                  >
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#fc8a7d]" />
                    <span>Copied</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18, ease: EASE_EDITORIAL }}
                    className="inline-flex items-center gap-2"
                  >
                    <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Copy email</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          {/* Compact mono social links row */}
          <nav
            aria-label="Social links"
            className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5"
          >
            {CONTACT_SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#171717]/85 transition-colors duration-200 hover:text-[#171717]"
              >
                <span className="text-[#171717]/75 transition-colors duration-200 group-hover:text-[#fc8a7d]">
                  {social.icon}
                </span>
                <span>{social.label}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-[#171717]/60 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#fc8a7d]"
                />
              </a>
            ))}
          </nav>
          </div>
        </FadeInView>

        {/* Mobile-only stacked avatar (desktop avatar is locked inside the rooftop SVG above) */}
        <div className="relative shrink-0 self-center md:hidden">
          <Image
            src="/contact-avatar.png"
            alt="Pixel art illustration of Yogesh Jamdade waving"
            width={302}
            height={485}
            className="h-auto w-40 select-none sm:w-48"
            style={{ imageRendering: 'pixelated' }}
          />
          <div
            aria-hidden="true"
            className="mx-auto -mt-1 h-2.5 w-28 rounded-full bg-[#171717]/15 blur-[3px] sm:w-32"
          />
        </div>
      </div>

      {/* Bottom markers */}
      <FadeInView
        y={10}
        duration={0.5}
        className="relative z-10 mt-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/45"
      >
        <span className="md:pl-32">05 / CONTACT</span>
        <span>YJ—005</span>
      </FadeInView>
    </section>
  );
}
