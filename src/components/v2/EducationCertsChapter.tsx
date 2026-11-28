"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, CheckCircle2, Calendar } from "lucide-react";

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

const CERTIFICATES = [
  {
    id: "CERT-01",
    title: "Responsive Web Design & Modern CSS",
    issuer: "Web Engineering Track",
    year: "2025",
    badge: "VERIFIED",
    color: "#D90429",
    skills: ["HTML5", "CSS3", "Tailwind", "Responsive UI"],
  },
  {
    id: "CERT-02",
    title: "Frontend Development with React & Next.js",
    issuer: "Modern JavaScript Track",
    year: "2025",
    badge: "VERIFIED",
    color: "#004E98",
    skills: ["React", "Next.js", "TypeScript", "State"],
  },
  {
    id: "CERT-03",
    title: "UI/UX Design & Interactive Prototyping",
    issuer: "Product Design Track",
    year: "2026",
    badge: "VERIFIED",
    color: "#111114",
    skills: ["UI Systems", "Wireframing", "UX Flows", "Motion"],
  },
];

export default function EducationCertsChapter() {
  return (
    <section
      id="v2-education"
      className="relative py-24 px-4 sm:px-6 bg-[#004E98] text-[#FFFDF7] border-b-[4px] border-[#111114] overflow-hidden"
    >
      <div className="absolute inset-0 v2-halftone-dark opacity-15 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Chapter Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <span className="inline-block v2-caption-box px-3 py-1 font-v2-mono text-xs font-bold uppercase tracking-widest mb-3">
              CHAPTER 03 // ACADEMY &amp; CREDENTIALS
            </span>
            <h2 className="font-v2-comic text-5xl sm:text-7xl text-[#FFFDF7] v2-comic-stroke uppercase leading-none">
              EDUCATION &amp; <span className="text-[#FFD60A]">CERTIFICATES</span>
            </h2>
          </div>
          <p className="font-v2-mono text-xs text-white/80 max-w-xs uppercase tracking-wider">
            {"// ACADEMIC TRAINING & VERIFIED SKILL BADGES"}
          </p>
        </div>

        {/* Education Dossier */}
        <div className="mb-14">
          <div className="flex items-center gap-2 font-v2-comic text-3xl text-[#FFD60A] v2-comic-stroke-sm mb-5">
            <GraduationCap className="w-7 h-7" />
            <span>ACADEMIC RECORD</span>
          </div>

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
                      <span className="inline-flex items-center gap-1.5 px-3 py-0.5 bg-[#D90429] text-white font-v2-mono text-xs font-bold">
                        <Calendar className="w-3.5 h-3.5" />
                        {edu.period}
                      </span>
                      <span className="px-2.5 py-0.5 bg-[#FFD60A] text-[#111114] border border-[#111114] font-v2-mono text-[10px] font-bold uppercase">
                        {edu.status}
                      </span>
                    </div>
                    <h3 className="font-v2-comic text-3xl sm:text-4xl text-[#111114] tracking-wide">
                      {edu.degree}
                    </h3>
                    <p className="font-v2-mono text-sm font-bold text-[#004E98] mt-1">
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
                      className="flex items-start gap-2.5 p-3.5 bg-[#F4EFE6] border-2 border-[#111114] font-v2-sans text-sm text-[#111114]/85 leading-snug"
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

        {/* Certificates Grid */}
        <div>
          <div className="flex items-center gap-2 font-v2-comic text-3xl text-[#FFD60A] v2-comic-stroke-sm mb-5">
            <Award className="w-7 h-7" />
            <span>CERTIFICATES &amp; BADGES</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CERTIFICATES.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30, rotate: idx % 2 === 0 ? -1 : 1 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[#FFFDF7] text-[#111114] comic-panel p-6 flex flex-col justify-between group hover:-translate-y-1.5 transition-transform"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className="px-2.5 py-0.5 text-white font-v2-mono text-[10px] font-bold uppercase tracking-widest"
                      style={{ backgroundColor: cert.color }}
                    >
                      {cert.id} • {cert.year}
                    </span>
                    <span className="inline-flex items-center gap-1 font-v2-mono text-[10px] font-bold text-[#004E98]">
                      <Award className="w-3.5 h-3.5 text-[#D90429]" />
                      {cert.badge}
                    </span>
                  </div>

                  <h3 className="font-v2-comic text-2xl sm:text-3xl text-[#111114] leading-tight mb-1.5 group-hover:text-[#D90429] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="font-v2-mono text-xs text-[#111114]/65 mb-5">
                    Issued by {cert.issuer}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t-2 border-dashed border-[#111114]/15">
                  {cert.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 bg-[#F4EFE6] border border-[#111114] font-v2-mono text-[10px] font-bold uppercase"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

