import React from "react";
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code,
  Database,
  Zap,
  Cpu,
  Layers
} from "lucide-react";

import CosmicBackground from "../animations/CosmicBackground";
import ConstellationEffect from "../animations/ConstellationEffect";
import LargeCosmicOrb from "../animations/LargeCosmicOrb";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const expertise = [
    {
      icon: Cpu,
      title: "Backend Systems",
      description:
        "Building scalable server-side architectures with Node.js, Express, FastAPI, and advanced database optimization techniques.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Zap,
      title: "AI & LLM Systems",
      description:
        "Developing AI-powered applications using RAG, multi-agent systems, and LLM APIs with production-grade deployments.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Layers,
      title: "Full Stack Development",
      description:
        "End-to-end product development with Next.js, React, TypeScript, and modern database solutions.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Database,
      title: "Data & ML",
      description:
        "Machine learning pipelines, data processing, feature engineering, and model deployment with production systems.",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: Code,
      title: "Competitive Programming",
      description:
        "1000+ problems solved with deep understanding of algorithms, data structures, and optimization techniques.",
      color: "from-red-500 to-orange-500"
    },
    {
      icon: GraduationCap,
      title: "Open Source",
      description:
        "Mentoring contributors, building community-driven projects, and maintaining production-grade open-source systems.",
      color: "from-indigo-500 to-blue-500"
    }
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 px-6"
    >
      {/* =====================================================
          COSMIC BACKGROUND
          Completely absolute - does NOT create layout space
         ===================================================== */}
      <div
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        {/* Base stars / cosmic background */}
        <div className="absolute inset-0">
          <CosmicBackground
            variant="blue"
            intensity={0.6}
            showStars={true}
          />
        </div>

        {/* Constellation effect */}
        <div className="absolute inset-0 opacity-60">
          <ConstellationEffect
            nodeCount={14}
            showLines={true}
          />
        </div>

        {/* =================================================
            LARGE COSMIC ORB
            This is ONLY a background.
            It does NOT take up any layout space.
           ================================================= */}
        <div
          className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-[500px]
            h-[500px]
            md:w-[650px]
            md:h-[650px]
            lg:w-[750px]
            lg:h-[750px]
            opacity-25
            md:opacity-30
          "
        >
          <LargeCosmicOrb />
        </div>

        {/* Soft atmospheric glow */}
        <div
          className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-[500px]
            h-[500px]
            md:w-[700px]
            md:h-[700px]
            rounded-full
            bg-blue-500/10
            blur-[120px]
          "
        />

        {/* Dark cinematic overlay */}
        <div
          className="
            absolute
            inset-0
            bg-gradient-to-br
            from-slate-950/75
            via-blue-950/45
            to-slate-950/80
          "
        />
      </div>

      {/* =====================================================
          EXISTING ABOUT CONTENT
         ===================================================== */}
      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About <span className="text-gradient">Me</span>
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-8" />
        </motion.div>

        {/* Education + Technical Overview */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 mb-16"
        >
          {/* ================= EDUCATION ================= */}
          <motion.div
            variants={itemVariants}
            className="
              glass
              rounded-3xl
              p-8
              hover-lift
              bg-slate-900/65
              backdrop-blur-xl
              border
              border-white/10
              shadow-2xl
            "
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500">
                <GraduationCap
                  size={32}
                  className="text-white"
                />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white">
                  Education
                </h3>

                <p className="text-slate-400">
                  B.Tech Computer Science
                </p>
              </div>
            </div>

            <div className="space-y-3 text-slate-300">
              <div>
                <p className="font-semibold text-white text-lg">
                  Shri Vishnu Engineering College For Women
                </p>

                <p className="text-sm">
                  Bhimavaram, Andhra Pradesh, India
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-400">
                  Sep 2023 – Present
                </p>

                <p className="text-blue-400 font-bold text-lg">
                  CGPA: 8.73
                </p>
              </div>
            </div>
          </motion.div>

          {/* ================= TECHNICAL FOCUS ================= */}
          <motion.div
            variants={itemVariants}
            className="
              glass
              rounded-3xl
              p-8
              hover-lift
              bg-slate-900/65
              backdrop-blur-xl
              border
              border-white/10
              shadow-2xl
            "
          >
            <h3 className="text-2xl font-bold text-white mb-4">
              Technical Focus
            </h3>

            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start gap-3">
                <span className="text-blue-400 font-bold mt-1">
                  →
                </span>

                <span>
                  Backend systems with Node.js, Express, FastAPI,
                  and advanced database optimization
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="text-blue-400 font-bold mt-1">
                  →
                </span>

                <span>
                  AI/LLM applications using RAG, multi-agent systems,
                  and prompt engineering
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="text-blue-400 font-bold mt-1">
                  →
                </span>

                <span>
                  Full-stack development with Next.js, React,
                  TypeScript, and modern databases
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="text-blue-400 font-bold mt-1">
                  →
                </span>

                <span>
                  Machine learning pipelines and data-driven systems
                  at scale
                </span>
              </li>

              <li className="flex items-start gap-3">
                <span className="text-blue-400 font-bold mt-1">
                  →
                </span>

                <span>
                  Competitive programming and algorithmic
                  problem-solving
                </span>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* ================= EXPERTISE ================= */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {expertise.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="
                  glass
                  rounded-2xl
                  p-6
                  hover-lift
                  group
                  bg-slate-900/60
                  backdrop-blur-xl
                  border
                  border-white/10
                  shadow-xl
                "
              >
                <div
                  className={`
                    p-3
                    rounded-lg
                    bg-gradient-to-br
                    ${item.color}
                    mb-4
                    w-fit
                    group-hover:scale-110
                    transition-transform
                  `}
                >
                  <Icon
                    size={24}
                    className="text-white"
                  />
                </div>

                <h4 className="text-lg font-bold text-white mb-2">
                  {item.title}
                </h4>

                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}