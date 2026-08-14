import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * AIOrb: An animated AI-style orb with particles and neural network effect
 * Used in the VoiceIntro component
 */
export default function AIOrb({
  isActive = false,
  size = 80,
  particleCount = 12,
}) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const particles = Array.from({ length: particleCount }).map((_, i) => {
    const angle = (i / particleCount) * Math.PI * 2;
    const distance = size / 2 + 20;
    return {
      id: i,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      angle,
    };
  });

  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* Outer glow layer */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, rgba(168, 85, 247, 0.1) 70%, transparent 100%)",
        }}
        animate={
          isActive
            ? {
                scale: [1, 1.3, 1],
                opacity: [0.6, 1, 0.6],
              }
            : {
                scale: [1, 1.15, 1],
                opacity: [0.4, 0.7, 0.4],
              }
        }
        transition={{
          duration: isActive ? 1.2 : 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Core orb */}
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(circle at 30% 30%, rgba(168, 85, 247, 0.8), rgba(59, 130, 246, 0.6))",
          boxShadow: "inset -2px -2px 8px rgba(0, 0, 0, 0.4), 0 0 24px rgba(168, 85, 247, 0.8)",
        }}
        animate={
          isActive
            ? {
                scale: [0.95, 1.05, 0.95],
              }
            : {
                scale: [0.98, 1.02, 0.98],
              }
        }
        transition={{
          duration: isActive ? 0.8 : 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Neural network particles */}
      {particles.map((particle, idx) => (
        <motion.div
          key={particle.id}
          className="absolute w-1.5 h-1.5 bg-blue-300 rounded-full"
          style={{
            left: `${size / 2 - 3}px`,
            top: `${size / 2 - 3}px`,
          }}
          animate={
            isActive
              ? {
                  x: [0, particle.x * 0.5, particle.x, particle.x * 0.5, 0],
                  y: [0, particle.y * 0.5, particle.y, particle.y * 0.5, 0],
                  opacity: [0, 0.8, 0.4, 0.8, 0],
                }
              : {
                  x: [0, particle.x * 0.3],
                  y: [0, particle.y * 0.3],
                  opacity: [0, 0.4, 0],
                }
          }
          transition={{
            duration: isActive ? 1.5 : 3,
            delay: idx * 0.05,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Orbiting rings */}
      <motion.div
        className="absolute inset-0 rounded-full border border-blue-400/30"
        animate={{
          rotate: isActive ? 360 : 180,
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          rotate: {
            duration: isActive ? 8 : 16,
            repeat: Infinity,
            ease: "linear",
          },
          opacity: {
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      />

      <motion.div
        className="absolute inset-1 rounded-full border border-purple-400/20"
        animate={{
          rotate: isActive ? -180 : -90,
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          rotate: {
            duration: isActive ? 12 : 20,
            repeat: Infinity,
            ease: "linear",
          },
          opacity: {
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      />
    </div>
  );
}
