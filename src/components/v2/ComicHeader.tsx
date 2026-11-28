"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const CHAPTERS = [
  { id: "v2-origin", label: "v2-origin", ch: "01" },
  { id: "v2-arsenal", label: "v2-arsenal", ch: "02" },
  { id: "v2-education", label: "Edu & Certs", ch: "03" },
  { id: "v2-missions", label: "v2-missions", ch: "04" },
  { id: "v2-hobbies", label: "v2-hobbies", ch: "05" },
  { id: "v2-signal", label: "v2-signal", ch: "06" },
];

export default function ComicHeader() {
  const [activeId, setActiveId] = useState("v2-cover");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ids = ["v2-cover", ...CHAPTERS.map((c) => c.id)];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (best?.target.id) setActiveId(best.target.id);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0.1, 0.4] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#FFFDF7]/95 backdrop-blur-md border-b-[3px] border-[#111114]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Comic Issue Masthead */}
        <a
          href="#v2-cover"
          className="flex items-center gap-2.5 group shrink-0"
        >
          <span className="px-2.5 py-0.5 bg-[#D90429] text-white font-v2-comic text-lg border-2 border-[#111114] shadow-[2px_2px_0px_#111114] group-hover:-rotate-3 transition-transform">
            PM
          </span>
          <span className="font-v2-comic text-2xl sm:text-3xl text-[#111114] tracking-wide">
            PARTH<span className="text-[#D90429]">.</span>DEV
          </span>
        </a>

        {/* Chapter Links (Desktop) */}
        <nav aria-label="Story Chapters" className="hidden lg:flex items-center gap-1.5">
          {CHAPTERS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3 py-1.5 font-v2-mono text-xs font-bold uppercase tracking-wider border-2 transition-all ${
                  isActive
                    ? "bg-[#FFD60A] text-[#111114] border-[#111114] shadow-[3px_3px_0px_#111114] -translate-y-0.5"
                    : "border-transparent text-[#111114]/75 hover:text-[#D90429] hover:border-[#111114]/20"
                }`}
              >
                <span className="text-[#D90429] mr-1">{item.ch}.</span>
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close chapters menu" : "Open chapters menu"}
          className="lg:hidden p-2 border-2 border-[#111114] bg-[#FFD60A] text-[#111114] shadow-[2px_2px_0px_#111114] cursor-pointer"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden bg-[#FFFDF7] border-t-2 border-[#111114] px-4 py-4 space-y-2">
          {CHAPTERS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between px-4 py-2.5 font-v2-mono text-xs font-bold uppercase border-2 border-[#111114] ${
                activeId === item.id
                  ? "bg-[#FFD60A] text-[#111114] shadow-[3px_3px_0px_#111114]"
                  : "bg-[#F4EFE6] text-[#111114]"
              }`}
            >
              <span>{item.label}</span>
              <span className="text-[#D90429]">CH.{item.ch}</span>
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
