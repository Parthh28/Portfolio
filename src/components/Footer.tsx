"use client";

import { Github, Linkedin, Instagram, Mail, ArrowUp, MapPin } from "lucide-react";

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/Parthh28", icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/parth-mehta-31184337b/",
    icon: Linkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/parthhh__.28/",
    icon: Instagram,
  },
  { label: "Email", href: "mailto:parth.mehta2801@gmail.com", icon: Mail },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{ backgroundColor: "#0B0C10", color: "#FFFDF7" }}
      className="relative bg-zinc-950 text-white border-t-[4px] border-[#D90429] overflow-hidden"
    >
      <div className="absolute inset-0 comic-halftone-light opacity-15 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Main Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-white/15">
          {/* Left: Identity & Availability */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 bg-[#D90429] text-white font-comic-display text-lg border-2 border-[#FFFDF7] shadow-[3px_3px_0px_#FFD60A]">
                PM
              </span>
              <span className="font-comic-display text-3xl text-[#FFFDF7] tracking-wide">
                PARTH <span className="text-[#D90429]">MEHTA</span>
              </span>
            </div>

            <p className="font-comic-body text-sm text-white/75 max-w-md leading-relaxed">
              Web Developer, UI/UX Designer &amp; Event Leader pursuing BCA (AI &amp; ML)
              at Reva University.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 font-comic-mono text-xs text-white/70">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#D90429]" />
                Bengaluru, India
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#FFD60A]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Open for opportunities
              </span>
            </div>
          </div>

          {/* Right: Direct Email, Social Icons & Back to Top */}
          <div className="flex flex-col md:items-end gap-4">
            <a
              href="mailto:parth.mehta2801@gmail.com"
              className="font-comic-mono text-sm text-white/85 hover:text-[#FFD60A] transition-colors"
            >
              parth.mehta2801@gmail.com
            </a>

            <div className="flex flex-wrap items-center gap-2.5">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/5 hover:bg-[#D90429] border border-white/20 hover:border-[#FFFDF7] flex items-center justify-center text-[#FFFDF7] transition-all hover:-translate-y-0.5"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}

              <a
                href="#home"
                aria-label="Back to top"
                className="ml-1 inline-flex items-center gap-1.5 px-3.5 h-10 bg-[#FFD60A] text-[#111114] hover:bg-[#D90429] hover:text-white font-comic-mono text-xs font-bold uppercase tracking-wider border-2 border-[#111114] transition-colors"
              >
                <span>Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-comic-mono text-xs text-white/55">
          <p>© {year} Parth Mehta. All rights reserved.</p>
          <p>Designed &amp; built with Next.js, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
