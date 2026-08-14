import React from "react";
import { motion } from "framer-motion";
import { Award, GitBranch, Star, Trophy } from "lucide-react";

export default function OpenSource() {
  const contributions = [
    {
      title: "Elevate Women in Open Careers (EWOC)",
      year: "2025",
      role: "Project Admin & Mentor",
      description: "Leading EWOC initiatives as Project Admin, mentoring contributors on open-source best practices, code quality, and career development in tech. Guiding 20+ mentees through technical challenges and growth opportunities.",
      achievements: ["Project Admin", "20+ Mentees", "Career Guidance", "Technical Mentoring"],
      icon: "🚀",
      gradient: "from-pink-500 to-rose-500"
    },
    {
      title: "Summer of Web3 Open Contribution (SWOC)",
      year: "2025",
      role: "Mentor",
      description: "Mentoring contributors in the SWOC program, providing guidance on Web3 technologies, open-source contributions, and professional development strategies for emerging developers.",
      achievements: ["Web3 Mentoring", "Career Development", "Technical Guidance", "Contributor Support"],
      icon: "🌐",
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      title: "Social Summer of Code (SSOC)",
      year: "2025",
      role: "Open Source Contributor",
      description: "Implemented Google & GitHub OAuth authentication, enabling secure login for 1000+ users. Merged production-level feature PRs and collaborated with maintainers on workflow improvements.",
      achievements: ["OAuth for 1000+ Users", "Production PRs", "Feature Implementation"],
      icon: "🌐",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "GirlScript Summer of Code (GSSOC)",
      year: "2025", 
      role: "Open Source Contributor",
      description: "Contributed to beginner-friendly repositories by fixing critical bugs and enhancing documentation, earning multiple contributor badges for following best practices.",
      achievements: ["Critical Bug Fixes", "Documentation", "Contributor Badges"],
      icon: "👩‍💻",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Hack With India",
      year: "2024",
      role: "Hackathon Participant", 
      description: "Contributed to a major national hackathon, ranking in the Top 5,000 among 25,000 participants and showcasing competitive programming excellence.",
      achievements: ["Top 5,000 Rank", "25k+ Participants", "Competitive Programming"],
      icon: "🇮🇳",
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "Aperture 2.0 (Resourcio Community)",
      year: "2024",
      role: "Contributor",
      description: "Contributed by fixing critical bugs and implementing minor feature enhancements for community-driven projects, improving overall stability.",
      achievements: ["Bug Fixes", "Feature Enhancement", "Community Growth"],
      icon: "📸",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      title: "Hacktoberfest",
      year: "2024",
      role: "Open Source Contributor",
      description: "Participated in Hacktoberfest, creating and merging 10+ PRs, implementing OAuth and ML-based features, and resolving Level 3 critical bugs.",
      achievements: ["10+ PRs Merged", "OAuth Implementation", "ML Features"],
      icon: "🎃",
      gradient: "from-orange-500 to-yellow-500"
    },
    {
      title: "Open Source Connect",
      year: "2024",
      role: "Contributor",
      description: "Active contributor to open source projects, focusing on improving code quality and community engagement.",
      achievements: ["Active Contributor", "Code Quality", "Community Engagement"],
      icon: "🔗",
      gradient: "from-indigo-500 to-purple-500"
    }
  ];

  const stats = [
    { number: "1000+", label: "Problems Solved", icon: Star, link: "https://leetcode.com/u/Harshitha2006/" },
    { number: "1926", label: "LeetCode Rating", icon: Award, link: "https://leetcode.com/u/Harshitha2006/" },
    { number: "1642", label: "CodeChef Rating", icon: Trophy, link: "https://www.codechef.com/users/harshi2006" },
    { number: "25+", label: "Contests Participated", icon: GitBranch, link: "https://www.codechef.com/users/harshi2006" }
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

  // Distinct "unfurl" animation — cards rotate/skew in from an angle
  const itemVariants = {
    hidden: { opacity: 0, y: 30, skewY: 4, scale: 0.92 },
    visible: {
      opacity: 1,
      y: 0,
      skewY: 0,
      scale: 1,
      transition: { duration: 0.65, ease: "easeOut" }
    }
  };

  return (
    <section id="opensource" className="py-24 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&h=1080&fit=crop")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(1px)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-indigo-900/80 to-slate-900/95" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, skewY: 3, y: 40 }}
          whileInView={{ opacity: 1, skewY: 0, y: 0 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Open Source <span className="text-gradient">Contributions</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-8"></div>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const StatCard = (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass rounded-2xl p-6 text-center hover-lift group"
              >
                <Icon size={32} className="text-blue-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="text-3xl font-bold text-white mb-1">{stat.number}</div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
                {stat.link && (
                  <div className="mt-2 text-xs text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    View Profile →
                  </div>
                )}
              </motion.div>
            );

            return stat.link ? (
              <a
                key={index}
                href={stat.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {StatCard}
              </a>
            ) : (
              StatCard
            );
          })}
        </motion.div>

        {/* Contributions Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {contributions.map((contribution, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass rounded-3xl p-6 hover-lift group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${contribution.gradient} flex items-center justify-center text-3xl mb-4`}>
                {contribution.icon}
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-white">{contribution.title}</h3>
                <span className="text-sm text-slate-400">{contribution.year}</span>
              </div>
              <p className="text-sm text-slate-400 mb-3">{contribution.role}</p>
              <p className="text-slate-300 text-sm mb-4 leading-relaxed">{contribution.description}</p>
              <div className="flex flex-wrap gap-2">
                {contribution.achievements.map((achievement, achIndex) => (
                  <span
                    key={achIndex}
                    className="px-2 py-1 text-xs rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30"
                  >
                    {achievement}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

