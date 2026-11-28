"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowDown, Sparkles, Send, Newspaper } from "lucide-react";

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

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#F4EFE6] border-b-[4px] border-[#111114] flex items-center"
    >
      {/* Background Halftone & Comic Grid */}
      <div className="absolute inset-0 comic-halftone-crimson opacity-60 pointer-events-none" />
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
        {/* Left: Title & Pitch */}
        <motion.div style={{ x: titleX }} className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="comic-caption-box px-3 py-1 font-comic-mono text-xs font-bold uppercase tracking-widest">
              PORTFOLIO • 2026
            </span>
            <span className="px-3 py-1 bg-[#111114] text-[#FFFDF7] font-comic-mono text-xs font-bold uppercase tracking-widest">
              BENGALURU // EARTH-616
            </span>
          </div>

          <div className="relative">
            <h1 className="font-comic-display text-6xl sm:text-8xl xl:text-[7.2rem] leading-[0.88] text-[#D90429] comic-stroke uppercase">
              PARTH
              <span className="block text-[#FFFDF7]">MEHTA</span>
            </h1>
            <motion.div
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: -6 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 260 }}
              className="inline-block mt-4 px-4 py-1.5 bg-[#004E98] text-[#FFFDF7] font-comic-display text-2xl sm:text-3xl comic-panel-sm"
            >
              WEB DEVELOPER &amp; UI/UX DESIGNER
            </motion.div>
          </div>

          <div className="bg-[#FFFDF7] comic-panel p-5 sm:p-6 max-w-xl">
            <p className="font-comic-body text-base sm:text-lg font-medium text-[#111114] leading-relaxed">
              Every great interface tells a story. Scroll down to explore my
              origin story, technical arsenal, education, shipped web missions,
              and life beyond the screen.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#D90429] text-white font-comic-display text-2xl tracking-wider uppercase comic-panel hover:-translate-y-1 hover:bg-[#b80322] transition-all"
            >
              <Sparkles className="w-5 h-5" />
              <span>Explore Missions</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#FFD60A] text-[#111114] font-comic-display text-2xl tracking-wider uppercase comic-panel hover:-translate-y-1 transition-all"
            >
              <Send className="w-5 h-5" />
              <span>Send Signal</span>
            </a>
          </div>
        </motion.div>

        {/* Right: The Daily Bugle Front-Page Newspaper Card */}
        <motion.div
          style={{ y: artY }}
          className="lg:col-span-5 flex items-center justify-center"
        >
          <motion.article
            initial={{ opacity: 0, y: 24, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, rotate: -1.5 }}
            whileHover={{ rotate: 0, y: -6 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ backgroundColor: "#ECE3CE", color: "#111114" }}
            className="relative w-full max-w-md text-[#111114] comic-panel p-5 sm:p-6 overflow-hidden"
          >
            {/* Subtle Aged Newsprint Paper Grain */}
            <div className="absolute inset-0 comic-halftone-dark opacity-[0.06] pointer-events-none" />

            {/* Floating EXTRA! Stamp */}
            <div
              style={{ backgroundColor: "#FFD60A", color: "#111114" }}
              className="absolute top-2.5 right-2.5 px-2.5 py-0.5 border-2 border-[#111114] font-comic-display text-sm tracking-wider rotate-6 shadow-[2px_2px_0px_#111114] z-20"
            >
              EXTRA! EXTRA!
            </div>

            <div className="relative z-10">
              {/* Top Edition Bar */}
              <div className="flex items-center justify-between font-comic-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-[#111114]/80 border-b-2 border-[#111114] pb-1.5 mb-3 pr-24">
                <span className="inline-flex items-center gap-1">
                  <Newspaper className="w-3 h-3 text-[#D90429]" />
                  BENGALURU EDITION
                </span>
                <span>2026</span>
              </div>

              {/* Iconic Daily Bugle Red & Black Masthead Block */}
              <div
                style={{ backgroundColor: "#D90429" }}
                className="text-center border-[3px] border-[#111114] shadow-[4px_4px_0px_#111114] py-2.5 px-3 mb-3"
              >
                <h2 className="font-comic-display text-4xl sm:text-5xl text-[#FFFDF7] comic-stroke-sm tracking-wider leading-none">
                  THE DAILY BUGLE
                </h2>
              </div>

              <div className="flex items-center justify-between border-y border-[#111114] py-1 mb-3 font-comic-mono text-[9px] font-bold uppercase tracking-[0.18em] text-[#111114]">
                <span>&ldquo;ALL THE CODE THAT&apos;S FIT TO SHIP&rdquo;</span>
                <span className="text-[#D90429]">SPECIAL REPORT</span>
              </div>

              {/* Front-Page Headline */}
              <h3 className="font-comic-display text-3xl sm:text-4xl text-[#111114] leading-[0.95] uppercase tracking-wide mb-3">
                LOCAL DEV SPINS NEXT-GEN{" "}
                <span className="text-[#004E98]">WEB EXPERIENCES!</span>
              </h3>

              {/* Breaking News Stats Strip */}
              <div className="grid grid-cols-3 gap-2 my-4">
                <div className="bg-[#111114] text-[#FFFDF7] p-2.5 text-center border-2 border-[#111114]">
                  <span className="font-comic-display text-2xl text-[#FFD60A] block leading-none">
                    4+
                  </span>
                  <span className="font-comic-mono text-[9px] uppercase tracking-wider text-white/80">
                    Live Apps
                  </span>
                </div>
                <div className="bg-[#D90429] text-white p-2.5 text-center border-2 border-[#111114]">
                  <span className="font-comic-display text-2xl block leading-none">
                    UI/UX
                  </span>
                  <span className="font-comic-mono text-[9px] uppercase tracking-wider text-white/90">
                    &amp; Motion
                  </span>
                </div>
                <div className="bg-[#004E98] text-white p-2.5 text-center border-2 border-[#111114]">
                  <span className="font-comic-display text-2xl block leading-none">
                    LEAD
                  </span>
                  <span className="font-comic-mono text-[9px] uppercase tracking-wider text-white/90">
                    Hackathons
                  </span>
                </div>
              </div>

              {/* 2-Column Editorial Lead */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 pb-4 border-b-2 border-[#111114]/20 font-comic-body text-xs text-[#111114]/85 leading-relaxed">
                <p>
                  <strong className="font-bold text-[#111114]">BENGALURU —</strong>{" "}
                  Pursuing BCA (AI &amp; ML) at Reva University, Parth Mehta has been
                  spotted shipping fast, design-forward web apps and leading
                  student hackathons end-to-end.
                </p>
                <p>
                  Blending clean UI/UX craft, SQL/DBMS foundations, and strong
                  team leadership, sources confirm he&apos;s currently{" "}
                  <strong className="text-[#D90429]">
                    open for internships &amp; collabs
                  </strong>
                  .
                </p>
              </div>

              {/* Bottom Read Story Bar */}
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="font-comic-mono text-[10px] font-bold uppercase tracking-widest text-[#111114]/70">
                  BYLINE: PARTH MEHTA
                </span>
                <a
                  href="#origin"
                  className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#111114] text-[#FFD60A] hover:bg-[#D90429] hover:text-white font-comic-mono text-[11px] font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Read Story</span>
                  <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                </a>
              </div>
            </div>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
