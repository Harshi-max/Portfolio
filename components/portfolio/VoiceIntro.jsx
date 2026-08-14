import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, Square, Mic } from "lucide-react";
import AIOrb from "../animations/AIOrb";
import ParticleField from "../animations/ParticleField";

/**
 * VoiceIntro: Premium AI voice introduction widget
 * Desktop: Fixed on left side with full experience
 * Mobile: Compact floating button bottom-right
 */
export default function VoiceIntro() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hasIntroduced, setHasIntroduced] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const audioRef = useRef(null);

  // Detect mobile and manage hint display
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    // Only show hint on desktop
    if (!isMobile) {
      const t = setTimeout(() => setShowHint(true), 2500);
      const t2 = setTimeout(() => setShowHint(false), 7500);
      return () => {
        clearTimeout(t);
        clearTimeout(t2);
      };
    }

    return () => window.removeEventListener("resize", checkMobile);
  }, [isMobile]);

  const startIntro = async () => {
    if (!audioRef.current) return;
    setShowHint(false);
    try {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(true);
      setHasIntroduced(true);
      await audioRef.current.play();
    } catch (error) {
      console.error("Audio playback failed:", error);
      setIsPlaying(false);
    }
  };

  const stopIntro = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setIsPlaying(false);
  };

  const handleAudioEnd = () => setIsPlaying(false);

  const toggle = () => {
    if (isPlaying) {
      stopIntro();
    } else {
      startIntro();
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/harshitha-intro.mp3"
        preload="auto"
        onEnded={handleAudioEnd}
      />

      {/* Desktop version - premium fixed on left side */}
      {!isMobile && (
        <div className="fixed z-[999] left-6 top-1/2 -translate-y-1/2">
          {/* Background particles around AI widget */}
          <ParticleField
            count={15}
            type="stars"
            intensity={0.3}
            className="w-96 h-96 -ml-48 -mt-48"
            onlyOnDesktop={true}
          />

          <div className="relative flex flex-col items-center">
            {/* Portfolio image avatar with glow */}
            <motion.div
              className="relative z-20 mb-4"
              animate={
                isPlaying
                  ? { scale: [1, 1.1, 1], y: [0, -4, 0] }
                  : { scale: [1, 1.05, 1], y: [0, -2, 0] }
              }
              transition={{
                duration: isPlaying ? 1.5 : 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Image glow halo */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  width: "100px",
                  height: "100px",
                }}
                animate={
                  isPlaying
                    ? {
                        boxShadow: [
                          "0 0 20px rgba(168, 85, 247, 0.4)",
                          "0 0 40px rgba(139, 92, 246, 0.6)",
                          "0 0 20px rgba(168, 85, 247, 0.4)",
                        ],
                      }
                    : {
                        boxShadow: [
                          "0 0 15px rgba(168, 85, 247, 0.3)",
                          "0 0 25px rgba(139, 92, 246, 0.4)",
                          "0 0 15px rgba(168, 85, 247, 0.3)",
                        ],
                      }
                }
                transition={{
                  duration: isPlaying ? 1.5 : 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Image container */}
              <div
                className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-purple-400/50 flex-shrink-0 bg-slate-800"
                style={{
                  backgroundImage: 'url("/ai-female-avatar.png")',
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <img
                  src="/ai-female-avatar.png"
                  alt="Harshitha"
                  className="w-full h-full object-cover"
                />

                {/* Animated border pulse */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-transparent"
                  animate={isPlaying ? { scale: [1, 1.1, 1] } : {}}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{
                    borderImage: "linear-gradient(45deg, rgba(168, 85, 247, 0.6), rgba(139, 92, 246, 0.3)) 1",
                  }}
                />

                {/* Orbiting indicator when playing */}
                {isPlaying && (
                  <>
                    {[0, 120, 240].map((angle) => (
                      <motion.div
                        key={`particle-${angle}`}
                        className="absolute w-1.5 h-1.5 rounded-full bg-cyan-400"
                        animate={{
                          rotate: 360,
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        style={{
                          left: "50%",
                          top: "50%",
                          marginTop: -3,
                          marginLeft: -3,
                        }}
                      >
                        <motion.div
                          style={{
                            position: "absolute",
                            left: 0,
                            top: 0,
                            transform: `rotate(${angle}deg) translateY(-50px)`,
                          }}
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 opacity-70" />
                        </motion.div>
                      </motion.div>
                    ))}
                  </>
                )}
              </div>
            </motion.div>

            {/* Premium glow effect */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                width: "180px",
                height: "180px",
                transform: "translate(-50%, -50%)",
                left: "50%",
                top: "50%",
              }}
              animate={
                isPlaying
                  ? {
                      scale: [1, 1.4, 1],
                      opacity: [0.4, 0.8, 0.4],
                    }
                  : {
                      scale: [1, 1.2, 1],
                      opacity: [0.2, 0.4, 0.2],
                    }
              }
              transition={{
                duration: isPlaying ? 1.5 : 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div
                className={`w-full h-full rounded-full ${
                  isPlaying
                    ? "bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500"
                    : "bg-gradient-to-r from-purple-600 to-blue-600"
                }`}
                style={{
                  filter: "blur(40px)",
                  opacity: isPlaying ? 0.6 : 0.3,
                }}
              />
            </motion.div>

            {/* AI Orb Button */}
            <motion.button
              onClick={toggle}
              aria-label={isPlaying ? "Stop AI introduction" : "Play AI introduction"}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              animate={
                isPlaying ? { y: [0, -8, 0] } : { y: [0, -5, 0] }
              }
              transition={
                isPlaying
                  ? { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }
              }
              className="relative z-10 w-24 h-24 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-slate-900 rounded-full"
            >
              {/* AI Orb with particles */}
              <div className="absolute inset-0">
                <AIOrb isActive={isPlaying} size={96} particleCount={14} />
              </div>

              {/* AI Microphone Badge */}
              <motion.span
                className="absolute -top-2 -right-2 flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 border border-blue-300/50 shadow-lg"
                animate={{
                  scale: isPlaying ? [1, 1.2, 1] : 1,
                }}
                transition={{
                  duration: 0.8,
                  repeat: isPlaying ? Infinity : 0,
                  ease: "easeInOut",
                }}
              >
                <Mic size={14} className="text-white" />
              </motion.span>

              {/* Status indicator */}
              <motion.span
                className="absolute -bottom-1 -right-1 flex items-center justify-center w-6 h-6 rounded-full bg-slate-950 border-2 border-purple-400/60"
                animate={{
                  scale: [1, 1.15, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {isPlaying ? (
                  <Square size={10} className="fill-purple-400 text-purple-400" />
                ) : (
                  <Volume2 size={11} className="text-purple-400" />
                )}
              </motion.span>
            </motion.button>

            {/* Waveform visualization */}
            <AnimatePresence>
              {isPlaying && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-end gap-1 mt-6"
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-1 rounded-full bg-gradient-to-t from-purple-500 via-blue-400 to-cyan-300"
                      animate={{
                        height: [4, 12 + (Math.sin(i * 0.5) * 8), 4],
                        opacity: [0.4, 1, 0.4],
                      }}
                      transition={{
                        duration: 0.4 + (i * 0.03) % 0.2,
                        repeat: Infinity,
                        delay: i * 0.03,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Premium speech bubble */}
            <AnimatePresence>
              {(isPlaying || (showHint && !hasIntroduced)) && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: -12, x: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -12, x: 12 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="absolute top-0 left-full ml-6 w-96 bg-slate-950/95 rounded-2xl p-6 border border-purple-400/30 backdrop-blur-xl shadow-2xl shadow-purple-900/40"
                >
                  {/* Pointer arrow */}
                  <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-slate-950/95 border-l border-t border-purple-400/30 transform rotate-45" />

                  {isPlaying ? (
                    <>
                      <motion.p
                        className="text-xs uppercase tracking-widest text-purple-400 font-bold mb-3 flex items-center gap-2"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.3 }}
                      >
                        <motion.span
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{
                            duration: 0.6,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                        >
                          🎙️
                        </motion.span>
                        AI Introduction
                      </motion.p>

                      <motion.div
                        className="text-sm leading-7 text-slate-200 space-y-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                      >
                        <p>
                          Hi, I&apos;m{" "}
                          <span className="text-blue-400 font-semibold">Harshitha Arava</span>,
                          a software engineer focused on backend systems, artificial
                          intelligence, and LLM-powered applications.
                        </p>
                        <p>
                          Welcome to my portfolio. Explore my projects, technical
                          skills, and the work I&apos;ve been building.
                        </p>
                      </motion.div>

                      {/* Action buttons */}
                      <motion.div
                        className="flex gap-2 mt-4 pt-4 border-t border-slate-800/50"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.3 }}
                      >
                        <button
                          onClick={stopIntro}
                          className="text-xs px-3 py-1.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-300 transition-colors"
                        >
                          Close
                        </button>
                        <button
                          onClick={startIntro}
                          className="text-xs px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white transition-colors ml-auto"
                        >
                          Replay
                        </button>
                      </motion.div>
                    </>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <p className="text-sm leading-6 text-slate-200">
                        <span className="text-xl mr-2">👋</span>
                        Click the AI orb to hear an introduction to my portfolio and work!
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Mobile version - floating compact button */}
      {isMobile && (
        <div className="fixed z-[999] bottom-6 right-6">
          <motion.button
            onClick={toggle}
            aria-label={isPlaying ? "Stop AI introduction" : "Play AI introduction"}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg shadow-purple-500/50 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            {/* Animated background pulse */}
            <motion.div
              className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600 to-blue-600"
              animate={{
                scale: [1, 1.15, 1],
                opacity: [1, 0.6, 1],
              }}
              transition={{
                duration: isPlaying ? 0.8 : 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Icon */}
            <motion.div
              className="relative z-10"
              animate={{
                scale: isPlaying ? [1, 0.9, 1] : 1,
              }}
              transition={{
                duration: isPlaying ? 0.4 : 0,
                repeat: isPlaying ? Infinity : 0,
                ease: "easeInOut",
              }}
            >
              {isPlaying ? (
                <Square size={24} className="fill-white text-white" />
              ) : (
                <Volume2 size={24} className="text-white" />
              )}
            </motion.div>

            {/* Notification badge */}
            <motion.span
              className="absolute -top-1 -right-1 w-5 h-5 bg-cyan-400 rounded-full flex items-center justify-center text-slate-900 text-xs font-bold"
              animate={{
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              AI
            </motion.span>
          </motion.button>

          {/* Floating label */}
          <AnimatePresence>
            {!isPlaying && !hasIntroduced && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="absolute -left-32 top-1/2 -translate-y-1/2 bg-slate-950/90 rounded-lg px-3 py-1 text-xs text-slate-200 border border-purple-400/20 whitespace-nowrap"
              >
                Tap for intro
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}
