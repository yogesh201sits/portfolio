'use client';

import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import { EASE_EDITORIAL } from "./HomeMotion";

interface SocialItem {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: React.ReactNode;
}

const SOCIAL_LINKS: SocialItem[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@yogesh201sits",
    href: "https://github.com/yogesh201sits",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    ),
  },
  {
    id: "leetcode",
    label: "LeetCode",
    handle: "@yogesh_jamdade",
    href: "https://leetcode.com/u/yogesh_jamdade/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0Zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382h-10.173Z" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "yogesh-jamdade",
    href: "https://www.linkedin.com/in/yogesh-jamdade-60861a291",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
  {
    id: "resume",
    label: "Resume",
    handle: "View CV",
    href: "https://drive.google.com/file/d/1ZGEkuyCVDOGWgLb4AgC3-otE-hf4HTEB/view",
    icon: <FileText aria-hidden="true" className="h-5 w-5" />,
  },
];

export default function SocialLinks() {
  return (
    <motion.nav
      aria-label="Social profiles"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.07,
            delayChildren: 0.24,
          },
        },
      }}
      className="flex w-full flex-col gap-3 md:w-auto md:min-w-[300px] lg:min-w-[340px]"
    >
      <motion.span
        variants={{
          hidden: { opacity: 0, y: 10 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: EASE_EDITORIAL },
          },
        }}
        className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#171717]/45"
      >
        Profiles
      </motion.span>
      <ul className="flex flex-col gap-2.5 sm:gap-3">
        {SOCIAL_LINKS.map((item) => (
          <motion.li
            key={item.id}
            variants={{
              hidden: { opacity: 0, x: 18 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.55, ease: EASE_EDITORIAL },
              },
            }}
          >
            <motion.a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-[#171717]/12 bg-[#f0ece6]/75 px-4 py-3.5 text-[#171717] backdrop-blur-md transition-colors duration-200 hover:border-[#fc8a7d] hover:bg-[#f0ece6]/95 sm:px-5 sm:py-4"
            >
              <span className="flex items-center gap-3.5 sm:gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#171717]/10 bg-[#171717]/[0.03] text-[#171717]/80 transition-colors duration-200 group-hover:border-[#fc8a7d]/40 group-hover:bg-[#fc8a7d]/15 group-hover:text-[#171717] sm:h-11 sm:w-11">
                  {item.icon}
                </span>
                <span className="flex flex-col">
                  <span className="text-base font-medium tracking-[-0.015em] sm:text-[17px]">
                    {item.label}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.06em] text-[#171717]/50 sm:text-xs">
                    {item.handle}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#171717]/40 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#fc8a7d] sm:h-5 sm:w-5" />
            </motion.a>
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  );
}
