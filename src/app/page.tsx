"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";

const NAV_LINKS = [
  { label: "About",      href: "#about"      },
  { label: "Skills",     href: "#skills"     },
  { label: "Experience", href: "#experience" },
  { label: "Projects",   href: "#projects"   },
];

function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [active, setActive]       = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight active section via IntersectionObserver
  useEffect(() => {
    const ids = NAV_LINKS.map(l => l.href.slice(1));
    const observers: IntersectionObserver[] = [];
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/60 backdrop-blur-xl border-b border-white/[0.06] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-white font-bold tracking-tighter text-lg"
        >
          SC<span className="text-blue-400">.</span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ label, href }) => {
            const id = href.slice(1);
            return (
              <button
                key={id}
                onClick={() => scrollTo(href)}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  active === id
                    ? "text-white"
                    : "text-white/50 hover:text-white/80"
                }`}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg bg-white/[0.07]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </nav>

        {/* CTA */}
        <a
          href="mailto:shubhamchavan07d@gmail.com"
          className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-black bg-white hover:bg-white/90 px-5 py-2 rounded-full transition-all duration-200 hover:scale-105"
        >
          Hire Me
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(v => !v)}
          className="md:hidden flex flex-col gap-[5px] p-2"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            className="block w-5 h-[2px] bg-white origin-center"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-5 h-[2px] bg-white"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            className="block w-5 h-[2px] bg-white origin-center"
          />
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full inset-x-0 bg-black/80 backdrop-blur-xl border-b border-white/10 px-6 py-6 flex flex-col gap-4"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => scrollTo(href)}
                className="text-left text-white/70 text-base font-medium hover:text-white transition-colors"
              >
                {label}
              </button>
            ))}
            <a
              href="mailto:shubhamchavan07d@gmail.com"
              className="mt-2 text-center text-sm font-semibold text-black bg-white px-5 py-2.5 rounded-full"
            >
              Hire Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/** Animated horizontal rule between sections */
function SectionDivider() {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: "easeInOut" }}
      style={{ transformOrigin: "left" }}
      className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mx-6 md:mx-24"
    />
  );
}

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="bg-[#121212] min-h-screen">
        {/* 1 · Scrollytelling Hero */}
        <section className="relative">
          <Overlay />
          <ScrollyCanvas />
        </section>

        <SectionDivider />

        {/* 2 · About */}
        <section id="about" className="relative z-20">
          <About />
        </section>

        <SectionDivider />

        {/* 3 · Skills */}
        <section id="skills" className="relative z-20">
          <Skills />
        </section>

        <SectionDivider />

        {/* 4 · Experience */}
        <section id="experience" className="relative z-20">
          <Experience />
        </section>

        <SectionDivider />

        {/* 5 · Projects */}
        <section id="projects" className="relative z-20">
          <Projects />
        </section>

        {/* Footer */}
        <footer className="relative z-20 bg-[#050505] border-t border-white/[0.05] mt-2">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-14 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-white font-bold tracking-tighter text-lg mb-1">
                SC<span className="text-blue-400">.</span>
              </p>
              <p className="text-white/30 text-sm">
                QA Automation Engineer · Open to new opportunities
              </p>
            </div>

            <div className="flex gap-6 text-sm text-white/40">
              {NAV_LINKS.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  onClick={e => {
                    e.preventDefault();
                    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="hover:text-white/70 transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>

            <p className="text-white/20 text-xs text-center md:text-right">
              © {new Date().getFullYear()} Shubham Chavan.<br />All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
