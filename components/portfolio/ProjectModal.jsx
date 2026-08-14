import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github, CheckCircle2, Calendar, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function ProjectModal({ project, onClose }) {
  // Lock background scroll while modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1000] flex items-start md:items-center justify-center p-3 md:p-6 overflow-y-auto"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-md" />

          {/* Modal card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl my-8 glass rounded-3xl overflow-hidden border border-slate-700/50 shadow-2xl"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/70 border border-slate-700/50 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X size={20} />
            </button>

            {/* Header image */}
            <div className="relative h-56 md:h-72 w-full overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  {project.categories.map((cat) => (
                    <Badge key={cat} variant="default" className="text-xs">
                      {cat}
                    </Badge>
                  ))}
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white">
                  {project.title}
                </h3>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 md:p-8 space-y-8">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Calendar size={16} />
                <span>{project.year}</span>
              </div>

              {/* Overview */}
              <div>
                <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                  <Layers size={18} className="text-blue-400" />
                  Project Overview
                </h4>
                <p className="text-slate-300 leading-relaxed">
                  {project.overview || project.description}
                </p>
              </div>

              {/* Highlights */}
              {project.highlights && project.highlights.length > 0 && (
                <div>
                  <h4 className="text-lg font-bold text-white mb-3">
                    Key Features &amp; Impact
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 size={16} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-slate-300">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech stack */}
              <div>
                <h4 className="text-lg font-bold text-white mb-3">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-3 pt-2">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline">
                      <Github size={18} className="mr-2" />
                      View Code
                    </Button>
                  </a>
                )}
                {project.live && project.live !== "#" && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
                    <Button>
                      <ExternalLink size={18} className="mr-2" />
                      Live Demo
                    </Button>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
