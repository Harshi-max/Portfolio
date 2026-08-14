import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "../components/portfolio/Navigation";
import Hero from "../components/portfolio/Hero";
import About from "../components/portfolio/About";
import Skills from "../components/portfolio/Skills";
import FeaturedProjects from "../components/portfolio/FeaturedProjects";
import Projects from "../components/portfolio/Projects";
import CompetitiveProgramming from "../components/portfolio/CompetitiveProgramming";
import OpenSource from "../components/portfolio/OpenSource";
import Experience from "../components/portfolio/Experience";
import Contact from "../components/portfolio/Contact";
import Loader from "../components/portfolio/Loader";
import VoiceIntro from "../components/portfolio/VoiceIntro";

export default function Portfolio() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress === 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        const diff = Math.random() * 10;
        return Math.min(oldProgress + diff, 100);
      });
    }, 150);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="bg-slate-900">
      <AnimatePresence>
        {loading && <Loader progress={progress} />}
      </AnimatePresence>

      <AnimatePresence>
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Navigation />
            <Hero />
            <About />
            <Skills />
            <FeaturedProjects />
            <Projects />
            <CompetitiveProgramming />
            <OpenSource />
            <Experience />
            <Contact />

            {/* Persistent, side-docked AI avatar — visible across every section */}
            <VoiceIntro />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

