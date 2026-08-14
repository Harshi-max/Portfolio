import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Project } from "@/entities/Project";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ProjectModal from "./ProjectModal";
import CosmicBackground from "../animations/CosmicBackground";
import ParticleField from "../animations/ParticleField";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [categories, setCategories] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    loadCategories();
    loadProjects("All");
  }, []);

  const loadCategories = () => {
    const cats = Project.getCategories();
    setCategories(cats);
  };

  const loadProjects = async (category) => {
    setIsLoading(true);
    try {
      const data = await Project.list("-created_date", category);
      setProjects(data);
    } catch (error) {
      console.error("Error loading projects:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    loadProjects(category);
  };

  // ============================================================
  // CLOSE PROJECT MODAL AND RETURN TO PROJECTS SECTION
  // ============================================================
  const handleCloseProject = () => {
    setSelectedProject(null);

    setTimeout(() => {
      const projectsSection = document.getElementById("projects");

      if (projectsSection) {
        projectsSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }, 150);
  };

  return (
    <section
      id="projects"
      className="py-24 bg-slate-900 px-6 relative overflow-hidden"
    >
      {/* Cosmic background with floating particles */}
      <div className="absolute inset-0">
        <CosmicBackground
          variant="purple"
          intensity={0.4}
          showStars={true}
        />

        <ParticleField
          count={22}
          type="stars"
          intensity={0.5}
          onlyOnDesktop={true}
        />

        {/* Data stream effect - animated lines */}
        <motion.div
          className="absolute inset-0 opacity-5"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            backgroundImage:
              `linear-gradient(45deg, transparent 30%, rgba(168, 85, 247, 0.3) 50%, transparent 70%)`,
            backgroundSize: "400% 400%",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{
            opacity: 0,
            filter: "blur(8px)",
          }}
          whileInView={{
            opacity: 1,
            filter: "blur(0px)",
          }}
          transition={{
            duration: 0.8,
          }}
          viewport={{
            once: true,
          }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            All <span className="text-gradient">Projects</span>
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-8"></div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          viewport={{
            once: true,
          }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeCategory === category
                  ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                  : "glass text-slate-300 hover:text-white hover:bg-slate-700/50"
              }`}
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {isLoading ? (
          <div className="grid md:grid-cols-1 lg:grid-cols-1 gap-12">
            {Array(3)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="flex flex-col md:flex-row gap-8 items-center glass rounded-3xl p-8 animate-pulse"
                >
                  <div className="w-full md:w-1/2 bg-slate-700 rounded-2xl h-64"></div>

                  <div className="w-full md:w-1/2 space-y-4">
                    <div className="bg-slate-700 rounded h-4 w-24"></div>

                    <div className="bg-slate-700 rounded h-8 w-48"></div>

                    <div className="bg-slate-700 rounded-xl h-24"></div>

                    <div className="flex gap-2">
                      <div className="bg-slate-700 rounded-full h-6 w-16"></div>
                      <div className="bg-slate-700 rounded-full h-6 w-20"></div>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <div
              className="space-y-12"
              key={activeCategory}
            >
              {projects.length > 0 ? (
                projects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{
                      opacity: 0,
                      x: index % 2 === 0 ? -90 : 90,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    exit={{
                      opacity: 0,
                      x: index % 2 === 0 ? -90 : 90,
                    }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`flex flex-col ${
                      index % 2 === 0
                        ? "md:flex-row"
                        : "md:flex-row-reverse"
                    } gap-8 items-center glass rounded-3xl p-8 hover-lift cursor-pointer`}
                    onClick={() =>
                      setSelectedProject(project)
                    }
                  >
                    <div className="w-full md:w-1/2">
                      <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-800 group">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />

                        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <span className="text-white text-sm font-semibold tracking-wide">
                            View Details →
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="w-full md:w-1/2 space-y-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        {project.categories.map((cat) => (
                          <Badge
                            key={cat}
                            variant="default"
                            className="text-xs"
                          >
                            {cat}
                          </Badge>
                        ))}

                        <span className="text-sm text-slate-400 ml-auto md:ml-0">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="text-3xl font-bold text-white">
                        {project.title}
                      </h3>

                      <p className="text-slate-300 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Highlights */}
                      {project.highlights &&
                        project.highlights.length > 0 && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {project.highlights
                              .slice(0, 4)
                              .map((highlight, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-start gap-2"
                                >
                                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0" />

                                  <span className="text-sm text-slate-300">
                                    {highlight}
                                  </span>
                                </div>
                              ))}
                          </div>
                        )}

                      <div className="flex flex-wrap gap-2 pt-4">
                        {project.technologies.map(
                          (tech, techIndex) => (
                            <Badge
                              key={techIndex}
                              variant="outline"
                              className="text-xs"
                            >
                              {tech}
                            </Badge>
                          )
                        )}
                      </div>

                      <div
                        className="flex gap-4 pt-4"
                        onClick={(e) =>
                          e.stopPropagation()
                        }
                      >
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Button variant="outline">
                              <Github
                                size={18}
                                className="mr-2"
                              />
                              Code
                            </Button>
                          </a>
                        )}

                        {project.live &&
                          project.live !== "#" && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Button>
                                <ExternalLink
                                  size={18}
                                  className="mr-2"
                                />
                                Live Demo
                              </Button>
                            </a>
                          )}
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <motion.div
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  exit={{
                    opacity: 0,
                  }}
                  className="text-center py-12"
                >
                  <p className="text-slate-400 text-lg">
                    No projects found in this category
                  </p>
                </motion.div>
              )}
            </div>
          </AnimatePresence>
        )}
      </div>

      {/* =========================================================
          PROJECT MODAL
          Only changed onClose behavior
         ========================================================= */}
      <ProjectModal
        project={selectedProject}
        onClose={handleCloseProject}
      />
    </section>
  );
}