"use client";

import { Search, Compass, Film, Zap, Brain, Sparkles } from "lucide-react";

export default function Timeline() {
  const steps = [
    {
      title: "Discovery & Strategy",
      subtitle: "Phase 01",
      description: "Understanding your story goals, audience, and mood requirements. We outline stylistic references and define the visual pacing.",
      icon: Search,
    },
    {
      title: "Concept & Storyboarding",
      subtitle: "Phase 02",
      description: "Drafting structural script treatments, blocking key frame beats, and creating visual moodboards to align visual direction before production.",
      icon: Compass,
    },
    {
      title: "Editing & Rhythmic Assembly",
      subtitle: "Phase 03",
      description: "Selecting prime assets, crafting rough assembly cuts, laying down primary music tracks, and editing rhythm to hit audio-visual narrative beats.",
      icon: Film,
    },
    {
      title: "Motion Design & VFX",
      subtitle: "Phase 04",
      description: "Adding custom typography animation, complex 2D/3D shapes, lighting accents, speed ramping, and CGI simulations inside After Effects and Blender.",
      icon: Zap,
    },
    {
      title: "AI Generative Enhancement",
      subtitle: "Phase 05",
      description: "Fusing cutting-edge AI models (Midjourney, Runway Gen-2, Stable Diffusion) to create dreamlike frames, upscale textures, and neural renders.",
      icon: Brain,
    },
    {
      title: "Color Grading & Mastering",
      subtitle: "Phase 06",
      description: "Fine-tuning visual palettes in DaVinci Resolve, mastering high-fidelity audio levels, and rendering 4K deliverables tailored for global distribution.",
      icon: Sparkles,
    },
  ];

  return (
    <section id="process" className="relative py-24 md:py-32 bg-[#050505] px-6 md:px-12 overflow-hidden">
      
      {/* Glow decorative spot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.015] filter blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-left md:text-center mb-20">
          <span className="text-[10px] uppercase tracking-[0.25em] font-sans font-bold text-neutral-500 mb-3 block">
            HOW I WORK
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-light text-white leading-tight">
            The Creative <br />
            <span className="italic">Production Process</span>
          </h2>
        </div>

        {/* Timeline body */}
        <div className="relative">
          {/* Main Path Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2" />

          {/* Timeline steps list */}
          <div className="flex flex-col gap-12 md:gap-16">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`flex flex-col md:flex-row items-start md:items-center relative ${
                    isEven ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Node Point */}
                  <div className="absolute left-4 md:left-1/2 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#050505] -translate-x-1/2 z-10 shadow-[0_0_10px_rgba(255,255,255,0.6)]" />

                  {/* Card Container */}
                  <div
                    className={`w-full md:w-[45%] pl-10 md:pl-0 ${
                      isEven ? "md:pr-10" : "md:pl-10"
                    }`}
                  >
                    <div className="glass-panel p-6 rounded-2xl border border-white/5 shadow-xl hover:border-white/20 hover:bg-white/[0.01] transition-all duration-300 group">
                      
                      {/* Subtitle & Icon header */}
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-[9px] uppercase font-bold tracking-widest text-neutral-500 font-mono">
                          {step.subtitle}
                        </span>
                        <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-neutral-400 group-hover:scale-105 transition-transform duration-300">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                      </div>

                      {/* Title & Desc */}
                      <h3 className="text-lg font-serif font-light text-white mb-2 group-hover:text-neutral-300 transition-colors duration-300">
                        {step.title}
                      </h3>
                      <p className="text-neutral-400 font-sans text-xs leading-relaxed font-light">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
