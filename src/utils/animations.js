/**
 * Framer Motion Animation Variants Library
 * Reusable animation configurations for consistent motion design
 */

// Check for reduced motion preference
const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Helper to conditionally apply animations
const withReducedMotion = (variants) => {
  if (prefersReducedMotion()) {
    // Return simplified variants for reduced motion
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    };
  }
  return variants;
};

// ========================================
// PAGE ENTRANCE ANIMATIONS
// ========================================

export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: { 
    opacity: 0, 
    y: -20,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.6, 1],
    },
  },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { 
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    },
  },
  exit: { 
    opacity: 0,
    transition: {
      duration: 0.3,
      ease: 'easeIn',
    },
  },
};

export const slideInFromLeft = {
  initial: { opacity: 0, x: -50 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: { 
    opacity: 0, 
    x: -50,
    transition: {
      duration: 0.3,
    },
  },
};

export const slideInFromRight = {
  initial: { opacity: 0, x: 50 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: { 
    opacity: 0, 
    x: 50,
    transition: {
      duration: 0.3,
    },
  },
};

export const slideInFromTop = {
  initial: { opacity: 0, y: -50 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: { 
    opacity: 0, 
    y: -50,
    transition: {
      duration: 0.3,
    },
  },
};

export const slideInFromBottom = {
  initial: { opacity: 0, y: 50 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: { 
    opacity: 0, 
    y: 50,
    transition: {
      duration: 0.3,
    },
  },
};

// ========================================
// SECTION REVEAL ANIMATIONS (Scroll-based)
// ========================================

export const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  viewport: { once: true, amount: 0.2 },
};

export const fadeUpSlow = {
  initial: { opacity: 0, y: 60 },
  whileInView: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  viewport: { once: true, amount: 0.2 },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  viewport: { once: true, amount: 0.2 },
};

// ========================================
// STAGGERED CONTAINER AND CHILDREN
// ========================================

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export const staggerContainerFast = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

export const staggerContainerSlow = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

export const staggerItemScale = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

// ========================================
// BUTTON HOVER AND TAP INTERACTIONS
// ========================================

export const buttonHover = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.05,
    transition: {
      duration: 0.2,
      ease: 'easeOut',
    },
  },
  tap: { 
    scale: 0.95,
    transition: {
      duration: 0.1,
      ease: 'easeIn',
    },
  },
};

export const buttonHoverSubtle = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.02,
    transition: {
      duration: 0.2,
      ease: 'easeOut',
    },
  },
  tap: { 
    scale: 0.98,
    transition: {
      duration: 0.1,
      ease: 'easeIn',
    },
  },
};

export const buttonHoverGlow = {
  rest: { scale: 1, boxShadow: '0 0 0 rgba(255, 215, 0, 0)' },
  hover: { 
    scale: 1.05,
    boxShadow: '0 10px 25px rgba(255, 215, 0, 0.3)',
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
  tap: { 
    scale: 0.95,
    transition: {
      duration: 0.1,
    },
  },
};

export const iconHover = {
  rest: { rotate: 0, scale: 1 },
  hover: { 
    rotate: 5,
    scale: 1.1,
    transition: {
      duration: 0.2,
      ease: 'easeOut',
    },
  },
};

// ========================================
// CARD HOVER EFFECTS
// ========================================

export const cardHover = {
  rest: { 
    y: 0,
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
  hover: { 
    y: -8,
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.15)',
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

export const cardHoverSubtle = {
  rest: { 
    scale: 1,
    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
  },
  hover: { 
    scale: 1.02,
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

export const cardHoverScale = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.05,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

export const imageHover = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.1,
    transition: {
      duration: 0.4,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

// ========================================
// MODAL AND DROPDOWN TRANSITIONS
// ========================================

export const modalBackdrop = {
  initial: { opacity: 0 },
  animate: { 
    opacity: 1,
    transition: {
      duration: 0.2,
      ease: 'easeOut',
    },
  },
  exit: { 
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: 'easeIn',
    },
  },
};

export const modalContent = {
  initial: { opacity: 0, scale: 0.9, y: 20 },
  animate: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: { 
    opacity: 0, 
    scale: 0.9, 
    y: 20,
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 0.6, 1],
    },
  },
};

export const dropdownMenu = {
  initial: { opacity: 0, y: -10, scale: 0.95 },
  animate: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: { 
    opacity: 0, 
    y: -10, 
    scale: 0.95,
    transition: {
      duration: 0.15,
      ease: [0.4, 0, 0.6, 1],
    },
  },
};

export const mobileMenu = {
  initial: { opacity: 0, x: '100%' },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  exit: { 
    opacity: 0, 
    x: '100%',
    transition: {
      duration: 0.25,
      ease: [0.4, 0, 0.6, 1],
    },
  },
};

export const mobileMenuOverlay = {
  initial: { opacity: 0 },
  animate: { 
    opacity: 1,
    transition: {
      duration: 0.3,
    },
  },
  exit: { 
    opacity: 0,
    transition: {
      duration: 0.25,
    },
  },
};

// ========================================
// SPECIAL EFFECTS
// ========================================

export const pulseGlow = {
  initial: { 
    boxShadow: '0 0 0 0 rgba(255, 215, 0, 0.7)',
  },
  animate: {
    boxShadow: [
      '0 0 0 0 rgba(255, 215, 0, 0.7)',
      '0 0 0 20px rgba(255, 215, 0, 0)',
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeOut',
    },
  },
};

export const floatingAnimation = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

export const rotateIn = {
  initial: { opacity: 0, rotate: -180, scale: 0 },
  animate: { 
    opacity: 1, 
    rotate: 0, 
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

// ========================================
// CINEMATIC EFFECTS
// ========================================

export const parallaxFloat = {
  animate: {
    y: [0, -20, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

export const spotlightHover = {
  rest: {
    '--mouse-x': '50%',
    '--mouse-y': '50%',
  },
  hover: {
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    },
  },
};

export const tilt3D = {
  rest: { 
    rotateX: 0,
    rotateY: 0,
    scale: 1,
  },
  hover: { 
    rotateX: 5,
    rotateY: 5,
    scale: 1.02,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

export const roadAnimation = {
  animate: {
    backgroundPosition: ['0% 0%', '100% 0%'],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'linear',
    },
  },
};

// ========================================
// EXPORT ALL WITH REDUCED MOTION SUPPORT
// ========================================

export const getAnimationVariants = (variantName) => {
  const variants = {
    pageTransition,
    fadeIn,
    slideInFromLeft,
    slideInFromRight,
    slideInFromTop,
    slideInFromBottom,
    fadeUp,
    fadeUpSlow,
    scaleIn,
    staggerContainer,
    staggerContainerFast,
    staggerContainerSlow,
    staggerItem,
    staggerItemScale,
    buttonHover,
    buttonHoverSubtle,
    buttonHoverGlow,
    iconHover,
    cardHover,
    cardHoverSubtle,
    cardHoverScale,
    imageHover,
    modalBackdrop,
    modalContent,
    dropdownMenu,
    mobileMenu,
    mobileMenuOverlay,
    pulseGlow,
    floatingAnimation,
    rotateIn,
    parallaxFloat,
    spotlightHover,
    tilt3D,
    roadAnimation,
  };

  return withReducedMotion(variants[variantName] || fadeIn);
};

export default {
  pageTransition,
  fadeIn,
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
  slideInFromBottom,
  fadeUp,
  fadeUpSlow,
  scaleIn,
  staggerContainer,
  staggerContainerFast,
  staggerContainerSlow,
  staggerItem,
  staggerItemScale,
  buttonHover,
  buttonHoverSubtle,
  buttonHoverGlow,
  iconHover,
  cardHover,
  cardHoverSubtle,
  cardHoverScale,
  imageHover,
  modalBackdrop,
  modalContent,
  dropdownMenu,
  mobileMenu,
  mobileMenuOverlay,
  pulseGlow,
  floatingAnimation,
  rotateIn,
  parallaxFloat,
  spotlightHover,
  tilt3D,
  roadAnimation,
  getAnimationVariants,
};
