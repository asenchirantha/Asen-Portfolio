'use client';

import { m, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
};

export default function ScrollReveal({
  children,
  className,
  delay = 0,
  distance = 24
}: ScrollRevealProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div className={className}>
      <m.div
        initial={reducedMotion ? false : { opacity: 0, y: distance }}
        whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </m.div>
    </div>
  );
}
