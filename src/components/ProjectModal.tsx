"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, User, Calendar, Film, CheckCircle, Play } from "lucide-react";
import { Project } from "@/types";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  allProjects: Project[];
  onSelectProject: (p: Project) => void;
}

export default function ProjectModal({
  project,
  isOpen,
  onClose,
  allProjects,
  onSelectProject,
}: ProjectModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Lock and unlock scroll on body
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!project) return null;

  // Filter projects to get related (same category, excluding current one)
  const relatedProjects = allProjects
    .filter((p) => p.category === project.category && p.id !== project.id)
    .slice(0, 3);

  const isEmbedVideo = (url: string) => {
    return url.includes("youtube.com") || url.includes("youtu.be") || url.includes("vimeo.com") || url.includes("embed");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] flex justify-center items-start bg-black/95 backdrop-blur-2xl overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          ref={containerRef}
          onClick={onClose}
          data-cursor="close"
        >
          {/* Main Modal Wrapper (Stops propagation so content clicks don't close it) */}
          <div 
            className="min-h-screen w-full flex flex-col items-center justify-start p-4 md:p-12 relative cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            
            {/* Close Button */}
            <button
              onClick={onClose}
              className="fixed top-6 right-6 md:top-10 md:right-10 z-[10000] p-3 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white hover:text-black transition-all hover:scale-110 duration-300"
              aria-label="Close modal"
              data-cursor="close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content Container */}
            <motion.div
              className="w-full max-w-5xl mt-12 md:mt-16 flex flex-col gap-8 md:gap-12"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              
              {/* Cinematic Video Player or Image Section */}
              <div className="w-full aspect-video rounded-2xl overflow-hidden border border-white/5 bg-neutral-950 relative shadow-2xl">
                {project.fullVideo && isEmbedVideo(project.fullVideo) ? (
                  <iframe
                    src={project.fullVideo}
                    title={project.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : project.fullVideo && project.fullVideo.endsWith(".mp4") ? (
                  <video
                    src={project.fullVideo}
                    controls
                    autoPlay
                    className="w-full h-full object-contain"
                    poster={project.coverImage}
                  />
                ) : (
                  <img
                    src={project.coverImage || project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* Title & Category Branding */}
              <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/5 pb-8 gap-4">
                <div>
                  <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-500 font-sans">
                    {project.category}
                  </span>
                  <h2 className="text-3xl md:text-5xl font-serif font-light tracking-tight mt-2 text-white">
                    {project.title}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full text-[9px] uppercase font-semibold tracking-wider bg-white/5 border border-white/10 text-neutral-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Description & Project Meta Panel */}
              <div className="grid md:grid-cols-3 gap-8 md:gap-12">
                {/* Description - left 2 columns */}
                <div className="md:col-span-2 flex flex-col gap-6">
                  <h3 className="text-lg font-serif font-light text-neutral-200">The Story</h3>
                  <p className="text-neutral-400 font-sans leading-relaxed text-xs md:text-sm font-light">
                    {project.description}
                  </p>
                </div>

                {/* Metadata Card - right 1 column */}
                <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col gap-5">
                  <h3 className="text-[9px] uppercase tracking-[0.25em] font-sans font-bold text-neutral-500 border-b border-white/10 pb-3">
                    Project Info
                  </h3>

                  <div className="flex items-center gap-3 text-xs">
                    <User className="w-4 h-4 text-neutral-400" />
                    <div>
                      <p className="text-[8px] text-neutral-500 uppercase tracking-widest leading-none mb-1">Client</p>
                      <p className="font-sans font-light text-neutral-200">{project.client}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs">
                    <Film className="w-4 h-4 text-neutral-400" />
                    <div>
                      <p className="text-[8px] text-neutral-500 uppercase tracking-widest leading-none mb-1">Role</p>
                      <p className="font-sans font-light text-neutral-200">{project.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs">
                    <Calendar className="w-4 h-4 text-neutral-400" />
                    <div>
                      <p className="text-[8px] text-neutral-500 uppercase tracking-widest leading-none mb-1">Year</p>
                      <p className="font-sans font-light text-neutral-200">{project.year}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs">
                    <Clock className="w-4 h-4 text-neutral-400" />
                    <div>
                      <p className="text-[8px] text-neutral-500 uppercase tracking-widest leading-none mb-1">Duration</p>
                      <p className="font-sans font-light text-neutral-200">{project.duration}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tools Used Section */}
              <div className="flex flex-col gap-4">
                <h3 className="text-[9px] uppercase tracking-[0.25em] font-sans font-bold text-neutral-500">
                  Software & Pipeline
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <div
                      key={tool}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/[0.05] flex items-center gap-2 text-xs font-sans text-neutral-300 font-light"
                    >
                      {tool === "Blender" ? (
                        <img src="/blender_icon.png" alt="Blender" className="w-3.5 h-3.5 object-contain rounded-[2px]" />
                      ) : tool === "ZBrush" ? (
                        <img src="/zbrush_icon.png" alt="ZBrush" className="w-3.5 h-3.5 object-contain rounded-[2px]" />
                      ) : (
                        <CheckCircle className="w-3 h-3 text-white/40" />
                      )}
                      <span>{tool}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gallery Section */}
              {project.galleryImages && project.galleryImages.length > 0 && (
                <div className="flex flex-col gap-6">
                  <h3 className="text-lg font-serif font-light text-neutral-200">Visual Gallery</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {project.galleryImages.map((img, idx) => (
                      <div
                        key={idx}
                        className="aspect-[16/10] rounded-xl overflow-hidden border border-white/5 relative group bg-neutral-950 shadow-lg"
                      >
                        <img
                          src={img}
                          alt={`${project.title} Screenshot ${idx + 1}`}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Projects Section */}
              {relatedProjects.length > 0 && (
                <div className="flex flex-col gap-6 border-t border-white/5 pt-12 mt-4">
                  <h3 className="text-lg font-serif font-light text-neutral-200">Related Works</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {relatedProjects.map((rp) => (
                      <div
                        key={rp.id}
                        onClick={() => {
                          onSelectProject(rp);
                          containerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="glass-panel glass-panel-hover rounded-2xl overflow-hidden cursor-pointer group flex flex-col"
                      >
                        {/* Thumbnail */}
                        <div className="aspect-video w-full overflow-hidden relative border-b border-white/5 bg-neutral-950 flex items-center justify-center">
                          {!rp.coverImage && rp.thumbnail.endsWith(".mp4") ? (
                            <div className="w-full h-full bg-gradient-to-br from-neutral-900 via-neutral-950 to-black flex flex-col items-center justify-center relative select-none">
                              {/* Grid pattern */}
                              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:12px_12px] pointer-events-none" />
                              <Play className="w-5 h-5 text-neutral-500 group-hover:text-white transition-colors duration-300 fill-current" />
                            </div>
                          ) : (
                            <img
                              src={rp.coverImage || rp.thumbnail}
                              alt={rp.title}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              loading="lazy"
                            />
                          )}
                        </div>
                        {/* Text */}
                        <div className="p-4 flex-grow flex flex-col justify-between">
                          <div>
                            <span className="text-[8px] uppercase tracking-widest text-neutral-500 font-sans">
                              {rp.category}
                            </span>
                            <h4 className="text-sm font-serif font-light mt-1.5 text-neutral-200 group-hover:text-white transition-colors">
                              {rp.title}
                            </h4>
                          </div>
                          <span className="text-[9px] text-neutral-500 font-mono mt-3 self-end">
                            {rp.year}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
