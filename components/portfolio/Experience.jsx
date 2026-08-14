import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Building, Briefcase } from "lucide-react";
import { Experience as ExperienceEntity } from "@/entities/Experience";
import { format } from "date-fns";

export default function Experience() {
  const [experiences, setExperiences] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadExperiences();
  }, []);

  const loadExperiences = async () => {
    try {
      const data = await ExperienceEntity.list("-start_date");
      setExperiences(data);
    } catch (error) {
      console.error("Error loading experiences:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Present";
    return format(new Date(dateString), "MMM yyyy");
  };

  return (
    <section id="experience" className="py-24 bg-slate-800 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Internship <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline Line — draws itself downward as you scroll */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            style={{ originY: 0 }}
            className="absolute left-4 md:left-1/2 top-0 h-full w-0.5 bg-gradient-to-b from-blue-500/30 to-purple-500/30"
          />
          
          {isLoading ? (
            <div className="space-y-8">
              {Array(2).fill(0).map((_, i) => (
                <div key={i} className="relative pl-12 md:pl-0">
                  <div className="glass rounded-3xl p-8 animate-pulse md:w-1/2 mx-auto">
                    <div className="bg-slate-700 rounded h-6 w-48 mb-2"></div>
                    <div className="bg-slate-700 rounded h-4 w-32 mb-4"></div>
                    <div className="bg-slate-700 rounded h-4 w-full mb-2"></div>
                    <div className="bg-slate-700 rounded h-4 w-3/4"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-12">
              {experiences.map((experience, index) => (
                <motion.div
                  key={experience.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative pl-12 md:pl-0 ${
                    index % 2 === 0 ? "md:pr-1/2" : "md:pl-1/2 md:ml-auto"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-1/2 top-6 w-4 h-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full border-4 border-slate-800 transform -translate-x-1/2 z-10"></div>

                  <div className={`glass rounded-3xl p-8 hover-lift ${index % 2 === 0 ? "md:mr-auto md:w-[calc(50%-2rem)]" : "md:ml-auto md:w-[calc(50%-2rem)]"}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Building size={20} className="text-blue-400" />
                          <h3 className="text-2xl font-bold text-white">{experience.company}</h3>
                        </div>
                        <div className="flex items-center gap-2 text-blue-400 font-semibold mb-2">
                          <Briefcase size={18} />
                          <span>{experience.role}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-slate-400 text-sm mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span>
                          {formatDate(experience.start_date)} - {experience.end_date ? formatDate(experience.end_date) : "Present"}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={16} />
                        <span>{experience.location}</span>
                      </div>
                    </div>

                    <p className="text-slate-300 leading-relaxed">{experience.description}</p>

                    {experience.link && experience.link !== "#" && (
                      <a
                        href={experience.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-4 text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        Learn more
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

