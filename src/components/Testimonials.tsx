"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Creative Director",
      company: "VaynerMedia",
      text: "Working with Nikhil was a revelation. His editing pace is unmatched, and he has a unique eye for blending AI-generated textures into commercial layouts. Our campaign retention rate shot up by 40%!",
    },
    {
      name: "David Chen",
      role: "Independent Producer",
      company: "Aetherial Films",
      text: "Nikhil brought our indie documentary to life in DaVinci. The color grading is incredibly immersive, and his sound-design additions completely transformed the emotional resonance of the winter scenes.",
    },
    {
      name: "Elena Rostova",
      role: "Lead Event Planner",
      company: "Ubisoft",
      text: "The 3D kinetic motion graphic intro Nikhil delivered for our Esports Arena tournament was a hit. He has a brilliant eye for speed ramping and lighting simulation. Absolutely stellar work.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="relative py-24 md:py-32 bg-[#050505] px-6 md:px-12 overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-left md:text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.25em] font-sans font-bold text-neutral-500 mb-3 block">
            CLIENT FEEDBACK
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-light text-white leading-tight">
            Trusted by Creators <br />
            <span className="italic">& Directors</span>
          </h2>
        </div>

        {/* Carousel deck */}
        <div className="relative glass-panel p-8 md:p-12 rounded-3xl border border-white/5 shadow-2xl overflow-hidden min-h-[280px] flex flex-col justify-between">
          <Quote className="w-12 h-12 text-white/[0.02] absolute top-8 right-8 pointer-events-none" />

          {/* Testimonial card slider */}
          <div className="flex-grow flex items-center mb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="w-full flex flex-col gap-6"
              >
                {/* Text body */}
                <p className="text-neutral-300 font-serif font-light italic text-base md:text-xl leading-relaxed">
                  &ldquo;{testimonials[activeIndex].text}&rdquo;
                </p>

                {/* Author Info */}
                <div>
                  <h4 className="font-serif font-light text-white text-lg leading-none mb-1.5">
                    {testimonials[activeIndex].name}
                  </h4>
                  <p className="text-[9px] uppercase font-bold tracking-widest text-neutral-500 font-sans">
                    {testimonials[activeIndex].role} <span className="text-neutral-600">•</span> {testimonials[activeIndex].company}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls Bar */}
          <div className="flex justify-between items-center border-t border-white/5 pt-6">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    activeIndex === idx ? "w-6 bg-white" : "w-1.5 bg-neutral-800"
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <button
                onClick={prevTestimonial}
                className="p-2.5 rounded-full bg-white/[0.03] border border-white/10 text-white hover:bg-white hover:text-black transition-colors duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-2.5 rounded-full bg-white/[0.03] border border-white/10 text-white hover:bg-white hover:text-black transition-colors duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
