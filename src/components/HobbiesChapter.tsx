"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, Gamepad2, Palette, Film, Trophy } from "lucide-react";
import { assetPath } from "@/lib/utils";

const HOBBIES = [
  {
    icon: Trophy,
    sfx: "GOAL!",
    title: "Football Fanatic",
    desc: "Huge football fan — nothing beats time on the pitch with friends to recharge between coding sprints.",
    color: "#D90429",
  },
  {
    icon: Gamepad2,
    sfx: "ACE!",
    title: "Valorant & Late-Night RPGs",
    desc: "When I'm off the field, you'll find me queuing Valorant or diving deep into story-driven RPG worlds.",
    color: "#004E98",
  },
  {
    icon: Film,
    sfx: "MARVEL!",
    title: "Marvel Universe Lore",
    desc: "Rewatching Marvel for the hundredth time — Spider-Man, Moon Knight, Loki, and Iron Man are top tier.",
    color: "#111114",
  },
  {
    icon: Palette,
    sfx: "PIXEL!",
    title: "UI/UX Exploration",
    desc: "Obsessed with clean layouts, bold typography, and micro-interactions that make everyday apps feel alive.",
    color: "#D90429",
  },
];

export default function HobbiesChapter() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(assetPath("/sunflower.mp3"));
    audio.loop = true;
    audio.volume = 0.45;
    audioRef.current = audio;

    return () => {
      audio.pause();
    };
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <section
      id="hobbies"
      className="relative py-24 px-4 sm:px-6 bg-[#F4EFE6] text-[#111114] border-b-[4px] border-[#111114] overflow-hidden"
    >
      <div className="absolute inset-0 comic-halftone-crimson opacity-35 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block comic-caption-box px-3 py-1 font-comic-mono text-xs font-bold uppercase tracking-widest mb-3">
              CHAPTER 05 // OFF-DUTY LIFE
            </span>
            <h2 className="font-comic-display text-5xl sm:text-7xl text-[#111114] uppercase leading-none">
              BEYOND THE <span className="text-[#004E98]">MASK</span>
            </h2>
          </div>
          <p className="font-comic-mono text-xs text-[#111114]/70 max-w-xs uppercase tracking-wider">
            {"// HOBBIES, INTERESTS & THE SOUNDTRACK IN MY HEADPHONES"}
          </p>
        </div>

        {/* 4 Trading Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {HOBBIES.map((hobby, idx) => (
            <motion.div
              key={hobby.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              whileHover={{ y: -6, rotate: idx % 2 === 0 ? -1 : 1 }}
              className="bg-[#FFFDF7] comic-panel p-6 flex flex-col justify-between relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div
                    className="w-12 h-12 flex items-center justify-center text-white border-2 border-[#111114] shadow-[3px_3px_0px_#111114]"
                    style={{ backgroundColor: hobby.color }}
                  >
                    <hobby.icon className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-0.5 bg-[#FFD60A] text-[#111114] font-comic-display text-lg border-2 border-[#111114] -rotate-6">
                    {hobby.sfx}
                  </span>
                </div>

                <h3 className="font-comic-display text-2xl sm:text-3xl text-[#111114] mb-2">
                  {hobby.title}
                </h3>
                <p className="font-comic-body text-sm text-[#111114]/80 leading-relaxed">
                  {hobby.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Compact Comic Boombox / Soundtrack Bar */}
        <div className="bg-[#111114] text-[#FFFDF7] comic-panel-crimson p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleAudio}
              aria-label={playing ? "Pause Sunflower soundtrack" : "Play Sunflower soundtrack"}
              className="w-12 h-12 bg-[#FFD60A] text-[#111114] hover:bg-[#D90429] hover:text-white border-2 border-[#FFFDF7] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              {playing ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5 ml-0.5" />
              )}
            </button>
            <div>
              <div className="flex items-center gap-2 font-comic-mono text-[10px] text-[#FFD60A] uppercase tracking-widest">
                <Volume2 className="w-3.5 h-3.5" />
                <span>{playing ? "NOW SPINNING // SPIDER-VERSE OST" : "CLICK PLAY FOR BACKGROUND VIBES"}</span>
              </div>
              <p className="font-comic-display text-2xl sm:text-3xl tracking-wide leading-none mt-1">
                SUNFLOWER — POST MALONE &amp; SWAE LEE
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 font-comic-mono text-xs text-white/70">
            <span className="px-3 py-1 bg-white/10 border border-white/20">
              Also on repeat: Starboy • Nightcall
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

