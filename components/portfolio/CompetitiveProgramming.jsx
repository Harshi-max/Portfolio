import React from "react";
import { motion } from "framer-motion";
import { Trophy, Award, Target, Zap } from "lucide-react";

export default function CompetitiveProgramming() {
  const profiles = [
    {
      name: "LeetCode",
      icon: Trophy,
      color: "from-orange-500 to-red-500",
      stats: [
        { label: "Rank", value: "Knight" },
        { label: "Rating", value: "1926" },
        { link: "https://leetcode.com/u/Harshitha2006/" }
      ]
    },
    {
      name: "CodeChef",
      icon: Award,
      color: "from-yellow-500 to-orange-500",
      stats: [
        { label: "Rank", value: "3-Star" },
        { label: "Rating", value: "1642" },
        { label: "Starters 278", value: "Global Rank #245" },
        { link: "https://www.codechef.com/users/harshi2006" }
      ]
    },
    {
      name: "DSA",
      icon: Target,
      color: "from-blue-500 to-cyan-500",
      stats: [
        { label: "Problems", value: "1000+" },
      ]
    }
  ];

  const achievements = [
    {
      title: "Smart Interviews",
      value: "Rank #1 in Batch",
      subtitle: "AIR 440 / 55,000",
      icon: Zap,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Smart Coder Program",
      value: "AIR 770 / 56,602",
      subtitle: "Top 1.36%",
      icon: Award,
      color: "from-blue-500 to-purple-500"
    },
    {
      title: "Hackathons",
      value: "4× Finalist",
      icon: Trophy,
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Hackathon Result",
      value: "4th / 143 Teams",
      icon: Target,
      color: "from-yellow-500 to-orange-500"
    },
    {
      title: "PARANOX 2.0",
      value: "Top 200",
      subtitle: "/ 20,000+ Participants",
      icon: Zap,
      color: "from-red-500 to-pink-500"
    },
    {
      title: "LeetCode Contest 513",
      value: "561 / 44,000+",
      icon: Trophy,
      color: "from-indigo-500 to-blue-500"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.12
      }
    }
  };

  // Distinct "pop / bounce" spring animation for this section
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.4, rotate: -6 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { type: "spring", stiffness: 260, damping: 16 }
    }
  };

  return (
    <section id="competitive-programming" className="py-24 bg-slate-800 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Competitive <span className="text-gradient">Programming</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-8"></div>
        </motion.div>

        {/* Primary Profiles */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {profiles.map((profile, index) => {
            const Icon = profile.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass rounded-3xl p-8 hover-lift"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${profile.color} flex items-center justify-center mb-4`}>
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-6">{profile.name}</h3>
                <div className="space-y-4">
                  {profile.stats.map((stat, statIdx) => (
                    <div key={statIdx}>
                      {stat.label && (
                        <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
                      )}
                      <p className="text-2xl font-bold text-white">{stat.value}</p>
                    </div>
                  ))}
                  {profile.stats[0].link && (
                    <a
                      href={profile.stats[0].link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 mt-4 text-blue-400 hover:text-blue-300 transition-colors text-sm"
                    >
                      View Profile →
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Additional Achievements */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Other <span className="text-gradient">Achievements</span>
          </h3>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass rounded-2xl p-6 hover-lift group"
              >
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${achievement.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={20} className="text-white" />
                </div>
                <p className="text-slate-400 text-sm mb-2">{achievement.title}</p>
                <p className="text-2xl font-bold text-white mb-1">{achievement.value}</p>
                {achievement.subtitle && (
                  <p className="text-slate-400 text-sm">{achievement.subtitle}</p>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
