"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Trigger loaded state after component mounting
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  // Watermark "Hello" watermark coordinates slide
  const helloVariantsDesktop = {
    hidden: {
      fontSize: "clamp(120px, 28vw, 360px)",
      left: "45vw",
      top: "30vh",
      translateX: "-50%",
      translateY: "-50%",
      opacity: 1
    },
    visible: {
      fontSize: "12.5rem",
      left: "-0.75rem",
      top: "-5.625rem",
      translateX: "0%",
      translateY: "0%",
      opacity: 0.1,
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
      }
    }
  };

  const helloVariantsMobile = {
    hidden: {
      fontSize: "clamp(60px, 20vw, 120px)",
      left: "50%",
      top: "20vh",
      translateX: "-50%",
      translateY: "-50%",
      opacity: 1
    },
    visible: {
      fontSize: "clamp(4.25rem, 20vw, 7rem)",
      left: "50%",
      top: "-1.25rem",
      translateX: "-50%",
      translateY: "0%",
      opacity: 0.08,
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
      }
    }
  };

  const revealVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay,
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
      }
    })
  };

  return (
    <section
      id="home"
      className="relative min-h-0 lg:min-h-[85vh] flex items-center justify-center overflow-hidden px-3.5 sm:px-6 lg:px-16 pt-12 sm:pt-16 md:pt-32 pb-4 sm:pb-6 lg:py-16"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none opacity-40 z-0" />

      {/* Hero Layout Container */}
      <div className="w-full max-w-[1360px] mx-auto relative z-10">
        
        {/* ========================================== */}
        {/* MOBILE & TABLET LAYOUT (< lg breakpoint)   */}
        {/* Clearly Visible Video Card Background      */}
        {/* ========================================== */}
        <div className="lg:hidden flex flex-col items-center text-center w-full select-none pt-1">
          
          {/* 1. Subheading & Watermark */}
          <div className="relative mb-2 w-full flex flex-col items-center">
            <AnimatePresence>
              {isLoaded && (
                <motion.div
                  className="absolute pointer-events-none font-sans font-light select-none text-text-primary z-0 whitespace-nowrap"
                  variants={helloVariantsMobile}
                  initial="hidden"
                  animate="visible"
                >
                  Hello
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              className="text-[0.9375rem] sm:text-[1.15rem] font-normal leading-[1.5] text-text-secondary z-10 relative pt-1"
              variants={revealVariants}
              initial="hidden"
              animate={isLoaded ? "visible" : "hidden"}
              custom={1.5}
            >
              I&apos;m Nikhil VT,
            </motion.div>
          </div>

          {/* 2. Hero Title */}
          <motion.h1
            className="font-serif font-normal text-[1.75rem] sm:text-[2.5rem] leading-[1.22] sm:leading-[1.3] tracking-[0.01em] text-text-primary mb-3 sm:mb-4 relative z-10 lining-nums max-w-full sm:max-w-xl px-1"
            variants={revealVariants}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
            custom={1.65}
          >
            3D Artist <span className="font-sans font-light text-text-secondary/70">-</span> <UnderlineHighlight delay={1.8}>Modeling</UnderlineHighlight>,{" "}
            <UnderlineHighlight delay={2.1}>Rendering</UnderlineHighlight> &{" "}
            <UnderlineHighlight delay={2.4}>Visual Production</UnderlineHighlight>
          </motion.h1>

          {/* 3. Description Card with CLEARLY VISIBLE Live Video Background */}
          <motion.div
            className="w-full max-w-none sm:max-w-[540px] my-1.5 sm:my-4 relative z-10 px-0.5 sm:px-0"
            variants={revealVariants}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
            custom={1.8}
          >
            <div className="relative rounded-[18px] sm:rounded-[24px] overflow-hidden border border-white/20 shadow-[0_16px_40px_rgba(0,0,0,0.8)] bg-[#050505] p-4 sm:p-8">
              
              {/* Live Looping Video Background (High Opacity + 45% Overlay) */}
              <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <video
                  className="w-full h-full object-cover opacity-85 scale-105"
                  src="/portfolio/sqr.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                />
                {/* 45% Dark Glassmorphism Overlay */}
                <div className="absolute inset-0 bg-black/45 backdrop-blur-[0.5px]" />
              </div>

              {/* Readable Description Text on top */}
              <p className="relative z-20 text-[0.875rem] sm:text-[1.125rem] font-medium leading-[1.55] text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] text-center">
                I craft high-impact 3D animations, photorealistic product renders, and immersive visual productions.
                Backed by years of CGI experience, I combine detailed modeling with advanced lighting and texturing in <strong className="font-semibold text-white underline underline-offset-2 decoration-highlight">Blender</strong>, <strong className="font-semibold text-white underline underline-offset-2 decoration-highlight">3ds Max</strong>, <strong className="font-semibold text-white underline underline-offset-2 decoration-highlight">ZBrush</strong>, and <strong className="font-semibold text-white underline underline-offset-2 decoration-highlight">Photoshop</strong> to deliver complete visual stories.
              </p>

            </div>
          </motion.div>

          {/* 4. Let's Talk Button (Directly below Description Card) */}
          <motion.div
            className="w-full flex justify-center mt-2 mb-2"
            variants={revealVariants}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
            custom={1.95}
          >
            <a
              href="#contact"
              className="btn primary group flex items-center justify-center gap-2.5 w-[88%] max-w-[340px] py-3.5 px-6 text-base font-semibold tracking-wide shadow-lg active:scale-[0.98] transition-all"
            >
              <span>Let&apos;s talk</span>
              <Play className="w-3.5 h-3.5 fill-none stroke-[2] text-current transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>

        </div>


        {/* ========================================== */}
        {/* DESKTOP LAYOUT (lg breakpoint and above)   */}
        {/* Unchanged original desktop 2-column layout */}
        {/* ========================================== */}
        <div className="hidden lg:flex flex-row items-center justify-between gap-12 select-none text-left">
          
          {/* Desktop Left Column: Text & CTA */}
          <div className="flex-1 z-10 max-w-[700px] flex flex-col pt-0">
            
            {/* Watermark and Greetings */}
            <div className="relative mb-6">
              <AnimatePresence>
                {isLoaded && (
                  <motion.div
                    className="absolute pointer-events-none font-sans font-light select-none text-text-primary hidden md:block"
                    variants={helloVariantsDesktop}
                    initial="hidden"
                    animate="visible"
                  >
                    Hello
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                className="text-[1.25rem] font-normal leading-[1.5] text-text-secondary z-10 relative pt-4"
                variants={revealVariants}
                initial="hidden"
                animate={isLoaded ? "visible" : "hidden"}
                custom={1.5}
              >
                I&apos;m Nikhil VT,
              </motion.div>
            </div>

            {/* Core Serif Title */}
            <motion.h1
              className="font-serif font-normal text-[3.125rem] leading-[1.4] tracking-[0.03em] text-text-primary mb-6 relative z-10 lining-nums"
              variants={revealVariants}
              initial="hidden"
              animate={isLoaded ? "visible" : "hidden"}
              custom={1.65}
            >
              3D Artist <span className="font-sans font-light text-text-secondary/70">-</span> <UnderlineHighlight delay={1.8}>Modeling</UnderlineHighlight>,{" "}
              <UnderlineHighlight delay={2.1}>Rendering</UnderlineHighlight> &{" "}
              <UnderlineHighlight delay={2.4}>Visual Production</UnderlineHighlight>
            </motion.h1>

            {/* Description Paragraph */}
            <motion.p
              className="text-[1.125rem] font-light leading-[1.8] text-text-secondary mb-12 relative z-10 max-w-xl"
              variants={revealVariants}
              initial="hidden"
              animate={isLoaded ? "visible" : "hidden"}
              custom={1.8}
            >
              I craft high-impact 3D animations, photorealistic product renders, and immersive visual productions.
              Backed by years of CGI experience, I combine detailed modeling with advanced lighting and texturing in <strong className="font-semibold text-text-primary">Blender</strong>, <strong className="font-semibold text-text-primary">3ds Max</strong>, <strong className="font-semibold text-text-primary">ZBrush</strong>, and <strong className="font-semibold text-text-primary">Photoshop</strong> to deliver complete visual stories.
            </motion.p>

            {/* CTA & Elsewhere */}
            <div className="flex items-center justify-between gap-6 relative z-10 border-t border-border-color pt-6">
              
              {/* Socials */}
              <motion.div
                className="flex flex-col gap-2"
                variants={revealVariants}
                initial="hidden"
                animate={isLoaded ? "visible" : "hidden"}
                custom={2.1}
              >
                <span className="text-[0.875rem] font-normal text-text-secondary uppercase tracking-[0.06em]">
                  Elsewhere
                </span>
                <ul className="flex items-center gap-4 text-[1.4rem] text-text-secondary">
                  <li>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-text-primary transition-colors"
                    >
                      <i className="fa-brands fa-linkedin-in"></i>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://behance.net"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-text-primary transition-colors"
                    >
                      <i className="fa-brands fa-square-behance"></i>
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-text-primary transition-colors"
                    >
                      <i className="fa-brands fa-instagram"></i>
                    </a>
                  </li>
                </ul>
              </motion.div>

              {/* Let's talk Button */}
              <motion.div
                className="flex items-center"
                variants={revealVariants}
                initial="hidden"
                animate={isLoaded ? "visible" : "hidden"}
                custom={2.25}
              >
                <a href="#contact" className="btn primary group flex items-center justify-center gap-2">
                  <span>Let&apos;s talk</span>
                  <Play className="w-3 h-3 fill-none stroke-[2] text-current transition-transform group-hover:translate-x-0.5" />
                </a>
              </motion.div>

            </div>
          </div>

          {/* Desktop Right Column: Hero Video */}
          <motion.div
            className="flex-1 flex justify-end w-auto relative z-10 opacity-100 pointer-events-auto"
            variants={revealVariants}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
            custom={1.95}
          >
            <div className="bg-surface rounded-[25px] w-[500px] h-[500px] overflow-hidden relative border border-border-color shadow-2xl">
              <video
                className="w-full h-full object-cover"
                src="/portfolio/sqr.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
              />
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}


// Custom Draw Underline SVG Annotation
function UnderlineHighlight({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        className="absolute left-0 bottom-[-4px] w-full h-[6px] overflow-visible pointer-events-none"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M 0,5 Q 50,9 100,5 Q 50,1 0,5"
          fill="none"
          stroke="var(--highlight)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay }}
        />
      </svg>
    </span>
  );
}
