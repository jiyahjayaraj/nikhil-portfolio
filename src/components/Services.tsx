"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";

interface ServiceItemProps {
  index: number;
  title: string;
  description: string;
  videoUrl: string;
}

function ServiceCard({ index, title, description, videoUrl }: ServiceItemProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });
  const [loadVideo, setLoadVideo] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    timerRef.current = setTimeout(() => {
      setLoadVideo(true);
    }, 250);
  };

  const handleMouseLeave = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setLoadVideo(false);
  };

  const isReverse = index % 2 !== 0;

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`flex flex-col ${
        isReverse ? "lg:flex-row-reverse" : "lg:flex-row"
      } items-center justify-between gap-8 lg:gap-16 py-12 border-b border-border-color transition-opacity duration-700 ${
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Video Block */}
      <div className="w-full lg:w-[45%] flex justify-center">
        <div className="relative w-full max-w-[500px] aspect-video bg-surface rounded-[1.5625rem] overflow-hidden border border-border-color shadow-lg transition-transform duration-500 hover:scale-[1.02]">
          
          {/* Visual Placeholder: Shown by default or when video is loading */}
          <div className={`absolute inset-0 bg-radial from-neutral-900 to-black flex items-center justify-center select-none transition-opacity duration-500 ${
            loadVideo ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}>
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
            <div className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center transition-all duration-300">
              <div className="w-2 h-2 bg-white rounded-full opacity-60 animate-ping absolute" />
              <div className="w-2 h-2 bg-white rounded-full opacity-80" />
            </div>
            <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-black/60 text-[9px] tracking-widest text-text-secondary uppercase font-sans font-light">
              Hover to Load
            </div>
          </div>

          {/* Video element: Rendered only on hover intent */}
          {loadVideo && (
            <video
              className="w-full h-full object-cover animate-fade-in"
              src={videoUrl}
              autoPlay
              loop
              muted
              playsInline
            />
          )}

          {loadVideo && (
            <div className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-black/60 text-[9px] tracking-widest text-white uppercase font-sans font-light pointer-events-none">
              Playing Preview
            </div>
          )}
        </div>
      </div>

      {/* Content Block */}
      <div className="w-full lg:w-[50%] flex flex-col justify-center text-left">
        <h3 className="font-serif font-normal text-2xl md:text-3xl text-text-primary mb-4 leading-snug">
          {title}
        </h3>
        <p className="text-[1rem] font-light leading-[1.8] text-text-secondary">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Services() {
  const serviceCatalogue = [
    {
      title: "Premium Video Editing & Story Pacing",
      description: "High-impact storytelling, rhythmic pacing, and seamless edits for commercials, short films, and social campaigns.",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-man-holding-a-video-camera-filming-at-night-42261-large.mp4"
    },
    {
      title: "Cinematic Motion Graphics & Visual Effects",
      description: "Dynamic, eye-catching 2D/3D typography, particle simulations, and vector animations styled inside After Effects.",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-stars-and-particles-moving-in-deep-space-4395-large.mp4"
    },
    {
      title: "Generative AI Video Production",
      description: "Advanced generative workflows combining Midjourney, Runway, and Stable Diffusion to construct dreamlike spaces and cosmic concepts.",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-nebula-in-outer-space-4414-large.mp4"
    },
    {
      title: "Post-Production Finishing & Color Grading",
      description: "High-fidelity detailing, professional noise reduction, and tailored color palettes in DaVinci Resolve.",
      videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-abstract-glowing-lines-on-black-background-40094-large.mp4"
    }
  ];

  return (
    <section id="services" className="relative py-20 lg:py-32 px-6 lg:px-16 border-b border-border-color">
      <div className="max-w-[1360px] mx-auto">
        {/* Section Title */}
        <div className="text-left mb-16">
          <h2 className="font-serif italic font-normal text-3xl md:text-4xl text-text-primary">
            What I can do for you
          </h2>
        </div>

        {/* Services Alternating Rows */}
        <div className="flex flex-col">
          {serviceCatalogue.map((item, idx) => (
            <ServiceCard
              key={idx}
              index={idx}
              title={item.title}
              description={item.description}
              videoUrl={item.videoUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
