"use client";

import { useRef } from "react";

interface StoreItemProps {
  name: string;
  url: string;
  imgUrl: string;
  index: number;
}

function StoreItem({ name, url, imgUrl, index }: StoreItemProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col items-center justify-center p-8 bg-surface border border-border-color rounded-[1.5625rem] shadow-sm transition-all duration-300 hover:scale-[1.03] hover:shadow-md"
    >
      {/* Brand Image Wrapper */}
      <div className="h-16 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105">
        <img
          src={imgUrl}
          alt={name}
          className="max-h-12 w-auto object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-300 dark:invert"
        />
      </div>

      {/* Brand Name */}
      <span className="text-[0.8125rem] uppercase font-light tracking-[0.1em] text-text-secondary group-hover:text-text-primary transition-colors duration-300">
        {name}
      </span>
    </a>
  );
}

export default function Store() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const marketplaces = [
    {
      name: "Gumroad",
      url: "https://gumroad.com",
      imgUrl: "https://res.cloudinary.com/erdp-me/image/upload/f_auto/q_auto/Marketplace/gumroad.png"
    },
    {
      name: "Envato Elements",
      url: "https://elements.envato.com",
      imgUrl: "https://res.cloudinary.com/erdp-me/image/upload/f_auto/q_auto/Marketplace/envato.png"
    },
    {
      name: "Premiere Store",
      url: "#",
      imgUrl: "https://res.cloudinary.com/erdp-me/image/upload/f_auto/q_auto/Marketplace/erdp-store-light.png"
    },
    {
      name: "Creative Market",
      url: "https://creativemarket.com",
      imgUrl: "https://res.cloudinary.com/erdp-me/image/upload/f_auto/q_auto/Marketplace/cm-light.png"
    }
  ];

  return (
    <section id="store" className="relative py-20 lg:py-32 px-6 lg:px-16 border-b border-border-color">
      <div className="max-w-[1360px] mx-auto" ref={containerRef}>
        
        {/* Section Title */}
        <div className="text-left mb-16">
          <h2 className="font-serif italic font-normal text-3xl md:text-4xl text-text-primary">
            Ready-to-use assets for creators
          </h2>
        </div>

        {/* Marketplace Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {marketplaces.map((m, idx) => (
            <StoreItem
              key={m.name}
              index={idx}
              name={m.name}
              url={m.url}
              imgUrl={m.imgUrl}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
