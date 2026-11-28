"use client";

import { motion } from "framer-motion";
import { GraduationCap, CheckCircle2, Calendar } from "lucide-react";

const EDUCATION = [
  {
    degree: "BCA (AI & ML) in Computer Science",
    institution: "Reva University, Bengaluru",
    period: "2025 – 2028",
    status: "IN PROGRESS",
    highlights: [
      "Specializing in Artificial Intelligence, Machine Learning & Modern Web Engineering",
      "Building real-world full-stack & UI/UX projects alongside university coursework",
      "Focused on frontend architecture, interactive motion graphics & product design",
    ],
  },
];

export default function EducationCertsChapter() {
  return (
    <section
      id="education"
      className="relative py-24 px-4 sm:px-6 bg-[#004E98] text-[#FFFDF7] border-b-[4px] border-[#111114] overflow-hidden"
    >
      <div className="absolute inset-0 comic-halftone-dark opacity-15 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Chapter Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block comic-caption-box px-3 py-1 font-comic-mono text-xs font-bold uppercase tracking-widest mb-3">
              CHAPTER 03 // EDUCATION
            </span>
            <h2 className="font-comic-display text-5xl sm:text-7xl text-[#FFFDF7] comic-stroke uppercase leading-none">
              ACADEMIC <span className="text-[#FFD60A]">RECORD</span>
            </h2>
          </div>
          <p className="font-comic-mono text-xs text-white/80 max-w-xs uppercase tracking-wider">
            {"// UNIVERSITY & SPECIALIZATION"}
          </p>
        </div>

        {/* Education Dossier */}
        <div className="grid grid-cols-1 gap-6">
          {EDUCATION.map((edu) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="bg-[#FFFDF7] text-[#111114] comic-panel p-6 sm:p-8 relative overflow-hidden"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-[#111114]/15 pb-5 mb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 bg-[#D90429] text-white font-comic-mono text-xs font-bold">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </span>
                    <span className="px-2.5 py-0.5 bg-[#FFD60A] text-[#111114] border border-[#111114] font-comic-mono text-[10px] font-bold uppercase">
                      {edu.status}
                    </span>
                  </div>
                  <h3 className="font-comic-display text-3xl sm:text-4xl text-[#111114] tracking-wide">
                    {edu.degree}
                  </h3>
                  <p className="font-comic-mono text-sm font-bold text-[#004E98] mt-1">
                    {edu.institution}
                  </p>
                </div>

                <div className="w-16 h-16 bg-[#111114] text-[#FFD60A] flex items-center justify-center border-2 border-[#111114] shadow-[4px_4px_0px_#D90429] shrink-0">
                  <GraduationCap className="w-9 h-9" />
                </div>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {edu.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 p-3.5 bg-[#F4EFE6] border-2 border-[#111114] font-comic-body text-sm text-[#111114]/85 leading-snug"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D90429] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
