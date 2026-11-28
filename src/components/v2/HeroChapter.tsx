"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowDown, Sparkles, Send } from "lucide-react";

export default function HeroChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });
  const titleX = useTransform(smooth, [0, 1], [0, -70]);
  const artY = useTransform(smooth, [0, 1], [0, 90]);
  const webPath = useTransform(smooth, [0, 0.7], [0.25, 1]);
  const burstRotate = useTransform(smooth, [0, 1], [0, 45]);

  return (
    <section
      ref={sectionRef}
      id="v2-cover"
      className="relative min-h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#F4EFE6] border-b-[4px] border-[#111114] flex items-center"
    >
      {/* Background Halftone & Comic Grid */}
      <div className="absolute inset-0 v2-halftone-crimson opacity-60 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-[#004E98]/5 border-l-[3px] border-dashed border-[#111114]/15 hidden lg:block pointer-events-none" />

      {/* Scroll-Scrubbed Diagonal SVG Web Line */}
      <svg
        viewBox="0 0 1200 700"
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d="M -40 120 Q 420 260, 1240 40"
          fill="none"
          stroke="#111114"
          strokeWidth="3.5"
          strokeDasharray="10 6"
          style={{ pathLength: webPath }}
        />
        <motion.path
          d="M -20 620 Q 520 430, 1220 560"
          fill="none"
          stroke="#D90429"
          strokeWidth="2.5"
          opacity="0.45"
          style={{ pathLength: webPath }}
        />
      </svg>

      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Issue Title & Pitch */}
        <motion.div style={{ x: titleX }} className="lg:col-span-7 space-y-6">
          {/* Comic Issue Stamp Row */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="v2-caption-box px-3 py-1 font-v2-mono text-xs font-bold uppercase tracking-widest">
              PORTFOLIO • 2026
            </span>
            <span className="px-3 py-1 bg-[#111114] text-[#FFFDF7] font-v2-mono text-xs font-bold uppercase tracking-widest">
              BENGALURU // EARTH-616
            </span>
          </div>

          {/* Big Explosive Title */}
          <div className="relative">
            <h1 className="font-v2-comic text-6xl sm:text-8xl xl:text-[7.2rem] leading-[0.88] text-[#D90429] v2-comic-stroke uppercase">
              PARTH
              <span className="block text-[#FFFDF7]">MEHTA</span>
            </h1>
            <motion.div
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: -6 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 260 }}
              className="inline-block mt-4 px-4 py-1.5 bg-[#004E98] text-[#FFFDF7] font-v2-comic text-2xl sm:text-3xl comic-panel-sm"
            >
              WEB DEVELOPER &amp; UI/UX DESIGNER
            </motion.div>
          </div>

          {/* Narrator Box Intro */}
          <div className="bg-[#FFFDF7] comic-panel p-5 sm:p-6 max-w-xl">
            <p className="font-v2-sans text-base sm:text-lg font-medium text-[#111114] leading-relaxed">
              Every great interface tells a story. Scroll down to explore my
              origin story, technical arsenal, credentials, shipped web
              missions, and life beyond the screen.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#v2-missions"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#D90429] text-white font-v2-comic text-2xl tracking-wider uppercase comic-panel hover:-translate-y-1 hover:bg-[#b80322] transition-all"
            >
              <Sparkles className="w-5 h-5" />
              <span>Explore Missions</span>
            </a>
            <a
              href="#v2-signal"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#FFD60A] text-[#111114] font-v2-comic text-2xl tracking-wider uppercase comic-panel hover:-translate-y-1 transition-all"
            >
              <Send className="w-5 h-5" />
              <span>Send Signal</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Animated Spider-Man Graphic Novel Motion Graphic Panel */}
        <motion.div
          style={{ y: artY }}
          className="lg:col-span-5 flex items-center justify-center"
        >
          <div className="relative w-full max-w-md aspect-[4/5] bg-[#111114] comic-panel-crimson overflow-hidden flex flex-col justify-between p-6">
            {/* Rotating Comic Sunburst */}
            <motion.div
              style={{ rotate: burstRotate }}
              className="absolute -inset-24 v2-halftone-light opacity-40 pointer-events-none"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,4,41,0.32),transparent_68%)] pointer-events-none" />

            {/* Top Comic Cover Barcode Header */}
            <div className="relative z-10 flex items-center justify-between text-[#FFFDF7] font-v2-mono text-[10px] font-bold uppercase tracking-widest border-b border-white/20 pb-3">
              <span>PARTH MEHTA // PORTFOLIO</span>
              <span className="px-2 py-0.5 bg-[#FFD60A] text-[#111114]">
                EARTH-616
              </span>
            </div>

            {/* Center Motion Graphic: Spider Emblem + Web Rings */}
            <div className="relative z-10 flex-1 flex items-center justify-center my-4">
              <svg
                viewBox="0 0 260 260"
                className="w-60 h-60 sm:w-64 sm:h-64"
                aria-hidden="true"
              >
                {/* Animated Concentric Web Rings */}
                {[42, 74, 106].map((r, idx) => (
                  <motion.circle
                    key={r}
                    cx="130"
                    cy="130"
                    r={r}
                    fill="none"
                    stroke={idx === 1 ? "#FFD60A" : "#FFFDF7"}
                    strokeWidth={idx === 1 ? "2" : "1.5"}
                    strokeDasharray="8 6"
                    opacity={0.45}
                    animate={{ rotate: idx % 2 === 0 ? 360 : -360 }}
                    transition={{
                      duration: 22 + idx * 8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    style={{ transformOrigin: "130px 130px" }}
                  />
                ))}

                {/* Radial Spokes */}
                {[0, 45, 90, 135].map((deg) => (
                  <line
                    key={deg}
                    x1="130"
                    y1="16"
                    x2="130"
                    y2="244"
                    stroke="#FFFDF7"
                    strokeWidth="1"
                    opacity="0.22"
                    transform={`rotate(${deg} 130 130)`}
                  />
                ))}

                {/* Bold Crimson Spider Emblem */}
                <motion.g
                  animate={{ y: [0, -7, 0] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <circle
                    cx="130"
                    cy="130"
                    r="44"
                    fill="#D90429"
                    stroke="#FFFDF7"
                    strokeWidth="4"
                  />
                  {/* Spider Body */}
                  <ellipse cx="130" cy="116" rx="8" ry="10" fill="#111114" />
                  <ellipse cx="130" cy="142" rx="13" ry="18" fill="#111114" />
                  {/* Spider Legs */}
                  <path
                    d="M120 120 L98 96 L88 106 M118 128 L92 122 L84 134 M118 138 L94 148 L88 164 M121 148 L104 170 L102 184"
                    stroke="#111114"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <path
                    d="M140 120 L162 96 L172 106 M142 128 L168 122 L176 134 M142 138 L166 148 L172 164 M139 148 L156 170 L158 184"
                    stroke="#111114"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </motion.g>
              </svg>

              {/* Action Burst Sticker */}
              <motion.div
                animate={{ rotate: [-8, -2, -8] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-2 -right-2 px-3 py-1 bg-[#FFD60A] text-[#111114] font-v2-comic text-xl comic-panel-sm"
              >
                STORY MODE!
              </motion.div>
            </div>

            {/* Bottom Cover Caption */}
            <div className="relative z-10 bg-[#FFFDF7] text-[#111114] p-3 border-2 border-[#111114] flex items-center justify-between">
              <div>
                <p className="font-v2-comic text-lg leading-none">
                  FEATURING: 4 LIVE MISSIONS
                </p>
                <p className="font-v2-mono text-[10px] text-[#111114]/70 mt-1">
                  NEXT.JS • REACT • TAILWIND • UI/UX
                </p>
              </div>
              <a
                href="#v2-origin"
                aria-label="Scroll to Chapter 01"
                className="w-9 h-9 bg-[#D90429] text-white flex items-center justify-center border-2 border-[#111114] hover:bg-[#004E98] transition-colors"
              >
                <ArrowDown className="w-4 h-4 animate-bounce" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

