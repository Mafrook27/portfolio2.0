import React from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { usePerformance } from '../../context/PerformanceContext';

// A thin strip of washi tape along the top that fills as you read down the page.
export const ScrollProgress: React.FC = () => {
  const { ecoMode } = usePerformance();
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });

  if (ecoMode || reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="scroll-tape fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] pointer-events-none"
      style={{ scaleX }}
    />
  );
};

export default ScrollProgress;
