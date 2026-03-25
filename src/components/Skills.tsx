"use client";

import { motion } from "framer-motion";

/* ─────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────── */
const FEATURED = [
  {
    title: "Playwright",
    sub: "TypeScript",
    tag: "Primary Automation",
    accent: "blue",
    level: 90,
    desc: "Advanced web automation across Chromium, Firefox, and WebKit. Expert in selector strategies, fixtures, and parallel execution."
  },
  {
    title: "Karate API",
    sub: "API Testing",
    tag: "API Automation",
    accent: "purple",
    level: 85,
    desc: "End-to-end API validation — contract testing, response assertions, chaining, and data-driven test coverage."
  },
  {
    title: "Selenium",
    sub: "Java / WebDriver",
    tag: "Functional Automation",
    accent: "emerald",
    level: 80,
    desc: "Cross-browser functional automation with Java. POM-structured frameworks with TestNG and Maven build lifecycle."
  },
];

const SKILL_GROUPS = [
  {
    emoji: "🧱",
    title: "Frameworks",
    accent: "amber",
    items: ["Page Object Model (POM)", "Data Driven Framework", "Hybrid Framework"]
  },
  {
    emoji: "🔌",
    title: "API & Integration",
    accent: "pink",
    items: ["Postman", "SoapUI", "Karate API"]
  },
  {
    emoji: "🧪",
    title: "Manual Testing",
    accent: "cyan",
    items: ["Functional", "Regression", "Smoke", "Sanity", "Retesting"]
  },
  {
    emoji: "🗄️",
    title: "Database",
    accent: "rose",
    items: ["SQL", "PostgreSQL", "Backend Validation"]
  },
  {
    emoji: "📋",
    title: "Test Management",
    accent: "blue",
    items: ["Jira (Zephyr)", "Azure DevOps", "Lambda Test", "KANE AI"]
  },
  {
    emoji: "📱",
    title: "Platforms",
    accent: "purple",
    items: ["Windows", "Android", "iOS", "Web & Mobile"]
  },
];

/* ─────────────────────────────────────────────────────────
   COLOR MAPS
───────────────────────────────────────────────────────── */
const AC: Record<string, {
  label: string; tag: string; bar: string; border: string; glow: string; dot: string;
}> = {
  blue:    { label: "text-blue-400",    tag: "bg-blue-500/10 text-blue-300 border-blue-500/20",     bar: "from-blue-500 to-blue-400",    border: "border-blue-500/20 hover:border-blue-500/40",    glow: "hover:shadow-[0_0_40px_-12px_rgba(59,130,246,0.5)]",   dot: "bg-blue-400"    },
  purple:  { label: "text-purple-400",  tag: "bg-purple-500/10 text-purple-300 border-purple-500/20", bar: "from-purple-500 to-purple-400", border: "border-purple-500/20 hover:border-purple-500/40", glow: "hover:shadow-[0_0_40px_-12px_rgba(168,85,247,0.5)]",   dot: "bg-purple-400"  },
  emerald: { label: "text-emerald-400", tag: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20", bar: "from-emerald-500 to-emerald-400", border: "border-emerald-500/20 hover:border-emerald-500/40", glow: "hover:shadow-[0_0_40px_-12px_rgba(16,185,129,0.5)]", dot: "bg-emerald-400" },
  amber:   { label: "text-amber-400",   tag: "bg-amber-500/10 text-amber-300 border-amber-500/20",   bar: "from-amber-500 to-amber-400",   border: "border-amber-500/20 hover:border-amber-500/40",   glow: "hover:shadow-[0_0_40px_-12px_rgba(245,158,11,0.5)]",   dot: "bg-amber-400"   },
  pink:    { label: "text-pink-400",    tag: "bg-pink-500/10 text-pink-300 border-pink-500/20",     bar: "from-pink-500 to-pink-400",    border: "border-pink-500/20 hover:border-pink-500/40",    glow: "hover:shadow-[0_0_40px_-12px_rgba(236,72,153,0.5)]",   dot: "bg-pink-400"    },
  cyan:    { label: "text-cyan-400",    tag: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",     bar: "from-cyan-500 to-cyan-400",    border: "border-cyan-500/20 hover:border-cyan-500/40",    glow: "hover:shadow-[0_0_40px_-12px_rgba(6,182,212,0.5)]",    dot: "bg-cyan-400"    },
  rose:    { label: "text-rose-400",    tag: "bg-rose-500/10 text-rose-300 border-rose-500/20",     bar: "from-rose-500 to-rose-400",    border: "border-rose-500/20 hover:border-rose-500/40",    glow: "hover:shadow-[0_0_40px_-12px_rgba(244,63,94,0.5)]",    dot: "bg-rose-400"    },
};

/* ─────────────────────────────────────────────────────────
   SUB-COMPONENTS
───────────────────────────────────────────────────────── */
function SkillBar({ level, accent }: { level: number; accent: string }) {
  const a = AC[accent];
  return (
    <div className="w-full bg-white/5 rounded-full h-1 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: "easeOut", delay: 0.2 }}
        className={`h-full rounded-full bg-gradient-to-r ${a.bar}`}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   MAIN
───────────────────────────────────────────────────────── */
export default function Skills() {
  return (
    <div className="py-28 px-6 md:px-12 lg:px-24 bg-[#050505]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="text-xs font-semibold tracking-[0.35em] uppercase text-blue-400 mb-4">Expertise</p>
          <h2 className="text-5xl md:text-6xl font-extrabold text-white tracking-tighter leading-none mb-5">
            Technical<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Arsenal</span>
          </h2>
          <div className="h-px w-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-5" />
          <p className="text-white/40 text-base max-w-md leading-relaxed">
            A refined skill set built across 4+ years in QA Engineering — from web automation to API validation.
          </p>
        </motion.div>

        {/* ── Featured Skills — with animated progress bars ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {FEATURED.map((skill, i) => {
            const a = AC[skill.accent];
            return (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group relative overflow-hidden rounded-2xl bg-white/[0.03] border ${a.border} ${a.glow} transition-all duration-300 p-7 flex flex-col gap-4`}
              >
                {/* Glow blob */}
                <div className={`absolute -top-8 -right-8 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br ${a.bar}`} />

                {/* Tag */}
                <span className={`self-start text-[10px] font-bold uppercase tracking-[0.2em] px-2.5 py-1 rounded-full border ${a.tag}`}>
                  {skill.tag}
                </span>

                {/* Title */}
                <div>
                  <h3 className={`text-2xl font-extrabold tracking-tight ${a.label}`}>{skill.title}</h3>
                  <p className="text-white/30 text-xs mt-0.5">{skill.sub}</p>
                </div>

                {/* Progress bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] text-white/25">
                    <span>Proficiency</span>
                    <span>{skill.level}%</span>
                  </div>
                  <SkillBar level={skill.level} accent={skill.accent} />
                </div>

                {/* Description */}
                <p className="text-white/40 text-xs leading-relaxed">{skill.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* ── Other skill groups — compact cards ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILL_GROUPS.map((group, i) => {
            const a = AC[group.accent];
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className={`group rounded-2xl bg-white/[0.022] border ${a.border} ${a.glow} transition-all duration-300 p-6 cursor-default`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{group.emoji}</span>
                  <h3 className={`text-sm font-bold ${a.label}`}>{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map(item => (
                    <span key={item} className={`text-[11px] font-medium px-3 py-1 rounded-full border ${a.tag}`}>
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
