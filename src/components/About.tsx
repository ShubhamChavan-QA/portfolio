"use client";

import { motion } from "framer-motion";
import { Mail, Phone, GraduationCap, MapPin } from "lucide-react";

const SUMMARY_POINTS = [
  { label: "Experience",  icon: "⚡", accent: "blue",    text: "4+ Years in Software Testing — Automation and Manual — across enterprise-grade web and mobile applications." },
  { label: "Domains",     icon: "🌐", accent: "purple",  text: "HRMS, LMS, Airline, Healthcare, Insurance — delivering quality across highly regulated, user-critical platforms." },
  { label: "Automation",  icon: "🤖", accent: "cyan",    text: "Playwright (TypeScript) for web automation and Selenium WebDriver (Java) for functional test coverage at scale." },
  { label: "API Testing", icon: "🔌", accent: "pink",    text: "Karate API, Postman, and SoapUI for end-to-end API validation — contracts, error paths, and data integrity." },
  { label: "Frameworks",  icon: "🧱", accent: "emerald", text: "POM, Data-Driven, and Hybrid frameworks — built for reusability, maintainability, and continuous scale." },
  { label: "Agile",       icon: "🔄", accent: "amber",   text: "Agile/Scrum practitioner — sprint delivery, defect lifecycle management, and dev collaboration via Jira." },
  { label: "Database",    icon: "🗄️", accent: "rose",    text: "SQL and PostgreSQL for backend data validation — query-based assertion testing across relational databases." },
  { label: "Process",     icon: "📋", accent: "blue",    text: "Strong command of SDLC, STLC, and Test Case Design Techniques — ensuring coverage from requirement to release." },
];

const STATS = [
  { value: "4+",   label: "Years",     sub: "of experience"  },
  { value: "5",    label: "Domains",   sub: "covered"        },
  { value: "5",    label: "Companies", sub: "worked across"  },
  { value: "120+", label: "Tests",     sub: "daily execution" },
];

const PILL_COLORS: Record<string, string> = {
  blue:    "bg-blue-500/10 text-blue-400 border-blue-500/20",
  purple:  "bg-purple-500/10 text-purple-400 border-purple-500/20",
  cyan:    "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  pink:    "bg-pink-500/10 text-pink-400 border-pink-500/20",
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  amber:   "bg-amber-500/10 text-amber-400 border-amber-500/20",
  rose:    "bg-rose-500/10 text-rose-400 border-rose-500/20",
};

export default function About() {
  return (
    <div className="py-28 px-6 md:px-12 lg:px-24 bg-[#121212]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="text-xs font-semibold tracking-[0.35em] uppercase text-emerald-400 mb-4">Who I Am</p>
          <h2 className="text-5xl md:text-6xl font-extrabold text-white tracking-tighter leading-none mb-5">
            Professional<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">
              Summary
            </span>
          </h2>
          <div className="h-px w-24 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full" />
        </motion.div>

        {/* ── Bento Grid ─────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mb-4">

          {/* Identity Card — tall left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-4 row-span-2 relative overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-8 flex flex-col"
          >
            {/* Corner glow */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative flex flex-col flex-1">
              {/* Big initials avatar */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-black text-3xl mb-6 shadow-2xl shadow-blue-500/20"
              >
                SC
              </motion.div>

              <h3 className="text-2xl font-bold text-white tracking-tight mb-1">Shubham Chavan</h3>
              <p className="text-sm font-medium text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-6">
                QA Automation Engineer
              </p>

              {/* Contact rows */}
              <div className="space-y-3 mb-6">
                {[
                  { icon: Mail, text: "shubhamchavan07d@gmail.com", href: "mailto:shubhamchavan07d@gmail.com" },
                  { icon: Phone, text: "9762656477", href: undefined },
                  { icon: MapPin, text: "Maharashtra, India", href: undefined },
                ].map(({ icon: Icon, text, href }) => {
                  const El = href ? "a" : "div";
                  return (
                    <El
                      key={text}
                      {...(href ? { href } : {})}
                      className="flex items-center gap-3 text-sm text-white/45 hover:text-white/70 transition-colors group"
                    >
                      <div className="w-7 h-7 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center group-hover:border-white/20 transition-colors shrink-0">
                        <Icon size={13} className="text-white/30" />
                      </div>
                      <span className="truncate">{text}</span>
                    </El>
                  );
                })}
              </div>

              {/* Divider */}
              <div className="border-t border-white/[0.06] pt-5 mt-auto">
                <div className="flex items-center gap-2 text-[10px] text-white/25 uppercase tracking-widest mb-3">
                  <GraduationCap size={11} />
                  Education
                </div>
                <p className="text-white text-sm font-semibold">Bachelor of Commerce</p>
                <p className="text-white/40 text-xs mt-0.5">Pune University, Maharashtra · 2016</p>
              </div>
            </div>
          </motion.div>

          {/* Stats — top right 2×2 */}
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
              className="md:col-span-2 flex flex-col items-center justify-center text-center p-6 rounded-2xl bg-white/[0.025] border border-white/[0.07] hover:border-white/15 hover:bg-white/[0.04] transition-all duration-300 cursor-default"
            >
              <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-purple-500 tracking-tighter leading-none mb-1">
                {stat.value}
              </span>
              <span className="text-white text-xs font-semibold">{stat.label}</span>
              <span className="text-white/30 text-[10px] mt-0.5">{stat.sub}</span>
            </motion.div>
          ))}

          {/* Feature banner — wide bottom-right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-8 relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-950/60 to-purple-950/60 border border-blue-500/20 p-7 flex flex-col justify-between"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.12),transparent_60%)] pointer-events-none" />
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-blue-400/70 mb-3">Mission Statement</p>
            <blockquote className="text-xl md:text-2xl font-semibold text-white/80 leading-snug max-w-lg">
              "Delivering automation-driven quality across enterprise platforms — one reliable test suite at a time."
            </blockquote>
            <div className="flex flex-wrap gap-2 mt-6">
              {["Playwright", "Selenium", "Karate API", "POM", "Agile"].map(tag => (
                <span key={tag} className="text-xs text-blue-300/60 bg-blue-500/10 border border-blue-500/15 px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

        </div>

        {/* ── Summary cards 4-col grid ──────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SUMMARY_POINTS.map((point, index) => {
            const pillClass = PILL_COLORS[point.accent];
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.4, delay: index * 0.055 }}
                className="group p-5 rounded-xl bg-white/[0.022] border border-white/[0.06] hover:border-white/[0.13] hover:bg-white/[0.038] transition-all duration-300 cursor-default flex flex-col gap-3"
              >
                <div className="text-2xl leading-none">{point.icon}</div>
                <span className={`self-start text-[10px] font-bold uppercase tracking-[0.18em] px-2.5 py-1 rounded-full border ${pillClass}`}>
                  {point.label}
                </span>
                <p className="text-white/45 text-xs leading-relaxed">
                  {point.text}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
