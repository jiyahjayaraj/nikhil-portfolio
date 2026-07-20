"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [activeWord, setActiveWord] = useState("Hello");

  useEffect(() => {
    // Disable body scroll while loading
    document.body.style.overflow = "hidden";

    const duration = 2400; // 2.4 seconds
    const intervalTime = 20;
    const steps = duration / intervalTime;
    let stepCount = 0;

    const interval = setInterval(() => {
      stepCount++;
      const currentProgress = Math.min(
        Math.round((stepCount / steps) * 100),
        100
      );
      setProgress(currentProgress);

      // Transition the active text based on progress
      if (currentProgress < 35) {
        setActiveWord("Hello");
      } else if (currentProgress >= 35 && currentProgress < 70) {
        setActiveWord("Storytelling");
      } else {
        setActiveWord("Nikhil VT");
      }

      if (stepCount >= steps) {
        clearInterval(interval);
        setTimeout(() => {
          setVisible(false);
          document.body.style.overflow = "unset";
          setTimeout(onComplete, 800); // Allow exit animations to finish
        }, 400);
      }
    }, intervalTime);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "unset";
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[99999] bg-[#050505] flex flex-col justify-between p-8 md:p-16 pointer-events-auto select-none"
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%",
            transition: { duration: 1.0, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          {/* Top Info */}
          <div className="flex justify-between items-center text-[10px] tracking-[0.25em] text-neutral-500 font-sans uppercase">
            <div>Nikhil VT • Portfolio</div>
            <div>Creative Direction ©2026</div>
          </div>

          {/* Central Animated Word Reveal */}
          <div className="flex justify-center items-center h-[200px]">
            <AnimatePresence mode="wait">
              <motion.h1
                key={activeWord}
                className={`text-center font-display font-medium text-white tracking-tight leading-none ${
                  activeWord === "Hello" || activeWord === "Storytelling"
                    ? "font-serif italic font-light text-5xl md:text-8xl text-neutral-200/90"
                    : "font-sans font-black text-6xl md:text-9xl text-white tracking-tighter uppercase"
                }`}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.215, 0.61, 0.355, 1] }}
              >
                {activeWord}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* Bottom Progress details */}
          <div className="flex flex-col gap-5 w-full">
            <div className="flex justify-between items-end">
              <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-500 font-sans">
                {progress < 100 ? "Loading cinematic works" : "Ready"}
              </span>
              <span className="font-display font-bold text-5xl md:text-8xl text-white/95 leading-none">
                {String(progress).padStart(3, "0")}
              </span>
            </div>
            
            {/* Elegant 1px progress line */}
            <div className="h-[1px] bg-neutral-900 w-full relative">
              <motion.div 
                className="h-full bg-white absolute left-0 top-0"
                style={{ width: `${progress}%` }}
                layoutId="loaderProgressBar"
                transition={{ ease: "linear" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
