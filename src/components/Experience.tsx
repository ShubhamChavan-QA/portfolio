"use client";

import { motion } from "framer-motion";

const EXPERIENCES = [
  {
    index: "01",
    role: "QA Executive",
    company: "ZingHR",
    duration: "April 2023 – June 2025",
    domain: "HRMS & LMS",
    accent: "blue",
    responsibilities: [
      "Developed and maintained automated test scripts using Playwright (TypeScript) and Selenium WebDriver.",
      "Designed reusable test automation framework following Page Object Model (POM) architecture.",
      "Performed cross-browser and cross-device testing on web & mobile applications across Windows, Android, and iOS.",
      "Validated API responses and data contracts using Karate API and Postman.",
      "Executed regression, smoke, and sanity test suites across multiple feature releases.",
      "Collaborated with Agile/Scrum team using Jira, Lambda Test, and KANE AI for defect tracking and reporting."
    ]
  },
  {
    index: "02",
    role: "Software Engineer",
    company: "VHS Consultancy (TCS)",
    duration: "Feb 2022 – Jan 2023",
    domain: "Airline",
    accent: "purple",
    responsibilities: [
      "Worked on BA.com (British Airways) — a customer-facing application for online flight bookings and ancillary services.",
      "Performed functional, regression, and API testing using Karate API, SoapUI, and Postman.",
      "Managed test cases and defect lifecycle tracking via Jira (Zephyr).",
      "Validated backend data consistency using SQL and PostgreSQL queries.",
      "Delivered on sprint-based milestones in Agile ceremonies alongside development and BA teams."
    ]
  },
  {
    index: "03",
    role: "Manual Tester",
    company: "Quess Corp (Bajaj FinServ)",
    duration: "Sep 2021 – Feb 2022",
    domain: "Healthcare",
    accent: "emerald",
    responsibilities: [
      "Tested HRx (Bajaj Health App) — a mobile and web-based app for online doctor consultations.",
      "Performed functional, regression, and UAT testing across Android and Web platforms.",
      "Utilized Salesforce and Firebase integrations for environment validation and tracking.",
      "Documented and tracked test cases in Jira with quick developer liaison for bug resolution."
    ]
  },
  {
    index: "04",
    role: "Test Analyst",
    company: "Coforge (SLK)",
    duration: "Jan 2021 – Sept 2021",
    domain: "Insurance",
    accent: "amber",
    responsibilities: [
      "Tested Proctor — an insurance claim processing tool for search, processing, and claim status tracking.",
      "Performed manual functional testing covering claim workflow and exception paths.",
      "Documented test scenarios and submitted defect reports via Jira.",
      "Coordinated with BAs for requirement clarity and test plan creation."
    ]
  },
  {
    index: "05",
    role: "Sr. Associate",
    company: "WNS",
    duration: "Feb 2018 – Dec 2020",
    domain: "Insurance",
    accent: "rose",
    responsibilities: [
      "Worked on CHP (Insurance Claim Handling Platform) — a claims lifecycle management application.",
      "Responsible for claim verification, document validation, and email indexing workflows.",
      "Maintained accuracy in high-volume data processing tasks with strict quality standards.",
      "Coordinated with internal QA teams to validate claim data integrity."
    ]
  }
];

const ACCENT_MAP: Record<string, { dot: string; pill: string; line: string; border: string; num: string }> = {
  blue:    { dot: "bg-blue-500",    pill: "bg-blue-500/10 text-blue-300 border-blue-500/20",    line: "border-blue-500/30",    border: "hover:border-blue-500/25",    num: "text-blue-500/15"    },
  purple:  { dot: "bg-purple-500",  pill: "bg-purple-500/10 text-purple-300 border-purple-500/20", line: "border-purple-500/30", border: "hover:border-purple-500/25",  num: "text-purple-500/15"  },
  emerald: { dot: "bg-emerald-500", pill: "bg-emerald-500/10 text-emerald-300 border-emerald-500/20", line: "border-emerald-500/30", border: "hover:border-emerald-500/25", num: "text-emerald-500/15" },
  amber:   { dot: "bg-amber-500",   pill: "bg-amber-500/10 text-amber-300 border-amber-500/20",   line: "border-amber-500/30",   border: "hover:border-amber-500/25",   num: "text-amber-500/15"   },
  rose:    { dot: "bg-rose-500",    pill: "bg-rose-500/10 text-rose-300 border-rose-500/20",     line: "border-rose-500/30",     border: "hover:border-rose-500/25",    num: "text-rose-500/15"    },
};

export default function Experience() {
  return (
    <div className="py-28 px-6 md:px-12 lg:px-24 bg-[#0a0a0a]">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-xs font-semibold tracking-[0.35em] uppercase text-purple-400 mb-4">
            Career Journey
          </p>
          <h2 className="text-5xl md:text-6xl font-extrabold text-white tracking-tighter leading-none mb-5">
            Work<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Experience
            </span>
          </h2>
          <div className="h-px w-24 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
          <p className="text-white/40 text-base mt-5 max-w-md leading-relaxed">
            4+ years across HRMS, Airline, Healthcare, and Insurance — building quality into every release.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical connecting line */}
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-gradient-to-b from-white/10 via-white/5 to-transparent hidden md:block" />

          <div className="space-y-6">
            {EXPERIENCES.map((exp, index) => {
              const a = ACCENT_MAP[exp.accent];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, delay: index * 0.08 }}
                  className="relative flex gap-6 md:gap-8"
                >
                  {/* Timeline dot */}
                  <div className="relative hidden md:flex flex-col items-center shrink-0">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-[#0a0a0a] border-2 ${a.line} z-10`}>
                      <div className={`w-3 h-3 rounded-full ${a.dot}`} />
                    </div>
                  </div>

                  {/* Card */}
                  <div className={`flex-1 relative overflow-hidden rounded-2xl bg-white/[0.025] border border-white/[0.08] ${a.border} transition-all duration-300 group`}>
                    {/* Top accent bar */}
                    <div className={`absolute top-0 left-0 right-0 h-[1.5px] ${a.dot} opacity-40`} />

                    <div className="p-6 md:p-7">
                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                        <div className="flex items-center gap-4">
                          {/* Index */}
                          <span className={`text-4xl font-extrabold leading-none tracking-tighter ${a.num} select-none`}>
                            {exp.index}
                          </span>
                          <div>
                            <h3 className="text-lg font-bold text-white tracking-tight leading-tight">
                              {exp.role}
                            </h3>
                            <p className="text-white/40 text-sm">{exp.company}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${a.pill}`}>
                            {exp.domain}
                          </span>
                          <span className="text-xs text-white/25 whitespace-nowrap hidden sm:block">
                            {exp.duration}
                          </span>
                        </div>
                      </div>

                      {/* Duration — mobile only */}
                      <p className="text-xs text-white/25 mb-4 sm:hidden">{exp.duration}</p>

                      {/* Responsibilities */}
                      <ul className="space-y-2.5">
                        {exp.responsibilities.map((resp, rIdx) => (
                          <motion.li
                            key={rIdx}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.05 + rIdx * 0.04 }}
                            className="flex items-start gap-3 text-white/50 text-sm leading-relaxed"
                          >
                            <span className={`mt-1.5 shrink-0 w-1 h-1 rounded-full ${a.dot}`} />
                            {resp}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* End-of-timeline marker */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="hidden md:flex items-center gap-3 mt-6 pl-1"
          >
            <div className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white/20" />
            </div>
            <p className="text-xs text-white/20 tracking-widest uppercase">Feb 2018 · The beginning</p>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
