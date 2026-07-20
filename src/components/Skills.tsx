"use client";

import { motion } from "framer-motion";
import { Cpu, HardDrive, LayoutTemplate } from "lucide-react";

export default function Skills() {
  const categories = [
    {
      title: "Core Capabilities",
      icon: LayoutTemplate,
      skills: [
        { name: "Video Editing", level: "95%" },
        { name: "Motion Graphics", level: "90%" },
        { name: "Storyboarding", level: "85%" },
        { name: "Color Grading", level: "90%" },
        { name: "Visual Effects (VFX)", level: "80%" },
      ],
    },
    {
      title: "Software Expertise",
      icon: HardDrive,
      skills: [
        { name: "Adobe Premiere Pro", level: "98%" },
        { name: "After Effects", level: "92%" },
        { name: "DaVinci Resolve", level: "90%" },
        { name: "Photoshop", level: "95%" },
        { name: "Illustrator", level: "88%" },
        { name: "Blender 3D", level: "82%" },
      ],
    },
    {
      title: "AI Generative Pipeline",
      icon: Cpu,
      skills: [
        { name: "Runway Gen-2/3", level: "90%" },
        { name: "Midjourney v6", level: "95%" },
        { name: "Stable Diffusion", level: "85%" },
        { name: "Topaz AI Video", level: "92%" },
        { name: "ChatGPT / LLMs", level: "90%" },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 35, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section className="relative py-24 md:py-32 bg-[#050505] px-6 md:px-12">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-left md:text-center mb-20">
          <span className="text-[10px] uppercase tracking-[0.25em] font-sans font-bold text-neutral-500 mb-3 block">
            SKILLSET MATRIX
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-light text-white leading-tight">
            Creative Arsenal & <br />
            <span className="italic">Technical Pipeline</span>
          </h2>
        </div>

        {/* Skill Panels Grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 items-start"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {categories.map((cat, idx) => {
            const Icon = cat.icon;

            return (
              <motion.div
                key={idx}
                className="glass-panel p-6 md:p-8 rounded-2xl border border-white/5 flex flex-col gap-6 shadow-xl relative"
                variants={itemVariants}
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                  <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-neutral-400">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif font-light text-lg text-white">
                    {cat.title}
                  </h3>
                </div>

                {/* Skills Progress Lines */}
                <div className="flex flex-col gap-5">
                  {cat.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="flex flex-col gap-2 group">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-sans font-light text-neutral-300 group-hover:text-white transition-colors duration-300">
                          {skill.name}
                        </span>
                        <span className="font-mono text-neutral-500 font-bold">
                          {skill.level}
                        </span>
                      </div>
                      
                      {/* Bar Background */}
                      <div className="h-[2px] w-full bg-neutral-900 overflow-hidden relative border border-white/[0.02]">
                        {/* Bar fill */}
                        <motion.div
                          className="h-full bg-white absolute left-0 top-0"
                          initial={{ width: 0 }}
                          whileInView={{ width: skill.level }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: sIdx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
