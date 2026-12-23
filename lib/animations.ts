export const NCSAnimations = {
  staggerContainer: {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05
      }
    }
  },
  fastStaggerContainer: {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.05
      }
    }
  },
  slideUpItem: {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as any, stiffness: 300, damping: 24 } }
  },
  slideRightItem: {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { type: 'spring' as any, stiffness: 300, damping: 24 } }
  },
  slideDownItem: {
    hidden: { opacity: 0, y: -20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring' as any, stiffness: 300, damping: 24 } }
  },
  scaleItem: {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1, transition: { type: 'spring' as any, stiffness: 300, damping: 24 } }
  },
  slideInRightContainer: {
    hidden: { opacity: 0, x: 50 },
    show: {
      opacity: 1,
      x: 0,
      transition: {
        type: 'spring' as any,
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.05
      }
    },
    exit: { opacity: 0, x: 50, transition: { duration: 0.2 } }
  },
  popIn: {
    hidden: { opacity: 0, scale: 0.5 },
    show: { opacity: 1, scale: 1, transition: { type: 'spring' as any, stiffness: 300, damping: 20 } },
    exit: { opacity: 0, scale: 0.5 }
  },
  modalOverlay: {
    hidden: { opacity: 0 },
    show: { opacity: 1 },
    exit: { opacity: 0 }
  },
  modalContent: {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring' as any, stiffness: 300, damping: 30 } },
    exit: { opacity: 0, scale: 0.95, y: 20 }
  },
  panel: {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as any, stiffness: 300, damping: 25 } },
    exit: { opacity: 0, y: 20, scale: 0.9 }
  },
  fade: {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.2 } },
    exit: { opacity: 0, transition: { duration: 0.15 } }
  },
  blurFade: {
    hidden: { opacity: 0, y: 8, filter: 'blur(4px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.28, ease: 'easeOut' as any } },
    exit: { opacity: 0, y: -6, filter: 'blur(4px)', transition: { duration: 0.18 } }
  },
  elasticSnap: {
    hidden: { opacity: 0, scale: 0.75 },
    show: { opacity: 1, scale: 1, transition: { type: 'spring' as any, stiffness: 450, damping: 18 } },
    exit: { opacity: 0, scale: 0.85, transition: { duration: 0.12 } }
  },
  toastSlide: {
    hidden: { opacity: 0, y: -16, scale: 0.96 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as any, stiffness: 380, damping: 26 } },
    exit: { opacity: 0, y: -12, scale: 0.96, transition: { duration: 0.16 } }
  },
  drawerLeft: {
    hidden: { x: '-100%', opacity: 0 },
    show: { x: 0, opacity: 1, transition: { type: 'spring' as any, stiffness: 320, damping: 32 } },
    exit: { x: '-100%', opacity: 0, transition: { duration: 0.2 } }
  },
  drawerRight: {
    hidden: { x: '100%', opacity: 0 },
    show: { x: 0, opacity: 1, transition: { type: 'spring' as any, stiffness: 320, damping: 32 } },
    exit: { x: '100%', opacity: 0, transition: { duration: 0.2 } }
  }
};
