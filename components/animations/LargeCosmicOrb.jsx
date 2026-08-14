import React, { useMemo, useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function LargeCosmicOrb() {
  const [isMounted, setIsMounted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPrefersReducedMotion(prefersReduced);
  }, []);

  // Generate orbital particles
  const orbitalParticles = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      angle: (i / 12) * 360,
      distance: 150,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 8 + 12,
    }));
  }, []);

  // Generate background stars
  const backgroundStars = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 2,
    }));
  }, []);

  if (!isMounted) return null;

  return (
    <div className="relative w-full h-full flex items-center justify-center py-8">
      <div className="relative w-80 h-80 md:w-96 md:h-96">
        {/* Background glow halo */}
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{
            boxShadow: prefersReducedMotion
              ? "none"
              : [
                  "0 0 80px rgba(59, 130, 246, 0.4)",
                  "0 0 120px rgba(139, 92, 246, 0.6)",
                  "0 0 80px rgba(59, 130, 246, 0.4)",
                ],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Outer atmosphere layer */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: "radial-gradient(circle at 35% 35%, rgba(34, 211, 238, 0.3), transparent 70%)",
          }}
          animate={
            prefersReducedMotion
              ? {}
              : {
                  rotate: 360,
                }
          }
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Main cosmic sphere with gradient */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: "radial-gradient(circle at 40% 40%, #06b6d4, #3b82f6, #8b5cf6, #1e1b4b)",
            boxShadow: "inset -30px -30px 60px rgba(0, 0, 0, 0.4), inset 30px 30px 60px rgba(167, 139, 250, 0.2)",
          }}
          animate={
            prefersReducedMotion
              ? {}
              : {
                  rotate: -360,
                }
          }
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* Shimmer/light highlight */}
          <motion.div
            className="absolute top-0 left-1/4 w-32 h-32 rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(255, 255, 255, 0.3), transparent)",
              filter: "blur(20px)",
            }}
            animate={
              prefersReducedMotion
                ? {}
                : {
                    x: [0, 60, 0],
                    y: [0, 40, 0],
                    opacity: [0.3, 0.6, 0.3],
                  }
            }
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Inner pulsing core */}
          <motion.div
            className="absolute inset-1/4 rounded-full bg-gradient-to-br from-cyan-200 to-blue-400"
            animate={
              prefersReducedMotion
                ? {}
                : {
                    scale: [1, 1.1, 1],
                    opacity: [0.4, 0.6, 0.4],
                  }
            }
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              filter: "blur(4px)",
            }}
          />
        </motion.div>

        {/* Orbiting particles */}
        {orbitalParticles.map((particle) => (
          <motion.div
            key={`orbit-${particle.id}`}
            className="absolute top-1/2 left-1/2"
            animate={
              prefersReducedMotion
                ? {}
                : {
                    rotate: 360,
                  }
            }
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              width: 0,
              height: 0,
              marginTop: -particle.distance,
              marginLeft: -particle.distance,
            }}
          >
            <motion.div
              className="rounded-full bg-gradient-to-r from-cyan-300 to-blue-300"
              style={{
                width: particle.size,
                height: particle.size,
                position: "absolute",
                left: particle.distance,
                top: 0,
                opacity: 0.7,
              }}
              animate={
                prefersReducedMotion
                  ? {}
                  : {
                      opacity: [0.3, 0.8, 0.3],
                    }
              }
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>
        ))}

        {/* Background stars */}
        {backgroundStars.map((star) => (
          <motion.div
            key={`star-${star.id}`}
            className="absolute rounded-full bg-white"
            style={{
              width: star.size,
              height: star.size,
              left: `${star.x}%`,
              top: `${star.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            animate={
              prefersReducedMotion
                ? {}
                : {
                    opacity: [0.3, 1, 0.3],
                  }
            }
            transition={{
              duration: star.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: star.delay,
            }}
          />
        ))}

        {/* Outer ring glow */}
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-transparent"
          style={{
            borderImage: "linear-gradient(45deg, rgba(59, 130, 246, 0.5), rgba(139, 92, 246, 0.3)) 1",
          }}
          animate={
            prefersReducedMotion
              ? {}
              : {
                  boxShadow: [
                    "0 0 30px rgba(59, 130, 246, 0.3)",
                    "0 0 60px rgba(139, 92, 246, 0.5)",
                    "0 0 30px rgba(59, 130, 246, 0.3)",
                  ],
              }
          }
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Ambient glow behind orb */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 w-96 h-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl" />
      </div>
    </div>
  );
}
