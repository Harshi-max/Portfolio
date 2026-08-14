import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navItems = [
  { id: "home", label: "Home", color: "from-blue-400 to-cyan-400" },
  { id: "about", label: "About", color: "from-purple-400 to-pink-400" },
  { id: "skills", label: "Skills", color: "from-cyan-400 to-blue-400" },
  { id: "projects", label: "Projects", color: "from-purple-400 to-indigo-400" },
  { id: "opensource", label: "Open Source", color: "from-emerald-400 to-cyan-400" },
  { id: "experience", label: "Experience", color: "from-orange-400 to-red-400" },
  { id: "contact", label: "Contact", color: "from-pink-400 to-purple-400" }
];

const NavItem = ({ item, isActive, onClick }) => {
  const [isHovering, setIsHovering] = useState(false);

  // Unique hover effect for each nav item
  const hoverVariants = {
    home: { scale: 1.1, y: -2 },
    about: { scale: 1.1, rotate: 2 },
    skills: { scale: 1.1, x: 4 },
    projects: { scale: 1.1, x: -4 },
    opensource: { scale: 1.1, y: 2 },
    experience: { scale: 1.1, rotate: -2 },
    contact: { scale: 1.15, y: -4 },
  };

  return (
    <motion.div
      className="relative"
      onHoverStart={() => setIsHovering(true)}
      onHoverEnd={() => setIsHovering(false)}
    >
      <motion.button
        onClick={onClick}
        whileHover={hoverVariants[item.id] || { scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={`relative px-4 py-2 text-sm font-medium transition-all rounded-lg ${
          isActive
            ? `text-white bg-gradient-to-r ${item.color} shadow-lg shadow-${item.color.split(' ')[1]}/50`
            : "text-slate-300 hover:text-white"
        }`}
      >
        {item.label}
        
        {/* Underline animation for active state */}
        {isActive && (
          <motion.div
            className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${item.color} rounded-full`}
            layoutId="activeSection"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </motion.button>

      {/* Hover glow effect */}
      {isHovering && (
        <motion.div
          className={`absolute inset-0 rounded-lg bg-gradient-to-r ${item.color} opacity-20 blur-lg -z-10`}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1.2, opacity: 0.3 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Tiny orbiting particles on hover */}
      {isHovering && (
        <>
          {[0, 120, 240].map((angle) => (
            <motion.div
              key={`orbit-${angle}`}
              className="absolute top-1/2 left-1/2 w-1 h-1 rounded-full bg-white"
              animate={{
                x: Math.cos((angle * Math.PI) / 180) * 20,
                y: Math.sin((angle * Math.PI) / 180) * 20,
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                marginTop: -2,
                marginLeft: -2,
              }}
            />
          ))}
        </>
      )}
    </motion.div>
  );
};

export default function Navigation() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section, index) => {
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionBottom = sectionTop + section.offsetHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            setActiveSection(navItems[index].id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`fixed top-0 left-0 right-0 z-50 px-6 py-4 transition-all duration-300`}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className={`glass rounded-2xl px-6 py-3 transition-all duration-300 border ${
              scrolled ? "border-slate-700/50" : "border-slate-700/30"
            }`}
          >
            <div className="flex items-center justify-between">
              <motion.div
                className="text-xl font-bold text-gradient cursor-pointer"
                onClick={() => scrollToSection("home")}
                whileHover={{ scale: 1.08, rotate: 1 }}
                whileTap={{ scale: 0.95 }}
              >
                Harshitha Arava
              </motion.div>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-4">
                {navItems.map((item) => (
                  <NavItem
                    key={item.id}
                    item={item}
                    isActive={activeSection === item.id}
                    onClick={() => scrollToSection(item.id)}
                  />
                ))}
              </div>

              {/* Mobile Menu Button */}
              <motion.button
                className="md:hidden text-slate-300 hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-6 right-6 z-40 md:hidden"
          >
            <div className="glass rounded-2xl p-4 border border-slate-700/50">
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <motion.button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    whileHover={{ x: 8 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-3 text-left rounded-lg transition-colors ${
                      activeSection === item.id
                        ? `bg-gradient-to-r ${item.color} text-white`
                        : "text-slate-300 hover:bg-slate-800/50"
                    }`}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


