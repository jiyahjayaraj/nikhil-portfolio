"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/types";
import ProjectModal from "./ProjectModal";
import portfolioData from "@/data/portfolio.json";

const typedProjects = portfolioData as Project[];

export default function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Filter featured works
  const featured = typedProjects.filter((p) => p.featured);

  return (
    <section className="relative py-24 md:py-32 bg-[#050505] px-6 md:px-12 overflow-hidden">
      
      {/* Decorative vertical lines */}
      <div className="absolute top-0 bottom-0 left-[12%] w-px bg-white/[0.015] pointer-events-none hidden md:block" />
      <div className="absolute top-0 bottom-0 right-[12%] w-px bg-white/[0.015] pointer-events-none hidden md:block" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-20 text-left">
          <span className="text-[10px] uppercase tracking-[0.3em] font-sans font-bold text-neutral-500 mb-3 block">
            Featured Director Reels
          </span>
          <h2 className="text-3xl md:text-6xl font-serif font-light text-white tracking-tight leading-[1.15]">
            Selected <br />
            <span className="italic">Cinematic Highlights</span>
          </h2>
        </div>

        {/* Widescreen Alternating Showcase */}
        <div className="flex flex-col gap-24 md:gap-36">
          {featured.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={project.id}
                className={`flex flex-col ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-8 lg:gap-16 items-center`}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Widescreen Preview Box */}
                <div
                  onClick={() => {
                    setSelectedProject(project);
                    setIsModalOpen(true);
                  }}
                  data-cursor="play"
                  className="w-full lg:w-[60%] aspect-[16/9] rounded-2xl overflow-hidden border border-white/5 bg-neutral-950 shadow-2xl relative cursor-pointer group"
                >
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover scale-100 group-hover:scale-[1.03] brightness-90 group-hover:brightness-100 transition-all duration-[1.2s] ease-out"
                    loading="lazy"
                  />
                  {/* Subtle vignette layer */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500" />
                </div>

                {/* Project Description Details */}
                <div className="w-full lg:w-[40%] flex flex-col items-start">
                  <span className="text-[9px] uppercase font-bold tracking-[0.25em] text-neutral-500 font-sans">
                    {project.category}
                  </span>
                  
                  <h3 
                    className="text-2xl md:text-4xl font-serif font-light tracking-tight text-white mt-2.5 mb-4 hover:text-neutral-300 transition-colors cursor-pointer"
                    onClick={() => {
                      setSelectedProject(project);
                      setIsModalOpen(true);
                    }}
                    data-cursor="play"
                  >
                    {project.title}
                  </h3>

                  <p className="text-neutral-400 font-sans text-xs md:text-sm leading-relaxed mb-6 font-light">
                    {project.description}
                  </p>

                  {/* Info table */}
                  <div className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-b border-white/5 py-4 w-full mb-6 text-xs font-sans">
                    <div>
                      <span className="text-[8px] uppercase tracking-widest text-neutral-600 font-bold block mb-1">
                        Client
                      </span>
                      <span className="text-neutral-300 font-light">{project.client}</span>
                    </div>
                    <div>
                      <span className="text-[8px] uppercase tracking-widest text-neutral-600 font-bold block mb-1">
                        Role
                      </span>
                      <span className="text-neutral-300 font-light">{project.role}</span>
                    </div>
                    <div>
                      <span className="text-[8px] uppercase tracking-widest text-neutral-600 font-bold block mb-1">
                        Software
                      </span>
                      <span className="text-neutral-300 font-light line-clamp-1">{project.tools.slice(0, 3).join(", ")}</span>
                    </div>
                    <div>
                      <span className="text-[8px] uppercase tracking-widest text-neutral-600 font-bold block mb-1">
                        Duration
                      </span>
                      <span className="text-neutral-300 font-light">{project.duration}</span>
                    </div>
                  </div>

                  {/* Button trigger */}
                  <button
                    onClick={() => {
                      setSelectedProject(project);
                      setIsModalOpen(true);
                    }}
                    className="group inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-sans font-bold text-white hover:text-neutral-400 transition-colors"
                  >
                    Watch Reel & Overview
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Modal Link */}
        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedProject(null);
          }}
          allProjects={typedProjects}
          onSelectProject={(proj) => setSelectedProject(proj)}
        />
      </div>
    </section>
  );
}
