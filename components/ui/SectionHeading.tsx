import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';
import { usePerformance } from '../../context/PerformanceContext';

interface SectionHeadingProps {
  /** Handwritten "chapter" line above the title; empty hides it */
  pretitle: string;
  title: string;
  dark?: boolean;
}

// Each section opens like a page in a scrapbook: a handwritten chapter note,
// then the title chip gets taped down as it scrolls into view.
export const SectionHeading: React.FC<SectionHeadingProps> = ({ pretitle, title }) => {
  const { theme } = useTheme();
  const { ecoMode } = usePerformance();
  const still = useReducedMotion() || ecoMode;

  return (
    <motion.div
      initial={still ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="mb-14 sm:mb-20 flex flex-col items-center text-center relative pt-8"
    >
      {pretitle && (
        <motion.p
          initial={still ? false : { opacity: 0, x: -10, rotate: -6 }}
          whileInView={{ opacity: 1, x: 0, rotate: -3 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-handwriting text-clay text-lg sm:text-xl leading-none mb-4 select-none"
        >
          {pretitle}
        </motion.p>
      )}

      {/* Small taped paper badge holding the title */}
      <div className="relative inline-block mb-4">
        {/* The tape lands on the chip as the heading scrolls in */}
        <motion.div
          initial={still ? false : { opacity: 0, scale: 1.35, y: -14 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.25 }}
          className="absolute inset-x-0 top-0 h-0 z-20"
        >
          <div className={`tape tape-sm ${theme === 'dark' ? 'tape-dark' : ''}`}></div>
        </motion.div>

        <div className="section-head-chip mt-2">
          <h2 className="font-sans text-xl sm:text-2xl md:text-3xl font-extrabold text-ink tracking-tight">
            {title}
          </h2>
        </div>
      </div>
    </motion.div>
  );
};

export default SectionHeading;
