"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface ComicIssueIntroProps {
  onComplete: () => void;
}

// Deterministic radial web geometry (12 spokes + 5 sagging rings)
const SPOKE_COUNT = 12;
const CX = 600;
const CY = 350;
const MAX_R = 720;

const SPOKES = Array.from({ length: SPOKE_COUNT }).map((_, i) => {
  const angle = (i * (Math.PI * 2)) / SPOKE_COUNT;
  return {
    x2: +(CX + Math.cos(angle) * MAX_R).toFixed(1),
    y2: +(CY + Math.sin(angle) * MAX_R).toFixed(1),
    angle,
  };
});

const WEB_RINGS = [95, 185, 290, 415, 560].map((r) => {
  let d = "";
  for (let i = 0; i < SPOKE_COUNT; i++) {
    const a1 = SPOKES[i].angle;
    const a2 = SPOKES[(i + 1) % SPOKE_COUNT].angle;
    const x1 = +(CX + Math.cos(a1) * r).toFixed(1);
    const y1 = +(CY + Math.sin(a1) * r).toFixed(1);
    const x2 = +(CX + Math.cos(a2) * r).toFixed(1);
    const y2 = +(CY + Math.sin(a2) * r).toFixed(1);
    const midA = a1 + Math.PI / SPOKE_COUNT;
    const sagR = r * 0.88;
    const cx = +(CX + Math.cos(midA) * sagR).toFixed(1);
    const cy = +(CY + Math.sin(midA) * sagR).toFixed(1);
    if (i === 0) d += `M ${x1} ${y1} `;
    d += `Q ${cx} ${cy} ${x2} ${y2} `;
  }
  return d + "Z";
});

export default function ComicIssueIntro({ onComplete }: ComicIssueIntroProps) {
  const [phase, setPhase] = useState<"lock" | "split" | "done">("lock");

  const finish = () => {
    setPhase("done");
    onComplete();
  };

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      finish();
      return;
    }

    const tSplit = setTimeout(() => {
      setPhase("split");
    }, 2200);

    const tDone = setTimeout(() => {
      finish();
    }, 3050);

    return () => {
      clearTimeout(tSplit);
      clearTimeout(tDone);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <div className="fixed inset-0 z-[100] pointer-events-auto overflow-hidden select-none">
          {/* Top Split Shutter Panel (with Corner Spider-Web) */}
          <motion.div
            initial={{ y: "0%" }}
            animate={phase === "split" ? { y: "-100%" } : { y: "0%" }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            className="absolute top-0 inset-x-0 h-1/2 bg-[#111114] border-b-[3px] border-[#D90429] overflow-hidden"
          >
            <div className="absolute inset-0 comic-halftone-light opacity-25" />
            <svg
              viewBox="0 0 240 240"
              className="absolute top-0 left-0 w-44 sm:w-60 h-44 sm:h-60 opacity-30 pointer-events-none"
              aria-hidden="true"
            >
              <g stroke="#FFFDF7" strokeWidth="1.5" fill="none">
                <line x1="0" y1="0" x2="240" y2="35" />
                <line x1="0" y1="0" x2="210" y2="115" />
                <line x1="0" y1="0" x2="145" y2="195" />
                <line x1="0" y1="0" x2="55" y2="240" />
                <path d="M 65 10 Q 55 32 58 32 Q 40 50 40 53 Q 16 62 15 65" />
                <path d="M 130 19 Q 108 58 114 62 Q 78 96 78 105 Q 32 124 30 130" />
                <path d="M 195 28 Q 162 86 170 93 Q 116 144 117 158 Q 48 184 44 195" />
              </g>
            </svg>
          </motion.div>

          {/* Bottom Split Shutter Panel (with Corner Spider-Web) */}
          <motion.div
            initial={{ y: "0%" }}
            animate={phase === "split" ? { y: "100%" } : { y: "0%" }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            className="absolute bottom-0 inset-x-0 h-1/2 bg-[#111114] border-t-[3px] border-[#004E98] overflow-hidden"
          >
            <div className="absolute inset-0 comic-halftone-light opacity-25" />
            <svg
              viewBox="0 0 240 240"
              className="absolute bottom-0 right-0 w-44 sm:w-60 h-44 sm:h-60 opacity-30 rotate-180 pointer-events-none"
              aria-hidden="true"
            >
              <g stroke="#FFFDF7" strokeWidth="1.5" fill="none">
                <line x1="0" y1="0" x2="240" y2="35" />
                <line x1="0" y1="0" x2="210" y2="115" />
                <line x1="0" y1="0" x2="145" y2="195" />
                <line x1="0" y1="0" x2="55" y2="240" />
                <path d="M 65 10 Q 55 32 58 32 Q 40 50 40 53 Q 16 62 15 65" />
                <path d="M 130 19 Q 108 58 114 62 Q 78 96 78 105 Q 32 124 30 130" />
                <path d="M 195 28 Q 162 86 170 93 Q 116 144 117 158 Q 48 184 44 195" />
              </g>
            </svg>
          </motion.div>

          {/* Center Choreographed Spider-Web & Title Stage */}
          <motion.div
            animate={
              phase === "split"
                ? { opacity: 0, scale: 1.08 }
                : { opacity: 1, scale: 1, x: [0, -6, 6, -3, 2, 0] }
            }
            transition={{
              opacity: { duration: 0.3 },
              scale: { duration: 0.35 },
              x: { duration: 0.32, delay: 0.15 },
            }}
            className="relative z-10 w-full h-full flex items-center justify-center px-4"
          >
            {/* Full-Screen Animated SVG Spider-Web */}
            <svg
              viewBox="0 0 1200 700"
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              {SPOKES.map((spoke, i) => (
                <motion.line
                  key={`spoke-${i}`}
                  x1={CX}
                  y1={CY}
                  x2={spoke.x2}
                  y2={spoke.y2}
                  stroke={i % 3 === 0 ? "#D90429" : "#FFFDF7"}
                  strokeWidth={i % 3 === 0 ? "2" : "1.5"}
                  strokeOpacity={i % 3 === 0 ? "0.55" : "0.35"}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: i * 0.025, ease: "circOut" }}
                />
              ))}

              {WEB_RINGS.map((d, i) => (
                <motion.path
                  key={`ring-${i}`}
                  d={d}
                  fill="none"
                  stroke="#FFFDF7"
                  strokeWidth="1.5"
                  strokeOpacity={0.32 - i * 0.03}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.18 + i * 0.1, ease: "easeOut" }}
                />
              ))}

              <motion.circle
                cx={CX}
                cy={CY}
                r="90"
                fill="none"
                stroke="#FFD60A"
                strokeWidth="2.5"
                strokeDasharray="10 8"
                initial={{ scale: 0.2, opacity: 0.9 }}
                animate={{ scale: 2.6, opacity: 0 }}
                transition={{ duration: 0.95, delay: 0.15, ease: "easeOut" }}
                style={{ transformOrigin: `${CX}px ${CY}px` }}
              />
            </svg>

            {/* Dangling Spider on Silk Thread from Top */}
            <motion.div
              initial={{ y: -180, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ type: "spring", stiffness: 150, damping: 14, delay: 0.15 }}
              className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none z-20"
            >
              <div className="w-[2px] h-16 sm:h-24 bg-gradient-to-b from-white/20 to-white/90" />
              <svg
                viewBox="0 0 60 60"
                className="w-10 h-10 sm:w-12 sm:h-12 -mt-1 drop-shadow-[0_0_12px_rgba(217,4,41,0.9)]"
                aria-hidden="true"
              >
                <ellipse cx="30" cy="24" rx="5" ry="6" fill="#D90429" stroke="#FFFDF7" strokeWidth="1.5" />
                <ellipse cx="30" cy="37" rx="8" ry="11" fill="#D90429" stroke="#FFFDF7" strokeWidth="1.5" />
                <path
                  d="M24 25 L12 14 L8 20 M23 30 L9 28 L6 35 M23 35 L10 42 L8 50 M25 40 L16 52 L15 58"
                  stroke="#FFFDF7"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <path
                  d="M36 25 L48 14 L52 20 M37 30 L51 28 L54 35 M37 35 L50 42 L52 50 M35 40 L44 52 L45 58"
                  stroke="#FFFDF7"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </svg>
            </motion.div>

            {/* Center Title Card + Classic Spider-Sense Zig-Zag Tingles */}
            <motion.div
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 240, damping: 20, delay: 0.12 }}
              className="relative z-10 text-center flex flex-col items-center mt-8"
            >
              <motion.svg
                viewBox="0 0 280 50"
                className="w-56 sm:w-72 h-10 mb-1 pointer-events-none"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: [0, 1, 0.85, 1], scale: 1 }}
                transition={{ duration: 0.45, delay: 0.25 }}
                aria-hidden="true"
              >
                <path
                  d="M 20 42 L 32 24 L 46 34 L 62 12"
                  stroke="#FFD60A"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <path
                  d="M 108 32 L 122 10 L 136 24 L 146 6"
                  stroke="#D90429"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                <path
                  d="M 260 42 L 248 24 L 234 34 L 218 12"
                  stroke="#FFD60A"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </motion.svg>

              <div className="comic-caption-box px-4 py-1 font-comic-mono text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] mb-4">
                WITH GREAT CODE COMES GREAT UX
              </div>

              <h1 className="font-comic-display text-6xl sm:text-8xl md:text-9xl text-[#FFFDF7] uppercase leading-[0.9] tracking-wider drop-shadow-[6px_6px_0px_#D90429]">
                PARTH <span className="text-[#D90429] drop-shadow-[5px_5px_0px_#FFFDF7]">MEHTA</span>
              </h1>

              <motion.div
                initial={{ y: 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.28, duration: 0.35 }}
                className="mt-5 px-5 py-2 bg-[#004E98] text-[#FFFDF7] border-2 border-[#FFFDF7] shadow-[4px_4px_0px_#FFD60A] font-comic-mono text-xs sm:text-sm font-bold uppercase tracking-[0.2em]"
              >
                SPINNING IDEAS INTO THE WEB
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Bottom Metadata */}
          <motion.div
            animate={phase === "split" ? { opacity: 0 } : { opacity: 1 }}
            className="fixed bottom-5 inset-x-6 z-[110] flex items-center justify-between font-comic-mono text-[10px] sm:text-[11px] font-bold text-white/65 uppercase tracking-widest pointer-events-none"
          >
            <span>EARTH-616 // FRIENDLY NEIGHBORHOOD DEV</span>
            <span>ENTERING PORTFOLIO...</span>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
