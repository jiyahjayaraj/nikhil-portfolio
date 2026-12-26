"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Box, Star, User, Globe } from "lucide-react";

interface CounterProps {
  value: number;
  suffix?: string;
}

function AnimatedCounter({ value, suffix = "" }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const totalDuration = 1800; // ms
    const incrementTime = Math.max(Math.floor(totalDuration / end), 25);

    const timer = setInterval(() => {
      start += Math.ceil(end / 30);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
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
    hidden: { y: 45, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  };

  const stats = [
    { label: "Years Experience", value: 2, suffix: "+", icon: Box, isNumeric: true },
    { label: "Projects Completed", value: 25, suffix: "+", icon: Star, isNumeric: true },
    { label: "Happy Clients", value: 10, suffix: "+", icon: User, isNumeric: true },
    { label: "Open for Work", value: "Worldwide", suffix: "", icon: Globe, isNumeric: false },
  ];

  const tools = [
    {
      name: "Blender",
      icon: (
        <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center shadow-lg group-hover:scale-105 transition-all duration-300">
          <img src="/blender_icon.png" alt="Blender" className="w-full h-full object-cover" />
        </div>
      )
    },
    {
      name: "3ds Max",
      icon: (
        <div className="w-10 h-10 rounded-lg bg-neutral-900 border border-white/5 flex items-center justify-center shadow-lg group-hover:border-cyan-500/30 group-hover:bg-neutral-950 transition-all duration-300">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 18V6l6 5 6-5v12h-2.5V9.5L10 12.5 6.5 9.5V18H4z" fill="#26c6da" />
          </svg>
        </div>
      )
    },
    {
      name: "After Effects",
      icon: (
        <div className="w-10 h-10 rounded-lg bg-[#080216] border border-purple-500/20 flex items-center justify-center shadow-lg group-hover:border-purple-500/40 transition-all duration-300">
          <span className="text-[#9C94FF] font-sans font-bold text-sm tracking-tight select-none">Ae</span>
        </div>
      )
    },
    {
      name: "ZBrush",
      icon: (
        <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center shadow-lg group-hover:scale-105 transition-all duration-300">
          <img src="/zbrush_icon.png" alt="ZBrush" className="w-full h-full object-cover" />
        </div>
      )
    },
    {
      name: "Photoshop",
      icon: (
        <div className="w-10 h-10 rounded-lg bg-[#001E36] border border-blue-500/20 flex items-center justify-center shadow-lg group-hover:border-blue-500/40 transition-all duration-300">
          <span className="text-[#31A8FF] font-sans font-bold text-sm tracking-tight select-none">Ps</span>
        </div>
      )
    }
  ];

  return (
    <section id="about" className="relative pt-8 pb-6 md:pt-12 md:pb-10 bg-[#050505] px-4 sm:px-6 md:px-12 overflow-hidden">
      {/* Grid line separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="max-w-7xl mx-auto flex flex-col gap-8 md:gap-16">
        <motion.div
          className="grid lg:grid-cols-5 gap-8 lg:gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* About narrative details */}
          <motion.div className="lg:col-span-3 flex flex-col items-start" variants={itemVariants}>
            {/* Orange bullet indicator */}
            <div className="flex items-center gap-2 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EA7625]" />
              <span className="text-[10px] uppercase tracking-[0.25em] font-sans font-bold text-neutral-500">
                ABOUT ME
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif font-light tracking-tight text-white mb-6 leading-tight lining-nums">
              3D Artist. <br />
              Animating <span className="text-[#EA7625]">Ideas.</span>
            </h2>

            <p className="text-neutral-400 font-sans leading-relaxed text-sm md:text-base mb-10 max-w-xl font-light">
              I create high-quality 3D animations and visuals that tell stories, build brands, and bring ideas to life with movement and realism.
            </p>

            {/* Stats Dashboard */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 w-full mb-10 pt-6 border-t border-white/5">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                const borderClass = index === 3
                  ? ""
                  : index === 1
                    ? "md:border-r border-white/10 pr-4 md:pr-8"
                    : "border-r border-white/10 pr-4 md:pr-8";

                return (
                  <div
                    key={index}
                    className={`flex flex-col items-start text-left ${borderClass}`}
                  >
                    <Icon className="w-5 h-5 text-neutral-400 mb-3" />
                    <div className="text-2xl md:text-3xl font-sans font-semibold text-white tracking-tight leading-none mb-2">
                      {stat.isNumeric ? (
                        <AnimatedCounter value={stat.value as number} suffix={stat.suffix} />
                      ) : (
                        <span>{stat.value}</span>
                      )}
                    </div>
                    <span className="text-[10px] md:text-xs font-sans font-light text-neutral-500 uppercase tracking-wider">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Visual representation card */}
          <motion.div className="lg:col-span-2 relative w-full flex justify-center" variants={itemVariants}>
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/5 to-purple-500/5 blur-3xl -z-10" />

            {/* Main Portrait Box */}
            <div className="relative rounded-[2rem] overflow-hidden border border-white/5 aspect-[4/5] w-full max-w-[400px] bg-neutral-950 shadow-2xl">
              <img
                src="/about_portrait.png"
                alt="Nikhil VT"
                className="w-full h-full object-cover brightness-95"
                loading="lazy"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Tools container (Placed below the grid to span full-width) */}
        <motion.div
          className="w-full bg-[#0a0a0a]/80 border border-white/5 rounded-2xl p-5 md:px-8 md:py-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 shadow-xl backdrop-blur-sm"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="flex-shrink-0">
            <span className="text-[10px] md:text-[11px] font-sans font-bold tracking-[0.25em] text-neutral-500 uppercase">
              TOOLS I WORK WITH
            </span>
          </div>

          <div className="hidden sm:block h-8 w-px bg-white/10" />

          <div className="w-full sm:w-auto sm:flex-1 flex flex-wrap items-center justify-between gap-y-4">
            {tools.map((tool) => (
              <div key={tool.name} className="flex flex-col items-center gap-1.5 group cursor-pointer">
                {tool.icon}
                <span className="text-[10px] font-sans font-light text-neutral-400 group-hover:text-white transition-colors duration-300">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
