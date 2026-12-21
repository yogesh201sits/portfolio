'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import NeonGlyphs from './NeonGlyphs';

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
      {/* Background NeonGlyphs */}
      <div className="pointer-events-none absolute inset-0">
        <NeonGlyphs
          colors={['#fc8a7d', '#171717', '#e06b5e', '#404040', '#d97b6f']}
          cellSize={16}
          depth={12}
          tilt={25}
          turn={0}
          perspective={60}
          sway={0.5}
          density={0.1}
          speed={0.15}
          trails={0.25}
          glow={0.75}
          scramble={0.5}
          fade={0.75}
          aberration={0.5}
          opacity={0.45}
          lightMode={true}
          mouseInteraction={true}
          burstOnClick={true}
        />
      </div>

      {/* Top section marker */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#171717]/45">
          05 / CONTACT
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35">
          GET IN TOUCH
        </span>
      </div>

      {/* Main content */}
      <div className="relative z-10 mx-auto mt-12 flex max-w-6xl flex-col items-start gap-10 sm:mt-16 md:flex-row md:items-center md:gap-20 lg:gap-28">
        <div>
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
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#171717] px-5 py-3 text-sm font-medium text-[#f0ece6] transition-colors duration-200 hover:bg-[#fc8a7d] hover:text-[#171717]"
            >
              <Mail aria-hidden="true" className="h-4 w-4" />
              <span>{EMAIL}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#171717]/15 bg-[#f5f2ed] px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] text-[#171717]/80 transition-colors duration-200 hover:border-[#fc8a7d] hover:text-[#171717]"
            >
              {copied ? (
                <>
                  <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#fc8a7d]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="shrink-0 self-center md:self-auto">
          <Image
            src="/contact-avatar.png"
            alt="Pixel art illustration of Yogesh Jamdade waving"
            width={302}
            height={485}
            className="h-auto w-40 select-none sm:w-48 md:w-52"
            style={{ imageRendering: 'pixelated' }}
          />
        </div>
      </div>

      {/* Bottom markers */}
      <div className="relative z-10 mt-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#171717]/35">
        <span>05 / CONTACT</span>
        <span>YJ—005</span>
      </div>
    </section>
  );
}
