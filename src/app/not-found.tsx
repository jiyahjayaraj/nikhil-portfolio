"use client";

import Link from "next/link";
import { Film } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#050505] text-white flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute w-[350px] h-[350px] rounded-full bg-blue-500/5 blur-[80px] top-1/4 left-1/4 pointer-events-none" />
      <div className="absolute w-[450px] h-[450px] rounded-full bg-purple-500/5 blur-[100px] bottom-1/4 right-1/4 pointer-events-none" />

      {/* Grid line overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60" />

      {/* Content Container */}
      <div className="flex flex-col items-center text-center max-w-md relative z-10 gap-6">
        {/* Animated icon indicator */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center justify-center animate-pulse">
          <Film className="w-10 h-10 text-blue-500" />
        </div>

        <div className="space-y-2">
          <h1 className="font-display font-black text-6xl md:text-8xl tracking-tighter text-white">
            404
          </h1>
          <p className="text-sm md:text-base text-neutral-400 font-sans leading-relaxed">
            The visual timeline you are looking for has been cut or deleted. Let&apos;s redirect you back to the main timeline.
          </p>
        </div>

        <Link
          href="/"
          className="px-6 py-3.5 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-widest hover:scale-105 transition-all duration-300 shadow-lg"
        >
          Back To Home
        </Link>
      </div>
    </main>
  );
}
