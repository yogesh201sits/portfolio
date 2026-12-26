'use client';

import type { ReactNode } from 'react';
import {
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from 'framer-motion';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const VIEWPORT_ONCE = {
  once: true,
  amount: 'some',
} as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-[#fc8a7d]"
      style={{ scaleX }}
    />
  );
}

interface RevealLineProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/** Masked vertical slide-up reveal for above-the-fold display headings. */
export function HeroMaskedLine({
  children,
  delay = 0,
  className = '',
}: RevealLineProps) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '108%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: 0.8,
          delay,
          ease: EASE_EDITORIAL,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface MountFadeProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
}

/** Immediate mount reveal for above-the-fold hero elements. */
export function MountFade({
  children,
  delay = 0,
  y = 18,
  x = 0,
  duration = 0.65,
  className,
  ...rest
}: MountFadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{
        duration,
        delay,
        ease: EASE_EDITORIAL,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface FadeInViewProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
  amount?: 'some' | 'all' | number;
}

/** Scroll-triggered reveal that animates once when entering the viewport. */
export function FadeInView({
  children,
  delay = 0,
  y = 22,
  x = 0,
  duration = 0.65,
  amount = 'some',
  className,
  ...rest
}: FadeInViewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration,
        delay,
        ease: EASE_EDITORIAL,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  stagger?: number;
  delayChildren?: number;
  immediate?: boolean;
}

/** Parent container that staggers its StaggerItem children. */
export function StaggerGroup({
  children,
  stagger = 0.08,
  delayChildren = 0.05,
  immediate = false,
  className,
  ...rest
}: StaggerGroupProps) {
  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={variants}
        className={className}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={variants}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  y?: number;
  x?: number;
  duration?: number;
}

export function StaggerItem({
  children,
  y = 20,
  x = 0,
  duration = 0.6,
  className,
  ...rest
}: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y, x },
        visible: {
          opacity: 1,
          y: 0,
          x: 0,
          transition: {
            duration,
            ease: EASE_EDITORIAL,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface MotionRowProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/** Table row wrapper for staggered scroll-in reveals inside Education table. */
export function MotionTableRow({
  children,
  delay = 0,
  className = '',
}: MotionRowProps) {
  return (
    <motion.tr
      data-slot="table-row"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.5,
        delay,
        ease: EASE_EDITORIAL,
      }}
      className={`border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted ${className}`}
    >
      {children}
    </motion.tr>
  );
}

interface AmbientFloatProps {
  children: ReactNode;
  distance?: number;
  duration?: number;
  delay?: number;
  rotate?: number;
  className?: string;
}

/** Subtle looping ambient float for decorative elements and avatars. */
export function AmbientFloat({
  children,
  distance = 8,
  duration = 6,
  delay = 0,
  rotate = 0,
  className,
}: AmbientFloatProps) {
  return (
    <motion.div
      animate={{
        y: [0, -distance, 0],
        ...(rotate ? { rotate: [0, rotate, 0] } : {}),
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
