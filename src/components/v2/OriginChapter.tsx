"use client";

import { motion } from "framer-motion";
import { assetPath } from "@/lib/utils";

const STORY_PANELS = [
  {
    panel: "PANEL 01",
    tag: "THE SPARK",
    accent: "#D90429",
    title: "Just Your Average Developer... Until It Needs To Shine",
    body: "I'm Parth — a BCA (AI & ML) student and frontend builder obsessed with turning rough concepts into clean, fast, and memorable web products.",
  },
  {
    panel: "PANEL 02",
    tag: "THE CRAFT",
    accent: "#004E98",
    title: "Design With Intent, Engineer For Speed",
    body: "I don't chase noisy trends. I focus on interfaces that feel effortless to use — crisp visual hierarchy, thoughtful micro-interactions, and scalable React/Next.js code.",
  },
  {
    panel: "PANEL 03",
    tag: "THE MISSION",
    accent: "#111114",
    title: "Shipping Real Projects & Leveling Up Daily",
    body: "From college study platforms to calibration portals and gamified habit trackers, I learn fastest by building, shipping, and iterating on real user problems.",
  },
];

export default function OriginChapter() {
  return (
    <section
      id="v2-origin"
      className="relative py-24 px-4 sm:px-6 bg-[#111114] text-[#FFFDF7] border-b-[4px] border-[#111114] overflow-hidden"
    >
      <div className="absolute inset-0 v2-halftone-light opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Chapter Masthead */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <span className="inline-block v2-caption-box px-3 py-1 font-v2-mono text-xs font-bold uppercase tracking-widest mb-3">
              CHAPTER 01 // ORIGIN STORY
            </span>
            <h2 className="font-v2-comic text-5xl sm:text-7xl text-[#FFFDF7] v2-comic-stroke uppercase leading-none">
              WHO IS BEHIND THE <span className="text-[#FFD60A]">MASK?</span>
            </h2>
          </div>
          <p className="font-v2-mono text-xs text-white/65 max-w-xs uppercase tracking-wider">
            {"// ABOUT MYSELF — STORYBOARDED IN 3 PANELS"}
          </p>
        </div>

        {/* Graphic Novel Page Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Hero Portrait Panel */}
          <motion.div
            initial={{ opacity: 0, x: -35, rotate: -2 }}
            whileInView={{ opacity: 1, x: 0, rotate: -1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 bg-[#FFFDF7] text-[#111114] comic-panel-yellow p-5 flex flex-col justify-between relative"
          >
            {/* Narrator Caption */}
            <div className="v2-caption-box px-3 py-1.5 font-v2-mono text-[11px] font-bold uppercase tracking-wider w-fit mb-4">
              MEANWHILE, AT 02:00 AM IN FRONT OF VS CODE...
            </div>

            {/* Comic Portrait Frame */}
            <div className="relative w-full aspect-[4/4.3] border-[3px] border-[#111114] overflow-hidden bg-[#1b1f2a] group">
              <img
                src={assetPath("/Me.jpg")}
                alt="Parth Mehta portrait"
                className="w-full h-full object-cover object-top grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 v2-halftone-dark opacity-15 pointer-events-none mix-blend-multiply" />

              {/* Speech Bubble */}
              <div className="absolute bottom-3 left-3 right-3 bg-[#FFFDF7] border-2 border-[#111114] shadow-[3px_3px_0px_#111114] px-3.5 py-2">
                <p className="font-v2-comic text-lg sm:text-xl text-[#111114] leading-tight">
                  &ldquo;CLEAN CODE + BOLD DESIGN = GREAT RESPONSIBILITY!&rdquo;
                </p>
              </div>
            </div>

            {/* Quick Identity Dossier */}
            <div className="grid grid-cols-2 gap-3 mt-4 font-v2-mono text-xs">
              <div className="p-2.5 bg-[#F4EFE6] border-2 border-[#111114]">
                <span className="text-[10px] text-[#D90429] font-bold block">
                  ALIAS
                </span>
                <span className="font-bold">Parth Mehta</span>
              </div>
              <div className="p-2.5 bg-[#F4EFE6] border-2 border-[#111114]">
                <span className="text-[10px] text-[#004E98] font-bold block">
                  CLASS
                </span>
                <span className="font-bold">Frontend &amp; UI/UX</span>
              </div>
            </div>
          </motion.div>

          {/* Right 3 Sequential Comic Panels */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            {STORY_PANELS.map((item, i) => (
              <motion.article
                key={item.panel}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className="bg-[#FFFDF7] text-[#111114] comic-panel p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform"
              >
                <div
                  className="absolute top-0 left-0 bottom-0 w-2"
                  style={{ backgroundColor: item.accent }}
                />
                <div className="pl-3">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className="px-2.5 py-0.5 text-white font-v2-mono text-[10px] font-bold uppercase tracking-widest"
                      style={{ backgroundColor: item.accent }}
                    >
                      {item.panel} {"//"} {item.tag}
                    </span>
                    <span className="font-v2-comic text-xl text-[#111114]/25">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-v2-comic text-2xl sm:text-3xl text-[#111114] tracking-wide mb-2">
                    {item.title}
                  </h3>
                  <p className="font-v2-sans text-sm sm:text-base text-[#111114]/80 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

