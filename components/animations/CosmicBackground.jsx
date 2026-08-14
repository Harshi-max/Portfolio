import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * CosmicBackground: Creates a subtle cosmic atmosphere with stars and gradients
 * Deep space aesthetic with astronomy theme
 */
export default function CosmicBackground({
  variant = "default", // default, blue, purple, deep
  showStars = true,
  className = "",
}) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const variants = {
    default: "from-slate-900/50 via-blue-900/30 to-slate-900/50",
    blue: "from-slate-900/60 via-cyan-900/40 to-slate-900/60",
    purple: "from-slate-900/60 via-purple-900/40 to-slate-900/60",
    deep: "from-slate-950/80 via-indigo-950/50 to-slate-950/80",
  };

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Gradient base */}
      <div className={`absolute inset-0 bg-gradient-to-br ${variants[variant]}`} />

      {/* Radial glow points */}
      <motion.div
        className="absolute inset-0"
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
          style={{ filter: "blur(80px)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          style={{ filter: "blur(80px)" }}
        />
      </motion.div>

      {/* Subtle stars pattern */}
      {showStars && (
        <div className="absolute inset-0">
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-200/40 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 4,
                delay: Math.random() * 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {/* Orbital lines (very subtle) */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="orbitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Subtle orbital circles */}
        <circle cx="500" cy="500" r="300" fill="none" stroke="url(#orbitGradient)" strokeWidth="1" />
        <circle cx="500" cy="500" r="450" fill="none" stroke="url(#orbitGradient)" strokeWidth="0.5" />
      </svg>
    </div>
  );
}
