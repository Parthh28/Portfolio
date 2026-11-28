"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";
import { assetPath } from "@/lib/utils";

const MISSIONS = [
  {
    num: "01",
    code: "MISSION // BUSINESS",
    title: "Lab-house Website",
    image: "/lab-house.png",
    description:
      "A clean business website showcasing calibration services, company capabilities, and an integrated inquiry form for clients requesting instrument calibration.",
    stack: ["HTML", "CSS", "JavaScript"],
    href: "https://www.labhouse.net",
    accent: "#D90429",
  },
  {
    num: "02",
    code: "MISSION // EDTECH",
    title: "Study-OS",
    image: "/Study-OS.png",
    description:
      "A distraction-free study tracking platform built for Shastra University 3rd Sem EEE students to log sessions, track subject progress, and build consistent habits.",
    stack: ["Next.js", "Tailwind CSS", "Supabase"],
    href: "https://study-os-psi.vercel.app/",
    accent: "#004E98",
  },
  {
    num: "03",
    code: "MISSION // GAMIFIED",
    title: "Serene Reminder",
    image: "/Serene.png",
    description:
      "A gamified habit tracker that turns daily routines into an RPG-like journey — earn XP, level up, and evolve a virtual pet while staying productive.",
    stack: ["React", "Tailwind CSS", "Supabase"],
    href: "https://habit-tracker-puce-eight.vercel.app/",
    accent: "#D90429",
  },
  {
    num: "04",
    code: "MISSION // HEALTH",
    title: "NutriLife",
    image: "/NutriLife.png",
    description:
      "A comprehensive nutrition and fitness tracking web platform designed to help users monitor daily goals and maintain healthy routines.",
    stack: ["HTML", "CSS", "JavaScript"],
    href: "https://parthh28.github.io/NutriLife/",
    accent: "#004E98",
  },
];

function MissionCard({ mission }: { mission: (typeof MISSIONS)[0] }) {
  return (
    <article className="w-full lg:w-[540px] shrink-0 bg-[#FFFDF7] text-[#111114] comic-panel flex flex-col overflow-hidden group">
      {/* Top Issue Strip */}
      <div
        className="px-5 py-2.5 flex items-center justify-between text-white font-comic-mono text-[11px] font-bold uppercase tracking-widest border-b-[3px] border-[#111114]"
        style={{ backgroundColor: mission.accent }}
      >
        <span>{mission.code}</span>
        <span>#{mission.num}</span>
      </div>

      {/* Screenshot Frame */}
      <div className="relative h-56 sm:h-64 w-full overflow-hidden border-b-[3px] border-[#111114] bg-[#111114]">
        <img
          src={assetPath(mission.image)}
          alt={mission.title}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#FFD60A] text-[#111114] font-comic-display text-xl border-2 border-[#111114] shadow-[3px_3px_0px_#111114]">
          #{mission.num}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-comic-display text-3xl sm:text-4xl text-[#111114] tracking-wide mb-2 group-hover:text-[#D90429] transition-colors">
            {mission.title}
          </h3>
          <p className="font-comic-body text-sm text-[#111114]/80 leading-relaxed mb-5">
            {mission.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-dashed border-[#111114]/15">
          <div className="flex flex-wrap gap-1.5">
            {mission.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 bg-[#F4EFE6] border border-[#111114] font-comic-mono text-[10px] font-bold uppercase"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href={mission.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#111114] text-[#FFD60A] hover:bg-[#D90429] hover:text-white font-comic-mono text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <span>Launch</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function MissionsChapter() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });
  const x = useTransform(smooth, [0, 1], ["0%", "-52%"]);

  return (
    <section
      id="projects"
      className="relative bg-[#111114] text-[#FFFDF7] border-b-[4px] border-[#111114]"
    >
      {/* Desktop: Pinned Vertical-to-Horizontal Comic Reel */}
      <div ref={trackRef} className="hidden lg:block relative h-[250vh]">
        <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-hidden flex flex-col justify-center px-8">
          <div className="absolute inset-0 comic-halftone-light opacity-25 pointer-events-none" />

          {/* Header */}
          <div className="relative z-10 max-w-7xl mx-auto w-full flex items-end justify-between mb-8">
            <div>
              <span className="inline-block comic-caption-box px-3 py-1 font-comic-mono text-xs font-bold uppercase tracking-widest mb-3">
                CHAPTER 04 // SHIPPED PROJECTS
              </span>
              <h2 className="font-comic-display text-6xl text-[#FFFDF7] comic-stroke uppercase leading-none">
                FEATURED <span className="text-[#D90429]">MISSIONS</span>
              </h2>
            </div>
            <div className="flex items-center gap-2 font-comic-mono text-xs text-[#FFD60A] uppercase tracking-widest">
              <span>SCROLL TO SLIDE COMIC STRIP</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>

          {/* Horizontal Moving Reel */}
          <motion.div
            style={{ x }}
            className="relative z-10 flex gap-8 pl-4 will-change-transform"
          >
            {MISSIONS.map((mission) => (
              <MissionCard key={mission.num} mission={mission} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Mobile & Tablet: Clean Vertical Stack */}
      <div className="lg:hidden py-20 px-4 sm:px-6 relative">
        <div className="max-w-3xl mx-auto">
          <span className="inline-block comic-caption-box px-3 py-1 font-comic-mono text-xs font-bold uppercase tracking-widest mb-3">
            CHAPTER 04 // SHIPPED PROJECTS
          </span>
          <h2 className="font-comic-display text-5xl text-[#FFFDF7] comic-stroke uppercase leading-none mb-10">
            FEATURED <span className="text-[#D90429]">MISSIONS</span>
          </h2>

          <div className="flex flex-col gap-8">
            {MISSIONS.map((mission) => (
              <MissionCard key={mission.num} mission={mission} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

