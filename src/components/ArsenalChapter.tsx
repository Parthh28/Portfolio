"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Database, Wrench, Users } from "lucide-react";

type Category =
  | "All"
  | "UI/UX & Motion"
  | "Backend & Data"
  | "Leadership & Events";

const SKILLS_DATA: {
  name: string;
  category: Exclude<Category, "All">;
  tag: string;
  accent: string;
  desc: string;
  highlights: string[];
}[] = [
  {
    name: "UI/UX Design",
    category: "UI/UX & Motion",
    tag: "EXPERIENCE",
    accent: "#004E98",
    desc: "Visual hierarchy, wireframing, user flows, prototyping, and clean editorial aesthetics.",
    highlights: ["Wireframing", "Systems", "UX Flows"],
  },
  {
    name: "Framer Motion & Animations",
    category: "UI/UX & Motion",
    tag: "MOTION",
    accent: "#D90429",
    desc: "Scroll-linked storytelling, spring physics, micro-interactions, and interactive SVG motion graphics.",
    highlights: ["Framer Motion", "Scroll FX", "SVG"],
  },
  {
    name: "SQL, DBMS & Supabase",
    category: "Backend & Data",
    tag: "DATABASES",
    accent: "#111114",
    desc: "Relational database design (DBMS & RDBMS), SQL querying, authentication, and Supabase-backed web apps.",
    highlights: ["SQL", "DBMS / RDBMS", "Supabase"],
  },
  {
    name: "Python & AI / ML",
    category: "Backend & Data",
    tag: "LEARNING",
    accent: "#004E98",
    desc: "Python programming foundations while actively learning Artificial Intelligence and Machine Learning.",
    highlights: ["Python", "AI & ML", "Problem Solving"],
  },
  {
    name: "Event Leadership & Hackathons",
    category: "Leadership & Events",
    tag: "EVENTS",
    accent: "#D90429",
    desc: "Leading tech events and hackathons end-to-end — from initial planning and operations to smooth on-ground execution.",
    highlights: ["Hackathons", "Event Planning", "Execution"],
  },
  {
    name: "Team & Cross-Functional Mgmt",
    category: "Leadership & Events",
    tag: "LEADERSHIP",
    accent: "#004E98",
    desc: "Managing teams, coordinating across design, tech, and ops tracks, and keeping everyone aligned on deadlines.",
    highlights: ["Leadership", "Team Mgmt", "Coordination"],
  },
  {
    name: "Strategy & Problem-Solving",
    category: "Leadership & Events",
    tag: "STRATEGY",
    accent: "#111114",
    desc: "Making clear decisions under pressure, breaking down complex blockers, and planning scalable next steps.",
    highlights: ["Strategic Planning", "Decision-Making", "Problem-Solving"],
  },
  {
    name: "Communication & Community",
    category: "Leadership & Events",
    tag: "COMMUNITY",
    accent: "#D90429",
    desc: "Clear speaker and collaborator focused on building engaged student & developer communities.",
    highlights: ["Communication", "Collaboration", "Community"],
  },
];

const CATEGORIES: { label: Category; icon: typeof Wrench }[] = [
  { label: "All", icon: Wrench },
  { label: "UI/UX & Motion", icon: Palette },
  { label: "Backend & Data", icon: Database },
  { label: "Leadership & Events", icon: Users },
];

export default function ArsenalChapter() {
  const [activeCat, setActiveCat] = useState<Category>("All");

  const filtered =
    activeCat === "All"
      ? SKILLS_DATA
      : SKILLS_DATA.filter((s) => s.category === activeCat);

  return (
    <section
      id="skills"
      className="relative py-24 px-4 sm:px-6 bg-[#F4EFE6] text-[#111114] border-b-[4px] border-[#111114] overflow-hidden"
    >
      <div className="absolute inset-0 comic-halftone-dark opacity-[0.06] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Chapter Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block comic-caption-box px-3 py-1 font-comic-mono text-xs font-bold uppercase tracking-widest mb-3">
              CHAPTER 02 // THINGS I KNOW
            </span>
            <h2 className="font-comic-display text-5xl sm:text-7xl text-[#111114] uppercase leading-none">
              THE SPIDER <span className="text-[#D90429]">ARSENAL</span>
            </h2>
          </div>

          {/* Interactive Comic Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(({ label, icon: Icon }) => {
              const active = activeCat === label;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setActiveCat(label)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 font-comic-mono text-xs font-bold uppercase tracking-wider border-2 border-[#111114] transition-all cursor-pointer ${
                    active
                      ? "bg-[#D90429] text-white shadow-[4px_4px_0px_#111114] -translate-y-0.5"
                      : "bg-[#FFFDF7] text-[#111114] hover:bg-[#FFD60A]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Comic Skill & Trait Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                className="bg-[#FFFDF7] comic-panel p-5 flex flex-col justify-between group hover:-translate-y-1.5 transition-transform"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="px-2.5 py-0.5 text-white font-comic-mono text-[10px] font-bold uppercase tracking-widest"
                      style={{ backgroundColor: skill.accent }}
                    >
                      {skill.tag}
                    </span>
                    <span className="font-comic-mono text-[10px] font-bold uppercase text-[#111114]/50">
                      {skill.category === "Leadership & Events"
                        ? "LEADERSHIP"
                        : skill.category}
                    </span>
                  </div>

                  <h3 className="font-comic-display text-2xl text-[#111114] tracking-wide mb-2 group-hover:text-[#D90429] transition-colors">
                    {skill.name}
                  </h3>
                  <p className="font-comic-body text-xs sm:text-sm text-[#111114]/75 leading-relaxed mb-5">
                    {skill.desc}
                  </p>
                </div>

                {/* Clean Focus Chips */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t-2 border-dashed border-[#111114]/15">
                  {skill.highlights.map((chip) => (
                    <span
                      key={chip}
                      className="px-2 py-0.5 bg-[#F4EFE6] border border-[#111114] font-comic-mono text-[10px] font-bold uppercase text-[#111114]"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
