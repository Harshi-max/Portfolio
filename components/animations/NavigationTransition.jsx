import React, { createContext, useContext, useState } from "react";

const NavigationTransitionContext = createContext();

export function NavigationTransitionProvider({ children }) {
  const [activeTransition, setActiveTransition] = useState(null);

  return (
    <NavigationTransitionContext.Provider value={{ activeTransition, setActiveTransition }}>
      {children}
    </NavigationTransitionContext.Provider>
  );
}

export function useNavigationTransition() {
  return useContext(NavigationTransitionContext);
}

/**
 * Transition effects for each section
 * Each section gets a unique visual effect when navigated to from the header
 */
export const transitionEffects = {
  home: {
    name: "Cosmic Entrance",
    description: "Stars appear and background illuminates",
    particles: "radial",
    backgroundColor: "from-slate-900 via-blue-900/30",
    duration: 1.2,
  },
  about: {
    name: "Planet Formation",
    description: "Particles converge and cosmic orb appears",
    particles: "convergence",
    backgroundColor: "from-blue-900 via-purple-900/30",
    duration: 1.4,
  },
  skills: {
    name: "Neural Network Activation",
    description: "Nodes connect with glowing lines",
    particles: "network",
    backgroundColor: "from-slate-900 via-cyan-900/30",
    duration: 1.3,
  },
  projects: {
    name: "Data Universe",
    description: "Particles move rapidly, cards emerge as modules",
    particles: "streaming",
    backgroundColor: "from-purple-900 via-slate-900/30",
    duration: 1.2,
  },
  opensource: {
    name: "Orbital Timeline",
    description: "Glowing path draws itself with milestone nodes",
    particles: "orbital",
    backgroundColor: "from-indigo-900 via-slate-900/30",
    duration: 1.3,
  },
  experience: {
    name: "Orbital Timeline",
    description: "Timeline illuminates sequentially",
    particles: "orbital",
    backgroundColor: "from-emerald-900 via-slate-900/30",
    duration: 1.3,
  },
  contact: {
    name: "Signal Transmission",
    description: "Waves expand outward from center",
    particles: "radial-waves",
    backgroundColor: "from-cyan-900 via-slate-900/30",
    duration: 1.2,
  },
};

/**
 * Particle animation variants for Framer Motion
 */
export const sectionAnimationVariants = {
  // Home: Cosmic entrance with radial expansion
  home: {
    background: {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.8 } },
    },
    content: {
      initial: { opacity: 0, y: 40 },
      animate: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, delay: 0.3 },
      },
    },
  },

  // About: Planet/universe formation
  about: {
    background: {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 1 } },
    },
    content: {
      initial: { opacity: 0, scale: 0.8 },
      animate: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.9, delay: 0.4, type: "spring", stiffness: 100 },
      },
    },
  },

  // Skills: Neural network activation
  skills: {
    background: {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.8 } },
    },
    content: {
      initial: { opacity: 0, x: -50 },
      animate: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.8, delay: 0.3, staggerChildren: 0.1 },
      },
    },
  },

  // Projects: Data universe
  projects: {
    background: {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.8 } },
    },
    content: {
      initial: { opacity: 0, y: 60 },
      animate: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, delay: 0.3, staggerChildren: 0.08 },
      },
    },
  },

  // Contact: Signal transmission
  contact: {
    background: {
      initial: { opacity: 0 },
      animate: { opacity: 1, transition: { duration: 0.9 } },
    },
    content: {
      initial: { opacity: 0, scale: 0.9 },
      animate: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.8, delay: 0.4 },
      },
    },
  },
};

/**
 * Get animation variant for a section
 */
export function getSectionAnimationVariant(sectionId) {
  return (
    sectionAnimationVariants[sectionId] || {
      background: { initial: { opacity: 0 }, animate: { opacity: 1 } },
      content: { initial: { opacity: 0 }, animate: { opacity: 1 } },
    }
  );
}
