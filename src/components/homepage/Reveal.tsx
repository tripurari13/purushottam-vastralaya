/* Shared scroll-reveal wrapper for homepage sections.
   Uses Framer Motion (already in the project) and honours reduced-motion.
*/
"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export const Reveal = ({
  children,
  className,
  delay = 0,
  y = 28,
}: RevealProps) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      data-reveal=""
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.7,
        delay: prefersReducedMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
