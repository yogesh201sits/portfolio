'use client';

import Image from 'next/image';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail } from 'lucide-react';
import { AmbientFloat, EASE_EDITORIAL, FadeInView } from './HomeMotion';

const EMAIL = 'jamdadeyogesh40@gmail.com';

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
      className="relative overflow-hidden border-t border-[#171717]/10 bg-[#f0ece6] px-6 py-20 text-[#171717] sm:px-10 sm:py-28 lg:px-[6vw]"
    >
      {/* Ambient lighting & sculpted coral spheres */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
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

            <linearGradient id="cnt-coral-soft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff7f4" stopOpacity="0.72" />
              <stop offset="50%" stopColor="#fc8a7d" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#d9584a" stopOpacity="0.14" />
            </linearGradient>

            <linearGradient id="cnt-ring-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#fc8a7d" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#e06b5e" stopOpacity="0.2" />
            </linearGradient>

            <filter id="cnt-shadow-coral" x="-35%" y="-35%" width="170%" height="170%">
              <feDropShadow dx="0" dy="16" stdDeviation="18" floodColor="#d9584a" floodOpacity="0.22" />
            </filter>
          </defs>

          {/* Two glossy lit coral spheres */}
          <motion.circle
            cx="1295"
            cy="195"
            r="52"
            fill="url(#cnt-orb-light)"
            filter="url(#cnt-shadow-coral)"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="88"
            cy="535"
            r="46"
            fill="url(#cnt-orb-light)"
            filter="url(#cnt-shadow-coral)"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 8.5, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </svg>
      </div>

      {/* Top section marker */}
      <FadeInView y={10} duration={0.5} className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
          05 / CONTACT
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35">
          GET IN TOUCH
        </span>
      </FadeInView>

      {/* Main content */}
      <div className="relative z-10 mx-auto mt-12 flex max-w-6xl flex-col items-start gap-10 sm:mt-16 md:flex-row md:items-center md:gap-20 lg:gap-28">
        <FadeInView y={22} duration={0.65}>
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
        </FadeInView>

        <FadeInView y={28} delay={0.14} duration={0.75} className="shrink-0 self-center md:self-auto">
          <AmbientFloat distance={7} duration={4.8}>
            <motion.div
              whileHover={{ rotate: -2, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            >
              <Image
                src="/contact-avatar.png"
                alt="Pixel art illustration of Yogesh Jamdade waving"
                width={302}
                height={485}
                className="h-auto w-40 select-none sm:w-48 md:w-52"
                style={{ imageRendering: 'pixelated' }}
              />
            </motion.div>
          </AmbientFloat>
        </FadeInView>
      </div>

      {/* Bottom markers */}
      <FadeInView
        y={10}
        duration={0.5}
        className="relative z-10 mt-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35"
      >
        <span>05 / CONTACT</span>
        <span>YJ—005</span>
      </FadeInView>
    </section>
  );
}
