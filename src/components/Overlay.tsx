"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // ── Section 1 · 0 – 25% ─────────────────────────────────────────
  const op1   = useTransform(scrollYProgress, [0, 0.06, 0.18, 0.26], [0, 1, 1, 0]);
  const y1    = useTransform(scrollYProgress, [0, 0.26], [60, -60]);
  const scale1 = useTransform(scrollYProgress, [0, 0.06, 0.18, 0.26], [0.92, 1, 1, 1.04]);

  // ── Section 2 · 28 – 54% ────────────────────────────────────────
  const op2   = useTransform(scrollYProgress, [0.26, 0.36, 0.47, 0.55], [0, 1, 1, 0]);
  const y2    = useTransform(scrollYProgress, [0.26, 0.55], [60, -60]);
  const x2    = useTransform(scrollYProgress, [0.26, 0.36], [-60, 0]);

  // ── Section 3 · 57 – 96% ────────────────────────────────────────
  const op3   = useTransform(scrollYProgress, [0.55, 0.65, 0.88, 0.96], [0, 1, 1, 0]);
  const y3    = useTransform(scrollYProgress, [0.55, 0.96], [60, -60]);
  const x3    = useTransform(scrollYProgress, [0.55, 0.65], [60, 0]);

  // Progress bar
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 h-[500vh] w-full pointer-events-none z-10"
    >
      {/* Thin scroll-progress bar — top of viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <motion.div
          style={{ scaleX, transformOrigin: "left" }}
          className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
        />

        {/* ── SECTION 1 · Centered intro ──────────────────────────── */}
        <motion.div
          style={{ opacity: op1, y: y1, scale: scale1 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        >
          {/* Badge */}
          <motion.div
            style={{ opacity: op1 }}
            className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-white/60">
              Available for automation
            </span>
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-white leading-none mb-4">
            Shubham
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              Chavan
            </span>
          </h1>

          <div className="flex items-center gap-3 mt-4">
            <div className="h-px w-12 bg-white/20" />
            <p className="text-sm md:text-base text-white/50 tracking-[0.25em] uppercase font-medium">
              QA Automation Engineer
            </p>
            <div className="h-px w-12 bg-white/20" />
          </div>

          {/* Skill chips */}
          <div className="flex flex-wrap justify-center gap-2 mt-8 max-w-sm">
            {["Playwright", "Selenium", "Karate API", "Postman"].map(s => (
              <span
                key={s}
                className="text-xs text-white/50 border border-white/10 px-3 py-1 rounded-full bg-white/[0.03]"
              >
                {s}
              </span>
            ))}
          </div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-10 flex flex-col items-center gap-2"
          >
            <span className="text-[10px] tracking-[0.3em] text-white/30 uppercase">scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
              className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
            />
          </motion.div>
        </motion.div>

        {/* ── SECTION 2 · Left-aligned ─────────────────────────────── */}
        <motion.div
          style={{ opacity: op2, y: y2, x: x2 }}
          className="absolute inset-0 flex flex-col justify-center px-8 md:px-24 max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.35em] uppercase text-blue-400 mb-5">
            The Experience
          </p>

          <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white leading-[1.05] mb-6">
            4+ Years of{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              QA Excellence
            </span>
            .
          </h2>

          <p className="text-base md:text-lg text-white/55 leading-relaxed max-w-md font-light">
            Delivering automation-driven quality across enterprise domains —
            HRMS, Airline, Healthcare, and Insurance — using Playwright,
            Selenium, and Karate API.
          </p>

          {/* Domain pills */}
          <div className="flex flex-wrap gap-2 mt-8">
            {["HRMS", "LMS", "Airline", "Healthcare", "Insurance"].map(d => (
              <span
                key={d}
                className="text-xs text-blue-300/70 bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 rounded-full"
              >
                {d}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ── SECTION 3 · Right-aligned ────────────────────────────── */}
        <motion.div
          style={{ opacity: op3, y: y3, x: x3 }}
          className="absolute inset-0 flex flex-col justify-center items-end px-8 md:px-24"
        >
          <div className="max-w-2xl text-right">
            <p className="text-xs font-semibold tracking-[0.35em] uppercase text-purple-400 mb-5">
              The Approach
            </p>

            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white leading-[1.05] mb-6">
              Bridging quality
              <br />
              and{" "}
              <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                automation
              </span>
              .
            </h2>

            <p className="text-base md:text-lg text-white/55 leading-relaxed max-w-md font-light ml-auto">
              Building scalable POM frameworks, validation-first API testing
              with Karate & Postman, and driving Agile quality engineering
              across Web and Mobile platforms.
            </p>

            {/* Expertise pills */}
            <div className="flex flex-wrap gap-2 mt-8 justify-end">
              {["POM Framework", "API Validation", "Agile QA", "Cross-Platform"].map(t => (
                <span
                  key={t}
                  className="text-xs text-purple-300/70 bg-purple-500/10 border border-purple-500/20 px-4 py-1.5 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
