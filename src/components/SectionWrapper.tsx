import { type ReactNode } from 'react';
import { motion } from 'motion/react';

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  delay?: number;
}

/**
 * SectionWrapper — Reusable scroll-reveal animation wrapper.
 *
 * Wraps children in a motion.section that fades in and slides up
 * when it enters the viewport. Triggers only once, with a configurable
 * delay for staggering multiple sections.
 */
const SectionWrapper = ({
  children,
  className = '',
  id,
  delay = 0,
}: SectionWrapperProps) => {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {children}
    </motion.section>
  );
};

export default SectionWrapper;
