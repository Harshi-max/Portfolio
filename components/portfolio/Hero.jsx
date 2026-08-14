// import React from "react";
// import { motion } from "framer-motion";
// import { ArrowDown, Github, Linkedin, Mail, Phone, MapPin, Code, Trophy } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import VoiceIntro from "./VoiceIntro";

// export default function Hero() {
//   const scrollToNext = () => {
//     const element = document.getElementById("about");
//     if (element) {
//       element.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   const name = "Harshitha Arava";

//   return (
//     <section id="home" className="min-h-screen relative overflow-hidden flex items-center justify-center px-6">
//       {/* Dynamic Background with Coding Theme */}
//       <div className="absolute inset-0">
//         <div 
//           className="absolute inset-0 opacity-30"
//           style={{
//             backgroundImage: `url("https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1920&h=1080&fit=crop")`,
//             backgroundSize: 'cover',
//             backgroundPosition: 'center',
//             filter: 'blur(1px)'
//           }}
//         />
//         <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-purple-900/90 to-slate-900/95" />
        
//         {/* Animated Code Lines */}
//         <div className="absolute inset-0 overflow-hidden">
//           {Array.from({length: 6}).map((_, i) => (
//             <motion.div
//               key={i}
//               className="absolute text-blue-400/10 font-mono text-sm"
//               style={{
//                 left: `${Math.random() * 100}%`,
//                 top: `${Math.random() * 100}%`,
//               }}
//               animate={{
//                 y: [-50, window.innerHeight + 50],
//                 opacity: [0, 0.5, 0]
//               }}
//               transition={{
//                 duration: 8 + Math.random() * 4,
//                 repeat: Infinity,
//                 delay: Math.random() * 2,
//                 ease: "linear"
//               }}
//             >
//               {`const ${['code', 'portfolio', 'innovation', 'creativity'][i % 4]} = () => { ... }`}
//             </motion.div>
//           ))}
//         </div>
//       </div>

//       {/* Content */}
//       <div className="max-w-6xl mx-auto relative z-10 text-center">
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           <motion.h1
//             className="text-5xl md:text-7xl font-bold mb-6 text-white"
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: 0.2, duration: 0.6 }}
//           >
//             <span className="text-gradient">{name}</span>
//           </motion.h1>

//           <motion.p
//             className="text-xl md:text-2xl text-slate-300 mb-4"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.4, duration: 0.6 }}
//           >
//             Software Engineer
//           </motion.p>

//           <motion.p
//             className="text-lg md:text-xl text-blue-400 font-semibold mb-6"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.5, duration: 0.6 }}
//           >
//             Backend • AI/LLMs • Full Stack
//           </motion.p>

//           <motion.p
//             className="text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.6, duration: 0.6 }}
//           >
//             I build scalable backend systems, AI-powered applications, and production-ready full-stack products.
//           </motion.p>

//           <motion.div
//             className="flex items-center justify-center gap-2 text-slate-400 mb-8"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.6, duration: 0.6 }}
//           >
//             <MapPin size={18} />
//             <span>Razole, Andhra Pradesh, India</span>
//           </motion.div>

//           <motion.div
//             className="flex flex-wrap items-center justify-center gap-4 mb-8"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.8, duration: 0.6 }}
//           >
//             <a
//               href="https://github.com/Harshi-max"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="glass rounded-full p-3 hover:bg-blue-500/20 transition-all hover-lift"
//               title="GitHub"
//             >
//               <Github size={24} className="text-slate-300 hover:text-blue-400" />
//             </a>
//             <a
//               href="https://linkedin.com/in/harshitha-arava"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="glass rounded-full p-3 hover:bg-blue-500/20 transition-all hover-lift"
//               title="LinkedIn"
//             >
//               <Linkedin size={24} className="text-slate-300 hover:text-blue-400" />
//             </a>
//             <a
//               href="https://leetcode.com/u/Harshitha2006/"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="glass rounded-full p-3 hover:bg-orange-500/20 transition-all hover-lift"
//               title="LeetCode"
//             >
//               <Code size={24} className="text-slate-300 hover:text-orange-400" />
//             </a>
//             <a
//               href="https://www.codechef.com/users/harshi2006"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="glass rounded-full p-3 hover:bg-yellow-500/20 transition-all hover-lift"
//               title="CodeChef"
//             >
//               <Trophy size={24} className="text-slate-300 hover:text-yellow-400" />
//             </a>
//             <a
//               href="https://codeforces.com/profile/harshi2006"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="glass rounded-full p-3 hover:bg-red-500/20 transition-all hover-lift"
//               title="Codeforces"
//             >
//               <Code size={24} className="text-slate-300 hover:text-red-400" />
//             </a>
//             <a
//               href="mailto:srilakshmidevimutyala@gmail.com"
//               className="glass rounded-full p-3 hover:bg-blue-500/20 transition-all hover-lift"
//               title="Email"
//             >
//               <Mail size={24} className="text-slate-300 hover:text-blue-400" />
//             </a>
//             <a
//               href="tel:+919014454759"
//               className="glass rounded-full p-3 hover:bg-blue-500/20 transition-all hover-lift"
//               title="Phone"
//             >
//               <Phone size={24} className="text-slate-300 hover:text-blue-400" />
//             </a>
//           </motion.div>

//           {/* Coding Profiles Quick Stats */}
//           <motion.div
//             className="flex flex-wrap items-center justify-center gap-6 mb-12 text-sm"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.8, duration: 0.6 }}
//           >
//             <a
//               href="https://leetcode.com/u/Harshitha2006/"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center gap-2 glass px-4 py-2 rounded-lg hover:bg-orange-500/20 transition-all hover-lift"
//             >
//               <Code size={18} className="text-orange-400" />
//               <span className="text-slate-300">LeetCode</span>
//               <span className="text-orange-400 font-semibold">Knight 1926</span>
//             </a>
//             <a
//               href="https://www.codechef.com/users/harshi2006"
//               target="_blank"
//               rel="noopener noreferrer"
//               className="flex items-center gap-2 glass px-4 py-2 rounded-lg hover:bg-yellow-500/20 transition-all hover-lift"
//             >
//               <Trophy size={18} className="text-yellow-400" />
//               <span className="text-slate-300">CodeChef</span>
//               <span className="text-yellow-400 font-semibold">3-Star 1642</span>
//             </a>
//           </motion.div>

//           {/* Voice Introduction */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.9, duration: 0.6 }}
//             className="mb-12"
//           >
//             <VoiceIntro />
//           </motion.div>

//           <motion.div
//             className="flex flex-wrap gap-4 justify-center"
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 1.2, duration: 0.6 }}
//           >
//             <Button onClick={scrollToNext} size="lg">
//               View My Work
//             </Button>
//             <Button variant="outline" size="lg" onClick={() => window.open("https://github.com/Harshi-max", "_blank")}>
//               <Github size={18} className="mr-2" />
//               GitHub
//             </Button>
//           </motion.div>
//         </motion.div>

//         {/* Scroll Indicator */}
//         <motion.div
//           className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
//           animate={{ y: [0, 10, 0] }}
//           transition={{ duration: 2, repeat: Infinity }}
//         >
//           <button
//             onClick={scrollToNext}
//             className="glass rounded-full p-3 hover:bg-blue-500/20 transition-all"
//           >
//             <ArrowDown size={24} className="text-slate-300" />
//           </button>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Code,
  Trophy,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import CosmicBackground from "../animations/CosmicBackground";
import ParticleField from "../animations/ParticleField";
import PremiumImage from "../animations/PremiumImage";

export default function Hero() {
  const scrollToNext = () => {
    const element = document.getElementById("about");

    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen relative overflow-hidden flex items-center justify-center px-6 py-20"
    >
      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0">
        {/* Cosmic background */}
        <CosmicBackground variant="purple" intensity={0.5} showStars={true} className="opacity-80" />

        {/* Enhanced particle field */}
        <ParticleField
          count={25}
          type="stars"
          intensity={0.6}
          onlyOnDesktop={true}
        />

        {/* Additional decorative glow elements */}
        <motion.div
          className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            y: [0, 20, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
      </div>

      {/* ================= MAIN CONTENT ================= */}

      <div className="max-w-6xl mx-auto relative z-10 text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* ================= BADGE ================= */}

          <motion.div
            className="flex justify-center mb-6"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.1,
              duration: 0.5,
            }}
          >
            <div className="glass rounded-full px-4 py-2 flex items-center gap-2 text-sm text-slate-300 border border-white/10">
              <Sparkles
                size={16}
                className="text-purple-400"
              />

              <span>
                Software Engineer • AI Builder • Competitive Programmer
              </span>
            </div>
          </motion.div>

          {/* ================= NAME ================= */}

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-white tracking-tight"
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              delay: 0.2,
              duration: 0.6,
            }}
          >
            <span className="text-gradient">
              Harshitha Arava
            </span>
          </motion.h1>

          {/* ================= ROLE ================= */}

          <motion.h2
            className="text-2xl md:text-4xl font-semibold text-white mb-4"
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.35,
              duration: 0.6,
            }}
          >
            Backend{" "}
            <span className="text-purple-400">•</span>{" "}
            AI/LLMs{" "}
            <span className="text-purple-400">•</span>{" "}
            Full Stack
          </motion.h2>

          {/* ================= DESCRIPTION ================= */}

          <motion.p
            className="max-w-2xl mx-auto text-base md:text-lg text-slate-300 leading-relaxed mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.5,
              duration: 0.6,
            }}
          >
            I build scalable backend systems, AI-powered
            applications, and production-ready full-stack
            products that solve real-world problems.
          </motion.p>

          {/* ================= PREMIUM IMAGE ================= */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: 0.65,
              duration: 0.7,
            }}
          >
            <PremiumImage />
          </motion.div>

          {/* ================= LOCATION ================= */}

          <motion.div
            className="flex items-center justify-center gap-2 text-slate-400 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.6,
              duration: 0.6,
            }}
          >
            <MapPin size={17} />

            <span>
              Razole, Andhra Pradesh, India
            </span>
          </motion.div>

          {/* ================= SOCIAL LINKS ================= */}

          <motion.div
            className="flex flex-wrap items-center justify-center gap-3 mb-8"
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.8,
              duration: 0.6,
            }}
          >
            {/* GitHub */}

            <a
              href="https://github.com/Harshi-max"
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-full p-3 hover:bg-blue-500/20 transition-all hover-lift"
              title="GitHub"
              aria-label="GitHub"
            >
              <Github
                size={22}
                className="text-slate-300"
              />
            </a>

            {/* LinkedIn */}

            <a
              href="https://linkedin.com/in/harshitha-arava"
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-full p-3 hover:bg-blue-500/20 transition-all hover-lift"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <Linkedin
                size={22}
                className="text-slate-300"
              />
            </a>

            {/* LeetCode */}

            <a
              href="https://leetcode.com/u/Harshitha2006/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-full p-3 hover:bg-orange-500/20 transition-all hover-lift"
              title="LeetCode"
              aria-label="LeetCode"
            >
              <Code
                size={22}
                className="text-slate-300"
              />
            </a>

            {/* CodeChef */}

            <a
              href="https://www.codechef.com/users/harshi2006"
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-full p-3 hover:bg-yellow-500/20 transition-all hover-lift"
              title="CodeChef"
              aria-label="CodeChef"
            >
              <Trophy
                size={22}
                className="text-slate-300"
              />
            </a>

            {/* Codeforces */}

            <a
              href="https://codeforces.com/profile/harshi2006"
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-full p-3 hover:bg-red-500/20 transition-all hover-lift"
              title="Codeforces"
              aria-label="Codeforces"
            >
              <Code
                size={22}
                className="text-slate-300"
              />
            </a>

            {/* Email */}

            <a
              href="mailto:srilakshmidevimutyala@gmail.com"
              className="glass rounded-full p-3 hover:bg-blue-500/20 transition-all hover-lift"
              title="Email"
              aria-label="Email"
            >
              <Mail
                size={22}
                className="text-slate-300"
              />
            </a>

            {/* Phone */}

            <a
              href="tel:+919014454759"
              className="glass rounded-full p-3 hover:bg-blue-500/20 transition-all hover-lift"
              title="Phone"
              aria-label="Phone"
            >
              <Phone
                size={22}
                className="text-slate-300"
              />
            </a>
          </motion.div>

          {/* ================= CODING STATS ================= */}

          <motion.div
            className="flex flex-wrap items-center justify-center gap-3 mb-10"
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.9,
              duration: 0.6,
            }}
          >
            {/* LeetCode */}

            <a
              href="https://leetcode.com/u/Harshitha2006/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 glass px-4 py-2.5 rounded-xl hover:bg-orange-500/20 transition-all hover-lift"
            >
              <Code
                size={18}
                className="text-orange-400"
              />

              <span className="text-slate-300">
                LeetCode
              </span>

              <span className="text-orange-400 font-semibold">
                1926 • Knight
              </span>
            </a>

            {/* CodeChef */}

            <a
              href="https://www.codechef.com/users/harshi2006"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 glass px-4 py-2.5 rounded-xl hover:bg-yellow-500/20 transition-all hover-lift"
            >
              <Trophy
                size={18}
                className="text-yellow-400"
              />

              <span className="text-slate-300">
                CodeChef
              </span>

              <span className="text-yellow-400 font-semibold">
                1642 • 3★
              </span>
            </a>

            {/* DSA */}

            <div className="flex items-center gap-2 glass px-4 py-2.5 rounded-xl">
              <Code
                size={18}
                className="text-purple-400"
              />

              <span className="text-slate-300">
                DSA
              </span>

              <span className="text-purple-400 font-semibold">
                1000+
              </span>
            </div>
          </motion.div>

          {/* ================= CTA BUTTONS ================= */}

          <motion.div
            className="flex flex-wrap gap-4 justify-center"
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 1,
              duration: 0.6,
            }}
          >
            <Button
              onClick={scrollToNext}
              size="lg"
            >
              View My Work

              <ArrowDown
                size={18}
                className="ml-2"
              />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() =>
                window.open(
                  "https://github.com/Harshi-max",
                  "_blank"
                )
              }
            >
              <Github
                size={18}
                className="mr-2"
              />

              GitHub
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* ================= SCROLL INDICATOR ================= */}

      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
        animate={{
          y: [0, 8, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <button
          onClick={scrollToNext}
          aria-label="Scroll to About section"
          className="glass rounded-full p-3 hover:bg-blue-500/20 transition-all"
        >
          <ArrowDown
            size={22}
            className="text-slate-300"
          />
        </button>
      </motion.div>
    </section>
  );
}