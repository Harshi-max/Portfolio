import React from "react";
import { motion } from "framer-motion";
import CosmicBackground from "../animations/CosmicBackground";
import ParticleField from "../animations/ParticleField";

export default function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      skills: [
        { name: "Python", level: 95, color: "from-yellow-400 to-yellow-600" },
        { name: "JavaScript/TypeScript", level: 90, color: "from-yellow-300 to-orange-400" },
        { name: "Java", level: 85, color: "from-red-400 to-red-600" },
        { name: "C++", level: 80, color: "from-blue-400 to-blue-600" },
        { name: "Dart", level: 75, color: "from-cyan-400 to-cyan-600" }
      ]
    },
    {
      title: "Technologies & Frameworks",
      skills: [
        { name: "Next.js", level: 95, color: "from-gray-700 to-gray-900" },
        { name: "React.js", level: 95, color: "from-cyan-400 to-blue-500" },
        { name: "Node.js", level: 88, color: "from-green-400 to-green-600" },
        { name: "Tailwind CSS", level: 92, color: "from-teal-400 to-blue-500" },
        { name: "Flutter", level: 80, color: "from-blue-400 to-sky-500" },
        { name: "Django/Flask", level: 75, color: "from-green-500 to-emerald-600" },
        { name: "Express.js", level: 85, color: "from-gray-400 to-gray-600" }
      ]
    },
    {
      title: "Databases & DevOps",
      skills: [
        { name: "MongoDB", level: 90, color: "from-green-500 to-green-700" },
        { name: "PostgreSQL", level: 82, color: "from-blue-600 to-blue-800" },
        { name: "Firebase", level: 88, color: "from-yellow-500 to-orange-500" },
        { name: "Supabase", level: 85, color: "from-green-600 to-emerald-700" },
        { name: "GraphQL", level: 80, color: "from-pink-500 to-rose-500" }
      ]
    },
    {
      title: "Developer Tools",
      skills: [
        { name: "Git/GitHub", level: 95, color: "from-purple-500 to-purple-700" },
        { name: "VS Code", level: 95, color: "from-blue-500 to-indigo-600" },
        { name: "WebStorm", level: 90, color: "from-cyan-500 to-teal-600" },
        { name: "OAuth", level: 85, color: "from-slate-400 to-slate-600" },
        { name: "WebSockets", level: 80, color: "from-rose-400 to-red-500" }
      ]
    }
  ];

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

  const cardVariants = {
    hidden: { opacity: 0, y: 50, rotateY: -15 },
    visible: {
      opacity: 1,
      y: 0,
      rotateY: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="skills" className="py-24 bg-slate-800 px-6 relative overflow-hidden">
      {/* Cosmic background with neural network aesthetic */}
      <div className="absolute inset-0">
        <CosmicBackground variant="default" intensity={0.4} showStars={true} />
        <ParticleField
          count={20}
          type="dots"
          intensity={0.4}
          onlyOnDesktop={true}
        />

        {/* Connecting neural lines - animated */}
        <motion.svg
          className="absolute inset-0 w-full h-full opacity-10"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
        >
          <motion.circle
            cx="30"
            cy="30"
            r="2"
            fill="currentColor"
            className="text-blue-400"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.circle
            cx="70"
            cy="30"
            r="2"
            fill="currentColor"
            className="text-purple-400"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3, delay: 0.5, repeat: Infinity }}
          />
          <motion.circle
            cx="50"
            cy="70"
            r="2"
            fill="currentColor"
            className="text-blue-400"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3, delay: 1, repeat: Infinity }}
          />
          <line x1="30" y1="30" x2="70" y2="30" stroke="currentColor" className="text-blue-300" strokeWidth="0.3" opacity="0.2" />
          <line x1="30" y1="30" x2="50" y2="70" stroke="currentColor" className="text-purple-300" strokeWidth="0.3" opacity="0.2" />
          <line x1="70" y1="30" x2="50" y2="70" stroke="currentColor" className="text-blue-300" strokeWidth="0.3" opacity="0.2" />
        </motion.svg>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: -25 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
          style={{ transformPerspective: 800 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              variants={cardVariants}
              className="glass rounded-3xl p-8 hover-lift"
            >
              <h3 className="text-2xl font-bold text-white mb-6">{category.title}</h3>
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-slate-300 font-medium">{skill.name}</span>
                      <span className="text-blue-400 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-slate-700/50 rounded-full h-3 overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: skillIndex * 0.1, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
