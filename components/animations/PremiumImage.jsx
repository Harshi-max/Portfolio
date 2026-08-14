import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function PremiumImage() {
  const [isMounted, setIsMounted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPrefersReducedMotion(prefersReduced);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Outer glow halo */}
      <motion.div
        className="absolute -inset-12 rounded-3xl"
        animate={
          prefersReducedMotion
            ? {}
            : {
                boxShadow: [
                  "0 0 60px rgba(59, 130, 246, 0.3)",
                  "0 0 100px rgba(139, 92, 246, 0.5)",
                  "0 0 60px rgba(59, 130, 246, 0.3)",
                ],
              }
        }
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Depth glow layer */}
      <motion.div
        className="absolute -inset-8 rounded-3xl"
        style={{
          background: "radial-gradient(circle at 30% 30%, rgba(59, 130, 246, 0.2), transparent 70%)",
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

      {/* Main image container */}
      <motion.div
        className="relative overflow-hidden rounded-3xl aspect-square glass-2 border border-slate-700/50"
        animate={
          prefersReducedMotion
            ? {}
            : {
                y: [0, -12, 0],
              }
        }
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Image with overlay */}
        <div className="relative w-full h-full">
          <img
            src="/ai-female-avatar.png"
            alt="AI Avatar"
            className="w-full h-full object-cover"
          />

          {/* Subtle overlay gradient for depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900/20" />

          {/* Light shimmer across image */}
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%)",
              backgroundSize: "200% 200%",
            }}
            animate={
              prefersReducedMotion
                ? {}
                : {
                    backgroundPosition: ["200% 200%", "-200% -200%"],
                  }
            }
            transition={{
              duration: 3,
              ease: "easeInOut",
              repeat: Infinity,
            }}
          />
        </div>

        {/* Inner glowing border */}
        <div className="absolute inset-0 rounded-3xl border border-cyan-400/30" />
      </motion.div>

      {/* Subtle particles around image */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 rounded-full bg-cyan-400"
          style={{
            left: `${20 + i * 15}%`,
            top: `${10 + (i % 2) * 80}%`,
            opacity: 0.6,
          }}
          animate={
            prefersReducedMotion
              ? {}
              : {
                  y: [0, -20, 0],
                  opacity: [0.3, 0.8, 0.3],
                  x: [0, 10, 0],
                }
          }
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.2,
          }}
        />
      ))}

      {/* Corner accent lights */}
      {[
        { top: "-20px", left: "-20px" },
        { top: "-20px", right: "-20px" },
        { bottom: "-20px", left: "-20px" },
        { bottom: "-20px", right: "-20px" },
      ].map((pos, i) => (
        <motion.div
          key={`accent-${i}`}
          className="absolute w-8 h-8 rounded-full"
          style={{
            ...pos,
            background:
              i % 2 === 0
                ? "radial-gradient(circle, rgba(59, 130, 246, 0.3), transparent)"
                : "radial-gradient(circle, rgba(139, 92, 246, 0.3), transparent)",
            filter: "blur(8px)",
          }}
          animate={
            prefersReducedMotion
              ? {}
              : {
                  opacity: [0.2, 0.5, 0.2],
                  scale: [1, 1.2, 1],
                }
          }
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}
    </div>
  );
}
