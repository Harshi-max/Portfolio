import React, { useMemo, useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * ParticleField: Creates a field of floating particles with optional interactions
 * Optimized for performance with limited particles and CSS transforms
 */
export default function ParticleField({
  count = 30,
  type = "stars", // stars, dots, waves
  className = "",
  onlyOnDesktop = false
}) {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    // Check if we should render particles based on screen size and reduced motion preference
    const checkMotion = () => {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isLargeScreen = window.innerWidth >= 768;
      setIsDesktop(!prefersReducedMotion && isLargeScreen);
    };

    checkMotion();
    window.addEventListener("resize", checkMotion);
    return () => window.removeEventListener("resize", checkMotion);
  }, []);

  // Generate particles with fixed seed for consistency
  const particles = useMemo(() => {
    if (!isDesktop || onlyOnDesktop && !isDesktop) return [];

    return Array.from({ length: count }).map((_, i) => {
      const size = Math.random() * 3 + 1;
      const duration = 8 + Math.random() * 12;
      const delay = Math.random() * 2;
      const startX = Math.random() * 100;
      const startY = Math.random() * 100;
      const endX = startX + (Math.random() - 0.5) * 60;
      const endY = startY + (Math.random() - 0.5) * 80;

      return {
        id: i,
        size,
        duration,
        delay,
        startX,
        startY,
        endX,
        endY,
        opacity: Math.random() * 0.6 + 0.2,
      };
    });
  }, [count, isDesktop, onlyOnDesktop]);

  if (!isDesktop) return null;

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute"
          style={{
            left: `${particle.startX}%`,
            top: `${particle.startY}%`,
          }}
          animate={{
            x: particle.endX - particle.startX,
            y: particle.endY - particle.startY,
            opacity: [particle.opacity, particle.opacity * 0.3, particle.opacity],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <div
            className={`rounded-full ${
              type === "stars"
                ? "bg-blue-300/60 blur-0.5"
                : "bg-purple-400/50 blur-1"
            }`}
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              boxShadow:
                type === "stars"
                  ? `0 0 ${particle.size * 2}px rgba(96, 165, 250, 0.8)`
                  : `0 0 ${particle.size * 3}px rgba(168, 85, 247, 0.6)`,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
