import React, { useMemo, useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * ConstellationEffect: Creates constellation-like animated star formations
 * Used in the About section for a premium astronomical effect
 */
export default function ConstellationEffect({
  nodeCount = 12,
  showLines = true,
}) {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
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

  // Generate nodes in a circular pattern
  const nodes = useMemo(() => {
    return Array.from({ length: nodeCount }).map((_, i) => {
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 40 + Math.random() * 20; // Vary radius slightly
      return {
        id: i,
        x: 50 + Math.cos(angle) * radius,
        y: 50 + Math.sin(angle) * radius,
        delay: i * 0.08,
      };
    });
  }, [nodeCount]);

  if (!isDesktop) return null;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* SVG for constellation lines */}
      {showLines && (
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient
              id="constellationGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Draw lines between consecutive nodes */}
          {nodes.map((node, i) => {
            const nextNode = nodes[(i + 1) % nodes.length];
            return (
              <motion.line
                key={`line-${i}`}
                x1={node.x}
                y1={node.y}
                x2={nextNode.x}
                y2={nextNode.y}
                stroke="url(#constellationGradient)"
                strokeWidth="0.5"
                initial={{ strokeDasharray: "100", strokeDashoffset: 100 }}
                whileInView={{
                  strokeDashoffset: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.5,
                  delay: node.delay,
                  ease: "easeOut",
                }}
              />
            );
          })}
        </svg>
      )}

      {/* Animated nodes */}
      {nodes.map((node) => (
        <motion.div
          key={node.id}
          className="absolute w-2 h-2"
          style={{
            left: `${node.x}%`,
            top: `${node.y}%`,
            transform: "translate(-50%, -50%)",
          }}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: node.delay,
            ease: "easeOut",
          }}
        >
          {/* Node core */}
          <div
            className="absolute inset-0 rounded-full bg-blue-300"
            style={{
              width: "8px",
              height: "8px",
              transform: "translate(-50%, -50%)",
              left: "50%",
              top: "50%",
              boxShadow: "0 0 12px rgba(147, 197, 253, 0.8)",
            }}
          />

          {/* Node pulse */}
          <motion.div
            className="absolute inset-0 rounded-full border border-blue-400"
            style={{
              width: "8px",
              height: "8px",
              transform: "translate(-50%, -50%)",
              left: "50%",
              top: "50%",
            }}
            animate={{
              scale: [1, 2.5, 1],
              opacity: [0.8, 0, 0.8],
            }}
            transition={{
              duration: 2.5 + Math.random() * 1.5,
              delay: node.delay,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        </motion.div>
      ))}

      {/* Central glow point (optional) */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-24 h-24"
        style={{
          transform: "translate(-50%, -50%)",
        }}
        animate={{
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div
          className="w-full h-full rounded-full bg-purple-500/30"
          style={{
            filter: "blur(20px)",
          }}
        />
      </motion.div>
    </div>
  );
}
