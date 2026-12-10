'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import { colors } from '../styles/designSystem';

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="scroll-progress-bar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '3px',
        backgroundColor: colors.accent.gold,
        transformOrigin: '0%',
        scaleX,
        zIndex: 9999,
        boxShadow: `0 0 10px ${colors.accent.gold}`,
      }}
    />
  );
}

export default ScrollProgressBar;
