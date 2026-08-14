import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [isClient, setIsClient] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorScale, setCursorScale] = useState(1);
  const [cursorGlow, setCursorGlow] = useState(0.5);
  const [isHovering, setIsHovering] = useState(false);
  const [trails, setTrails] = useState([]);
  const trailCounterRef = useRef(0);

  useEffect(() => {
    setIsClient(true);
    
    // Check if reduced motion is preferred
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Add trail particles
      if (Math.random() > 0.7) {
        const trailId = trailCounterRef.current++;
        const newTrail = {
          id: trailId,
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 3 + 1,
        };

        setTrails((prev) => [...prev, newTrail].slice(-15)); // Keep only last 15 trails
      }
    };

    const handleMouseOver = (e) => {
      const element = e.target;
      
      // Check if hovering over interactive elements
      if (
        element.tagName === "BUTTON" ||
        element.tagName === "A" ||
        element.closest("button") ||
        element.closest("a") ||
        element.closest("[role='button']")
      ) {
        setCursorScale(1.6);
        setCursorGlow(1);
        setIsHovering(true);
      } else {
        setCursorScale(1);
        setCursorGlow(0.5);
        setIsHovering(false);
      }
    };

    const handleMouseLeave = () => {
      setCursorScale(1);
      setCursorGlow(0.5);
      setIsHovering(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);

    // Hide default cursor
    document.body.style.cursor = "none";

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.body.style.cursor = "auto";
    };
  }, []);

  if (!isClient) return null;

  return (
    <>
      {/* Main cursor */}
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
      >
        {/* Outer glow */}
        <div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-400"
          style={{
            width: 16 * cursorScale,
            height: 16 * cursorScale,
            opacity: 0.3 * cursorGlow,
            filter: `blur(${8 * cursorGlow}px)`,
            transform: "translate(-50%, -50%)",
            left: "50%",
            top: "50%",
          }}
        />

        {/* Core glow */}
        <div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-300 to-blue-400"
          style={{
            width: 12 * cursorScale,
            height: 12 * cursorScale,
            opacity: 0.6 * cursorGlow,
            filter: `blur(${4 * cursorGlow}px)`,
            transform: "translate(-50%, -50%)",
            left: "50%",
            top: "50%",
            boxShadow: `0 0 ${12 * cursorGlow}px rgba(34, 211, 238, ${0.8 * cursorGlow})`,
          }}
        />

        {/* Inner dot */}
        <div
          className="absolute rounded-full bg-white"
          style={{
            width: 4 * cursorScale,
            height: 4 * cursorScale,
            opacity: 0.9 * cursorGlow,
            transform: "translate(-50%, -50%)",
            left: "50%",
            top: "50%",
          }}
        />
      </motion.div>

      {/* Cursor trails */}
      {trails.map((trail) => (
        <motion.div
          key={trail.id}
          className="fixed pointer-events-none rounded-full bg-gradient-to-r from-blue-400 to-cyan-300"
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            left: trail.x,
            top: trail.y,
            width: trail.size,
            height: trail.size,
            filter: "blur(0.5px)",
            zIndex: 9998,
          }}
        />
      ))}

      {/* Orbital particles around cursor on hover */}
      {isHovering && (
        <>
          {[0, 120, 240].map((angle) => (
            <motion.div
              key={`orbit-${angle}`}
              className="fixed pointer-events-none"
              animate={{
                x: mousePosition.x + Math.cos((angle * Math.PI) / 180) * 20 - 2,
                y: mousePosition.y + Math.sin((angle * Math.PI) / 180) * 20 - 2,
                rotate: angle,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
            >
              <div
                className="rounded-full bg-purple-400"
                style={{
                  width: 4,
                  height: 4,
                  opacity: 0.6,
                  filter: "blur(0.5px)",
                }}
              />
            </motion.div>
          ))}
        </>
      )}
    </>
  );
}
