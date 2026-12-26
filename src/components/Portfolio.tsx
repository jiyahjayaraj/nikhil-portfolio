"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Project } from "@/types";
import ProjectModal from "./ProjectModal";
import portfolioData from "@/data/portfolio.json";
import { ArrowUpRight, Play } from "lucide-react";

const typedProjects = portfolioData as Project[];

// Production Animation Card (Aspect-Video, hover autoplay video, clean tech metadata below)
function ProductionCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const [loadVideo, setLoadVideo] = useState(false);
  const isVideoThumbnail = project.thumbnail.endsWith(".mp4");

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    timerRef.current = setTimeout(() => {
      setLoadVideo(true);
    }, 250); // Intent delay
  };

  const handleMouseLeave = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setLoadVideo(false);
  };

  return (
    <motion.div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onOpen}
      className="group cursor-pointer select-none text-left flex flex-col w-full"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative aspect-[16/9] w-full bg-surface rounded-[1.5625rem] overflow-hidden border border-border-color shadow-lg group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] group-hover:border-text-secondary/20 transition-all duration-500">
        
        {/* Cover Image or dark cinematic placeholder displayed by default */}
        {!project.coverImage && isVideoThumbnail ? (
          <div className="w-full h-full bg-gradient-to-br from-neutral-900 via-neutral-950 to-black flex flex-col items-center justify-center relative select-none">
            {/* Subtle background glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(246,48,73,0.08),transparent_70%)] pointer-events-none" />
            
            {/* Grid pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

            {/* Central Play Icon */}
            <div className="flex flex-col items-center justify-center gap-3 relative z-10 transition-transform duration-500 group-hover:scale-105">
              <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-text-secondary group-hover:text-highlight group-hover:border-highlight/30 transition-all duration-300 shadow-inner">
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </div>
              <span className="text-[10px] font-sans font-medium tracking-[0.15em] text-text-secondary/50 uppercase select-none group-hover:text-text-secondary/80 transition-colors duration-300">
                Hover to Preview
              </span>
            </div>
          </div>
        ) : (
          <img
            src={project.coverImage || project.thumbnail}
            alt={project.title}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
              loadVideo && isVideoThumbnail ? "opacity-0 absolute pointer-events-none" : "opacity-100"
            }`}
            loading="lazy"
          />
        )}

        {/* Video mounted only on active intent hover */}
        {loadVideo && isVideoThumbnail && (
          <video
            src={project.thumbnail}
            muted
            loop
            playsInline
            autoPlay
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}
        
        {/* Arrow overlay */}
        <div className="absolute bottom-5 right-5 p-3 rounded-full bg-surface/90 backdrop-blur-md border border-border-color text-text-primary opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-400 z-10">
          <ArrowUpRight className="w-5 h-5" />
        </div>

        {/* Top category label */}
        <div className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/5 text-[10px] font-sans font-light tracking-widest text-text-secondary uppercase select-none">
          {project.client}
        </div>
      </div>

      <div className="flex justify-between items-start pt-5 px-1.5">
        <div className="flex flex-col gap-1">
          <h4 className="font-serif font-light text-[1.35rem] text-text-secondary group-hover:text-text-primary transition-colors duration-300 leading-tight">
            {project.title}
          </h4>
          <p className="text-[11px] font-sans font-light tracking-wide text-text-secondary/60">
            {project.role} &bull; {project.tags.slice(0, 2).join(" / ")}
          </p>
        </div>
        <span className="text-[12px] font-mono font-light text-text-secondary/50 pt-1">
          {project.year}
        </span>
      </div>
    </motion.div>
  );
}

// Story-Based Animation Card (Alternating text & large cinematic video layout)
function StoryCard({ project, onOpen, index }: { project: Project; onOpen: () => void; index: number }) {
  const [loadVideo, setLoadVideo] = useState(false);
  const isVideoThumbnail = project.thumbnail.endsWith(".mp4");
  const isEven = index % 2 === 0;

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    timerRef.current = setTimeout(() => {
      setLoadVideo(true);
    }, 250); // Intent delay
  };

  const handleMouseLeave = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setLoadVideo(false);
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-6 sm:gap-8 lg:gap-16 items-center w-full py-6 sm:py-10 lg:py-16 border-b border-border-color/40 last:border-b-0`}
    >
      {/* Media Block */}
      <div 
        onClick={onOpen}
        className="w-full lg:w-1/2 cursor-pointer select-none group relative aspect-video rounded-[1.5625rem] overflow-hidden border border-border-color bg-surface shadow-lg group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)] transition-all duration-500"
      >
        {/* Cover Image or dark cinematic placeholder displayed by default */}
        {!project.coverImage && isVideoThumbnail ? (
          <div className="w-full h-full bg-gradient-to-br from-neutral-900 via-neutral-950 to-black flex flex-col items-center justify-center relative select-none">
            {/* Subtle background glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(246,48,73,0.08),transparent_70%)] pointer-events-none" />
            
            {/* Grid pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

            {/* Central Play Icon */}
            <div className="flex flex-col items-center justify-center gap-3 relative z-10 transition-transform duration-500 group-hover:scale-105">
              <div className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-text-secondary group-hover:text-highlight group-hover:border-highlight/30 transition-all duration-300 shadow-inner">
                <Play className="w-5 h-5 fill-current ml-0.5" />
              </div>
              <span className="text-[10px] font-sans font-medium tracking-[0.15em] text-text-secondary/50 uppercase select-none group-hover:text-text-secondary/80 transition-colors duration-300">
                Hover to Preview
              </span>
            </div>
          </div>
        ) : (
          <img
            src={project.coverImage || project.thumbnail}
            alt={project.title}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
              loadVideo && isVideoThumbnail ? "opacity-0 absolute pointer-events-none" : "opacity-100"
            }`}
            loading="lazy"
          />
        )}

        {/* Video mounted only on active intent hover */}
        {loadVideo && isVideoThumbnail && (
          <video
            src={project.thumbnail}
            muted
            loop
            playsInline
            autoPlay
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500" />
        
        {/* Action indicator on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-400 bg-black/30 backdrop-blur-[2px]">
          <span className="px-5 py-2.5 rounded-full bg-white text-black text-xs uppercase font-sans tracking-widest font-semibold flex items-center gap-2 shadow-xl scale-90 group-hover:scale-100 transition-transform duration-500">
            View Showcase <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>

      {/* Details Block */}
      <div className="w-full lg:w-1/2 flex flex-col text-left justify-center">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-[10px] font-mono tracking-widest text-highlight uppercase bg-highlight/10 px-3 py-1 rounded-full">
            {project.category}
          </span>
          <span className="text-text-secondary/40 text-xs font-mono">&bull;</span>
          <span className="text-text-secondary/50 font-mono text-[11px] uppercase tracking-wider">
            No. 0{index + 1}
          </span>
        </div>

        <h4 className="font-serif font-normal text-3xl md:text-4xl text-text-primary mb-4 leading-tight">
          {project.title}
        </h4>
        
        <p className="text-text-secondary font-sans font-light text-sm leading-relaxed mb-6 lg:max-w-[500px]">
          {project.description}
        </p>

        {/* Meta Info Grid */}
        <div className="grid grid-cols-3 gap-4 border-y border-border-color py-5 mb-6 text-[12px] font-sans font-light">
          <div>
            <p className="text-[9px] text-text-secondary/40 uppercase tracking-widest mb-1.5">Client</p>
            <p className="text-text-secondary font-medium">{project.client}</p>
          </div>
          <div>
            <p className="text-[9px] text-text-secondary/40 uppercase tracking-widest mb-1.5">Role</p>
            <p className="text-text-secondary font-medium">{project.role}</p>
          </div>
          <div>
            <p className="text-[9px] text-text-secondary/40 uppercase tracking-widest mb-1.5">Year</p>
            <p className="text-text-secondary font-mono font-medium">{project.year}</p>
          </div>
        </div>

        {/* Pipeline Tools */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tools.map((tool) => (
            <span 
              key={tool}
              className="text-[10px] uppercase font-sans tracking-wide px-3 py-1 bg-surface border border-border-color text-text-secondary/80 rounded-full flex items-center gap-1.5"
            >
              {tool === "Blender" && (
                <img src="/blender_icon.png" alt="Blender" className="w-3.5 h-3.5 object-contain rounded-[2px]" />
              )}
              {tool === "ZBrush" && (
                <img src="/zbrush_icon.png" alt="ZBrush" className="w-3.5 h-3.5 object-contain rounded-[2px]" />
              )}
              {tool}
            </span>
          ))}
        </div>

        <button
          onClick={onOpen}
          className="flex items-center gap-2 text-xs uppercase font-sans tracking-widest font-semibold text-text-primary hover:text-highlight transition-colors w-fit border-b border-text-primary/20 pb-1 hover:border-highlight/40 cursor-pointer"
        >
          Explore case study <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

// 3D Images Card (Square minimal image layout, premium blur overlay on hover)
function Image3DCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <motion.div
      onClick={onOpen}
      className="group cursor-pointer select-none relative aspect-square rounded-[1.5625rem] overflow-hidden border border-border-color bg-surface shadow-lg"
      whileHover={{ scale: 0.98 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <img
        src={project.thumbnail}
        alt={project.title}
        className="w-full h-full object-cover transition-transform duration-700 ease-out scale-100 group-hover:scale-105"
        loading="lazy"
      />

      {/* Premium blur panel sliding overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-between p-8 text-left">
        <div className="flex justify-between items-start">
          <span className="text-[9px] uppercase tracking-widest text-text-secondary/50 font-mono">
            3D Rendering &bull; {project.year}
          </span>
          <span className="text-[10px] font-sans font-light bg-white/10 px-2.5 py-0.5 rounded-md text-text-primary border border-white/5">
            CGI
          </span>
        </div>

        <div>
          <h4 className="font-serif font-light text-2xl text-text-primary mb-2">
            {project.title}
          </h4>
          <p className="text-[12px] font-sans font-light text-text-secondary/80 leading-relaxed mb-4">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.tools.map((t) => (
              <span 
                key={t}
                className="text-[9px] uppercase font-mono tracking-wider bg-white/5 border border-white/10 text-text-secondary px-2 py-0.5 rounded flex items-center gap-1"
              >
                {t === "Blender" && (
                  <img src="/blender_icon.png" alt="Blender" className="w-3 h-3 object-contain rounded-[2px]" />
                )}
                {t === "ZBrush" && (
                  <img src="/zbrush_icon.png" alt="ZBrush" className="w-3 h-3 object-contain rounded-[2px]" />
                )}
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Subtle hover icon trigger */}
      <div className="absolute top-5 right-5 p-2.5 rounded-full bg-white text-black opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 delay-100 z-10 pointer-events-none">
        <ArrowUpRight className="w-4 h-4" />
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Group projects
  const productionProjects = typedProjects.filter(p => p.category === "Production Animation");
  
  // Group both "Story Based Videos" and "AI Created Videos" under Story-Based Animation
  const storyProjects = typedProjects.filter(p => p.category === "Story Based Videos" || p.category === "AI Created Videos");
  
  const images3dProjects = typedProjects.filter(p => p.category === "3D Images");

  return (
    <section id="portfolio" className="relative pt-6 pb-6 sm:pb-10 lg:pt-14 lg:pb-10 px-4 sm:px-6 lg:px-16 border-b border-border-color overflow-hidden">
      <div className="max-w-[1360px] mx-auto">
        
        {/* Section Header */}
        <div className="mb-8 sm:mb-12 lg:mb-16 pb-4 sm:pb-6 border-b border-border-color text-left">
          <h2 className="font-serif italic font-normal text-3xl sm:text-4xl md:text-5xl text-text-primary tracking-tight leading-tight">
            Selected projects & case studies
          </h2>
        </div>

        {/* 1. Production Animation Section */}
        <div className="mb-12 sm:mb-16 lg:mb-28">
          <div className="flex flex-col items-start text-left mb-10">
            <div className="flex items-center gap-2 mb-2 select-none">
              <span className="text-[9px] font-mono tracking-[0.2em] text-highlight bg-highlight/10 px-2 py-0.5 rounded">
                01
              </span>
              <span className="text-[10px] font-sans font-light tracking-[0.2em] text-text-secondary/60 uppercase">
                Visual Commercials
              </span>
            </div>
            <h3 className="font-serif italic font-normal text-2xl md:text-3xl text-text-primary">
              Production Animation
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8 lg:gap-12">
            {productionProjects.map((project) => (
              <ProductionCard
                key={project.id}
                project={project}
                onOpen={() => {
                  setSelectedProject(project);
                  setIsModalOpen(true);
                }}
              />
            ))}
          </div>
        </div>

        {/* 2. Story Based Animation Section */}
        <div className="mb-12 sm:mb-16 lg:mb-28">
          <div className="flex flex-col items-start text-left mb-10">
            <div className="flex items-center gap-2 mb-2 select-none">
              <span className="text-[9px] font-mono tracking-[0.2em] text-highlight bg-highlight/10 px-2 py-0.5 rounded">
                02
              </span>
              <span className="text-[10px] font-sans font-light tracking-[0.2em] text-text-secondary/60 uppercase">
                Narrative Shorts
              </span>
            </div>
            <h3 className="font-serif italic font-normal text-2xl md:text-3xl text-text-primary">
              Story-Based Animation
            </h3>
          </div>

          <div className="flex flex-col gap-4">
            {storyProjects.map((project, idx) => (
              <StoryCard
                key={project.id}
                project={project}
                index={idx}
                onOpen={() => {
                  setSelectedProject(project);
                  setIsModalOpen(true);
                }}
              />
            ))}
          </div>
        </div>

        {/* 3. 3D Images Section */}
        <div className="mb-12 sm:mb-16 lg:mb-28">
          <div className="flex flex-col items-start text-left mb-10">
            <div className="flex items-center gap-2 mb-2 select-none">
              <span className="text-[9px] font-mono tracking-[0.2em] text-highlight bg-highlight/10 px-2 py-0.5 rounded">
                03
              </span>
              <span className="text-[10px] font-sans font-light tracking-[0.2em] text-text-secondary/60 uppercase">
                CGI & Renders
              </span>
            </div>
            <h3 className="font-serif italic font-normal text-2xl md:text-3xl text-text-primary">
              3D Images
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row justify-start gap-5 sm:gap-6 lg:gap-8 max-w-4xl">
            {images3dProjects.map((project) => (
              <div key={project.id} className="w-full sm:w-[400px] max-w-full">
                <Image3DCard
                  project={project}
                  onOpen={() => {
                    setSelectedProject(project);
                    setIsModalOpen(true);
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Fullscreen Video/Detail Modal */}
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
