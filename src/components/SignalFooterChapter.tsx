"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Github,
  Linkedin,
  Instagram,
  Mail,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import emailjs from "@emailjs/browser";

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    handle: "@Parthh28",
    href: "https://github.com/Parthh28",
    icon: Github,
    accent: "#111114",
  },
  {
    name: "LinkedIn",
    handle: "Parth Mehta",
    href: "https://www.linkedin.com/in/parth-mehta-31184337b/",
    icon: Linkedin,
    accent: "#004E98",
  },
  {
    name: "Instagram",
    handle: "@parthhh__.28",
    href: "https://www.instagram.com/parthhh__.28/",
    icon: Instagram,
    accent: "#D90429",
  },
  {
    name: "Email",
    handle: "mehta.h.parth@gmail.com",
    href: "mailto:mehta.h.parth@gmail.com",
    icon: Mail,
    accent: "#D90429",
  },
];

export default function SignalFooterChapter() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorText, setErrorText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorText("Please fill in your name, email, and message.");
      return;
    }

    setStatus("sending");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_id_placeholder";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_id_placeholder";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "public_key_placeholder";

    if (serviceId === "service_id_placeholder") {
      setTimeout(() => setStatus("sent"), 600);
      return;
    }

    emailjs
      .send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        publicKey
      )
      .then(
        () => setStatus("sent"),
        () => {
          setStatus("error");
          setErrorText("Signal interference — please try emailing me directly.");
        }
      );
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-4 sm:px-6 bg-[#111114] text-[#FFFDF7] overflow-hidden"
    >
      <div className="absolute inset-0 comic-halftone-light opacity-25 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-14">
          <span className="inline-block comic-caption-box px-3 py-1 font-comic-mono text-xs font-bold uppercase tracking-widest mb-3">
            CHAPTER 06 // SEND THE SIGNAL
          </span>
          <h2 className="font-comic-display text-5xl sm:text-7xl text-[#FFFDF7] comic-stroke uppercase leading-none">
            LET&apos;S BUILD SOMETHING <span className="text-[#FFD60A]">AMAZING</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form Comic Panel */}
          <div className="lg:col-span-7 bg-[#FFFDF7] text-[#111114] comic-panel-crimson p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 mx-auto bg-[#FFD60A] border-[3px] border-[#111114] shadow-[4px_4px_0px_#111114] flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9 text-[#111114]" />
                  </div>
                  <h3 className="font-comic-display text-4xl text-[#D90429]">
                    THWIP! SIGNAL RECEIVED!
                  </h3>
                  <p className="font-comic-body text-sm sm:text-base text-[#111114]/80 max-w-md mx-auto">
                    Thanks for reaching out! I&apos;ll get back to you as soon as I swing back to my desk.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm({ name: "", email: "", message: "" });
                      setStatus("idle");
                    }}
                    className="mt-2 px-5 py-2.5 bg-[#111114] text-[#FFD60A] font-comic-mono text-xs font-bold uppercase tracking-widest cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between border-b-2 border-[#111114]/15 pb-3">
                    <h3 className="font-comic-display text-3xl text-[#111114]">
                      DIRECT MESSAGE HQ
                    </h3>
                    <span className="font-comic-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-[#F4EFE6] border border-[#111114]">
                      OPEN FOR WORK
                    </span>
                  </div>

                  {errorText && (
                    <div className="p-3 bg-[#D90429]/10 border-2 border-[#D90429] text-[#D90429] font-comic-mono text-xs font-bold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorText}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-comic-mono text-xs font-bold uppercase tracking-wider mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Peter Parker"
                        className="w-full px-4 py-3 bg-[#F4EFE6] border-2 border-[#111114] font-comic-body text-sm focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#D90429] transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-comic-mono text-xs font-bold uppercase tracking-wider mb-1.5"
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 bg-[#F4EFE6] border-2 border-[#111114] font-comic-body text-sm focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#D90429] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-comic-mono text-xs font-bold uppercase tracking-wider mb-1.5"
                    >
                      Mission Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell me about your project, collaboration, or opportunity..."
                      className="w-full px-4 py-3 bg-[#F4EFE6] border-2 border-[#111114] font-comic-body text-sm resize-none focus:outline-none focus:bg-white focus:shadow-[3px_3px_0px_#D90429] transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full py-3.5 bg-[#D90429] hover:bg-[#004E98] disabled:opacity-60 text-white font-comic-display text-2xl tracking-wider uppercase comic-panel-sm flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                  >
                    <span>{status === "sending" ? "SENDING SIGNAL..." : "FIRE WEB SIGNAL"}</span>
                    <Send className="w-5 h-5" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Socials Network */}
          <div className="lg:col-span-5 space-y-4">
            <div className="comic-caption-box px-3 py-1 font-comic-mono text-xs font-bold uppercase tracking-widest w-fit">
              SOCIAL CHANNELS // CONNECT
            </div>

            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 bg-[#FFFDF7] text-[#111114] comic-panel-yellow hover:-translate-y-1 transition-transform group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className="w-11 h-11 flex items-center justify-center text-white border-2 border-[#111114] shrink-0"
                    style={{ backgroundColor: social.accent }}
                  >
                    <social.icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="font-comic-display text-2xl leading-none block group-hover:text-[#D90429] transition-colors">
                      {social.name}
                    </span>
                    <span className="font-comic-mono text-xs text-[#111114]/70 block truncate mt-0.5">
                      {social.handle}
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#111114]/50 group-hover:text-[#D90429] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

