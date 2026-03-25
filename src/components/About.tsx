"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, GraduationCap, Award, Briefcase } from "lucide-react";

/* ── Data ──────────────────────────────────────────── */
const STATS = [
  { value: "4+",   label: "Years",     icon: Award,     color: "blue"    },
  { value: "5",    label: "Domains",   icon: Briefcase, color: "purple"  },
  { value: "5",    label: "Companies", icon: Briefcase, color: "emerald" },
  { value: "120+", label: "Tests/day", icon: Award,     color: "pink"    },
];

const HIGHLIGHTS = [
  { icon: "⚡", label: "Automation",  accent: "blue",    text: "Playwright (TypeScript) · Selenium WebDriver (Java) — enterprise-grade test coverage." },
  { icon: "🔌", label: "API",         accent: "purple",  text: "Karate API · Postman · SoapUI — contract validation and end-to-end API testing." },
  { icon: "🧱", label: "Frameworks",  accent: "emerald", text: "POM · Data-Driven · Hybrid — built for reusability and long-term scale." },
  { icon: "🌐", label: "Domains",     accent: "amber",   text: "HRMS · LMS · Airline · Healthcare · Insurance — cross-industry QA leadership." },
  { icon: "🔄", label: "Agile",       accent: "pink",    text: "Scrum · Jira · Azure DevOps — sprint delivery and defect lifecycle ownership." },
  { icon: "🗄️", label: "Database",    accent: "cyan",    text: "SQL · PostgreSQL — backend validation through query-based assertion testing." },
];

const ACCENT: Record<string, { ring: string; bg: string; text: string; bar: string }> = {
  blue:    { ring: "ring-blue-500/30",    bg: "bg-blue-500/8",    text: "text-blue-400",    bar: "from-blue-500 to-cyan-400"       },
  purple:  { ring: "ring-purple-500/30",  bg: "bg-purple-500/8",  text: "text-purple-400",  bar: "from-purple-500 to-pink-400"     },
  emerald: { ring: "ring-emerald-500/30", bg: "bg-emerald-500/8", text: "text-emerald-400", bar: "from-emerald-500 to-teal-400"    },
  amber:   { ring: "ring-amber-500/30",   bg: "bg-amber-500/8",   text: "text-amber-400",   bar: "from-amber-500 to-yellow-400"    },
  pink:    { ring: "ring-pink-500/30",    bg: "bg-pink-500/8",    text: "text-pink-400",     bar: "from-pink-500 to-rose-400"      },
  cyan:    { ring: "ring-cyan-500/30",    bg: "bg-cyan-500/8",    text: "text-cyan-400",     bar: "from-cyan-500 to-blue-400"      },
};

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

/* ── Component ─────────────────────────────────────── */
export default function About() {
  return (
    <section className="relative overflow-hidden py-28 px-6 md:px-12 lg:px-24 bg-[#121212]">

      {/* Background texture radial gradient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-blue-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-6xl mx-auto">

        {/* ── HEADER ──────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-[10px] font-bold tracking-[0.45em] uppercase text-emerald-400 mb-4">Who I Am</p>
          <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-[1.0] mb-5">
            Professional
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-500">
              Summary
            </span>
          </h2>
          <div className="h-px w-28 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 rounded-full" />
        </motion.div>

        {/* ── TWO-COLUMN ROW ───────────────────────────── */}
        <div className="grid md:grid-cols-2 gap-5 mb-5">

          {/* LEFT — Identity card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.055] to-white/[0.01] p-8 flex flex-col gap-6"
          >
            {/* Decorative blobs */}
            <div className="absolute -top-16 -right-16 w-52 h-52 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-52 h-52 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

            {/* Avatar */}
            <div className="relative flex items-center gap-5">
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-black text-3xl shadow-xl shadow-blue-500/25">
                  SC
                </div>
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#121212] animate-pulse" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white tracking-tight">Shubham Chavan</h3>
                <p className="text-sm text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-medium mt-0.5">
                  QA Automation Engineer
                </p>
              </div>
            </div>

            {/* Quick quote */}
            <p className="text-white/40 text-sm leading-relaxed italic border-l-2 border-blue-500/30 pl-4">
              "Delivering automation-driven quality across enterprise platforms — one reliable test suite at a time."
            </p>

            {/* Contact */}
            <div className="space-y-3">
              {[
                { Icon: Mail,   value: "shubhamchavan07d@gmail.com", href: "mailto:shubhamchavan07d@gmail.com" },
                { Icon: Phone,  value: "9762656477" },
                { Icon: MapPin, value: "Maharashtra, India" },
              ].map(({ Icon, value, href }) => {
                const El: React.ElementType = href ? "a" : "div";
                return (
                  <El key={value} {...(href ? { href } : {})}
                    className="flex items-center gap-3 text-sm text-white/45 hover:text-white/70 transition-colors group cursor-pointer"
                  >
                    <span className="w-8 h-8 shrink-0 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center group-hover:border-white/20 transition-colors">
                      <Icon size={13} className="text-white/30" />
                    </span>
                    {value}
                  </El>
                );
              })}
            </div>

            {/* Education */}
            <div className="pt-5 border-t border-white/[0.06]">
              <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase text-white/25 mb-2">
                <GraduationCap size={11} /> Education
              </div>
              <p className="text-white text-sm font-semibold">Bachelor of Commerce</p>
              <p className="text-white/35 text-xs mt-0.5">Pune University · 2016 · 53.25%</p>
            </div>
          </motion.div>

          {/* RIGHT — stats 2×2 + wide banner */}
          <div className="flex flex-col gap-4">

            {/* Stats 2×2 */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.88 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                  className="flex flex-col items-center justify-center py-6 rounded-2xl bg-white/[0.025] border border-white/[0.07] hover:border-white/15 hover:bg-white/[0.04] transition-all duration-300 cursor-default"
                >
                  <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-purple-500 tracking-tighter leading-none">
                    {s.value}
                  </span>
                  <span className="text-white/60 text-xs font-semibold mt-1">{s.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Wide mission banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="relative flex-1 overflow-hidden rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-950/70 to-purple-950/50 p-7 flex flex-col justify-between"
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.15),transparent_65%)] pointer-events-none" />
              <p className="text-[10px] font-bold tracking-[0.35em] uppercase text-blue-400/70 mb-3">Core Strength</p>
              <p className="text-white/70 text-base leading-snug mb-5">
                Bridging development and quality — ensuring every release is fast, reliable, and thoroughly validated.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Playwright", "Karate API", "Selenium", "POM", "Agile"].map(t => (
                  <span key={t} className="text-xs text-blue-300/60 bg-blue-400/10 border border-blue-400/15 px-3 py-1 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── HIGHLIGHT CARDS ─────────────────────────── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-30px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {HIGHLIGHTS.map((h) => {
            const a = ACCENT[h.accent];
            return (
              <motion.div
                key={h.label}
                variants={itemVariants}
                className={`group flex flex-col gap-3 p-5 rounded-2xl border border-white/[0.06] hover:border-white/[0.14] bg-white/[0.02] hover:bg-white/[0.035] transition-all duration-300 cursor-default`}
              >
                {/* Icon + label badge */}
                <div className="flex items-center gap-3">
                  <span className="text-2xl leading-none">{h.icon}</span>
                  <span className={`text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded-full ring-1 ${a.ring} ${a.bg} ${a.text}`}>
                    {h.label}
                  </span>
                </div>

                {/* Accent bar */}
                <div className={`h-px bg-gradient-to-r ${a.bar} opacity-30 group-hover:opacity-60 transition-opacity duration-300`} />

                {/* Text */}
                <p className="text-white/45 text-xs leading-relaxed">{h.text}</p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
