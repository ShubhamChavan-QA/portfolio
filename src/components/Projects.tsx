"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Monitor, Users, ChevronDown } from "lucide-react";

const PROJECTS = [
  {
    index: "01",
    title: "ZingHR",
    subtitle: "Talent Management System",
    company: "ZingHR",
    duration: "April 2023 – June 2025",
    platform: "Windows · Android · iOS",
    teamSize: 25,
    domain: "HRMS & LMS",
    domainColor: "blue",
    description:
      "ZingHR provides a cloud-based HRMS and LMS platform for enterprise businesses. Encompasses employee lifecycle management, payroll, recruitment, PMS, PIP, geo-fencing, and online learning modules. Clients include SBI, HDFC, Reliance, Daiken, Emirates, and Burger King.",
    tools: ["Playwright (TypeScript)", "Selenium WebDriver", "Karate API", "Postman", "Lambda Test", "KANE AI", "Jira", "Functional Testing"]
  },
  {
    index: "02",
    title: "BA.com",
    subtitle: "British Airways Portal",
    company: "VHS Consultancy (TCS)",
    duration: "Feb 2022 – Jan 2023",
    platform: "Windows",
    teamSize: 14,
    domain: "Airline",
    domainColor: "purple",
    description:
      "A customer-facing web application for British Airways — supporting online flight booking, seat selection, ancillary services, and passenger management. Ensured seamless user journeys through rigorous functional, API, and regression testing.",
    tools: ["Karate API", "SoapUI", "Postman", "PostgreSQL", "Jira (Zephyr)", "Agile"]
  },
  {
    index: "03",
    title: "HRx",
    subtitle: "Bajaj Health App",
    company: "Quess Corp (Bajaj FinServ)",
    duration: "Sep 2021 – Feb 2022",
    platform: "Windows · Android",
    teamSize: 8,
    domain: "Healthcare",
    domainColor: "emerald",
    description:
      "A mobile and web-based healthcare app for online doctor consultations, appointment booking, and health records. Testing spanned cross-platform validation on both Android and web environments with Salesforce and Firebase integrations.",
    tools: ["Agile", "Jira", "SQL", "Postman", "Salesforce", "Firebase", "Functional Testing"]
  },
  {
    index: "04",
    title: "Proctor",
    subtitle: "Insurance Claim Processing Tool",
    company: "Coforge (SLK)",
    duration: "Jan 2021 – Sept 2021",
    platform: "Windows",
    teamSize: 8,
    domain: "Insurance",
    domainColor: "amber",
    description:
      "A specialized tool for insurance claim handlers to search, process, and track claim statuses. Focused on end-to-end workflow validation including edge cases, exception paths, and claim lifecycle accuracy.",
    tools: ["Manual Testing", "Jira", "Excel", "Test Case Design"]
  },
  {
    index: "05",
    title: "CHP",
    subtitle: "Insurance Claim Handling Platform",
    company: "WNS",
    duration: "Feb 2018 – Dec 2020",
    platform: "Windows",
    teamSize: 10,
    domain: "Insurance",
    domainColor: "rose",
    description:
      "An internal platform to process and track the lifecycle of insurance claims — from initial submission to final resolution. Responsibilities included claim verification, document validation, and email indexing workflows.",
    tools: ["Claim's Verification", "Email Indexing", "Data Validation", "Manual Testing"]
  }
];

const DOMAIN_COLORS: Record<string, { pill: string; number: string; bar: string }> = {
  blue:    { pill: "bg-blue-500/10 text-blue-300 border-blue-500/20",    number: "text-blue-500/20",    bar: "from-blue-500 to-blue-600"    },
  purple:  { pill: "bg-purple-500/10 text-purple-300 border-purple-500/20", number: "text-purple-500/20", bar: "from-purple-500 to-purple-600" },
  emerald: { pill: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20", number: "text-emerald-500/20", bar: "from-emerald-500 to-emerald-600" },
  amber:   { pill: "bg-amber-500/10 text-amber-300 border-amber-500/20",   number: "text-amber-500/20",   bar: "from-amber-500 to-amber-600"   },
  rose:    { pill: "bg-rose-500/10 text-rose-300 border-rose-500/20",     number: "text-rose-500/20",     bar: "from-rose-500 to-rose-600"     },
};

function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const dc = DOMAIN_COLORS[project.domainColor];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-2xl bg-white/[0.025] border border-white/[0.08] hover:border-white/[0.15] transition-all duration-300"
    >
      {/* Top color bar */}
      <div className={`h-[2px] w-full bg-gradient-to-r ${dc.bar} opacity-60`} />

      <div className="p-7">
        {/* Header row */}
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-start gap-4">
            {/* Large index number */}
            <span className={`text-5xl font-extrabold leading-none tracking-tighter ${dc.number} select-none`}>
              {project.index}
            </span>
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight leading-tight">
                {project.title}
              </h3>
              <p className="text-white/40 text-sm mt-0.5">{project.subtitle}</p>
            </div>
          </div>
          {/* Domain pill */}
          <span className={`shrink-0 text-[11px] font-semibold px-3 py-1 rounded-full border ${dc.pill}`}>
            {project.domain}
          </span>
        </div>

        {/* Meta row */}
        <div className="flex flex-wrap gap-4 mb-5 text-xs text-white/40 border-y border-white/[0.05] py-3">
          <span className="flex items-center gap-1.5">
            <CalendarDays size={12} className="text-white/30" />
            {project.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <Monitor size={12} className="text-white/30" />
            {project.platform}
          </span>
          <span className="flex items-center gap-1.5">
            <Users size={12} className="text-white/30" />
            Team of {project.teamSize}
          </span>
          <span className="text-white/25">{project.company}</span>
        </div>

        {/* Description */}
        <p className="text-white/50 text-sm leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Tools — collapsed by default */}
        <button
          onClick={() => setExpanded(v => !v)}
          className="flex items-center gap-1.5 text-xs text-white/30 hover:text-white/60 transition-colors mb-2"
        >
          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.25 }}
          >
            <ChevronDown size={13} />
          </motion.span>
          {expanded ? "Hide" : "Show"} tools & stack
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-2 pt-2">
                {project.tools.map(tool => (
                  <span
                    key={tool}
                    className="text-[11px] font-medium text-white/60 bg-white/[0.05] px-3 py-1 rounded-full border border-white/[0.07]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <div className="py-28 px-6 md:px-12 lg:px-24 bg-[#080808]">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-xs font-semibold tracking-[0.35em] uppercase text-pink-400 mb-4">
            Case Studies
          </p>
          <h2 className="text-5xl md:text-6xl font-extrabold text-white tracking-tighter leading-none mb-5">
            Project<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500">
              Experience
            </span>
          </h2>
          <div className="h-px w-24 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full" />
          <p className="text-white/40 text-base mt-5 max-w-md leading-relaxed">
            Five projects across HRMS, Airline, Healthcare, and Insurance — each with distinct testing challenges and toolchains.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.index} project={project} index={i} />
          ))}
        </div>

      </div>
    </div>
  );
}
