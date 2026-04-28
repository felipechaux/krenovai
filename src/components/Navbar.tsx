"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";
import { useLang, t } from "@/context/LanguageContext";

export default function Navbar() {
  const { lang, toggle, tx } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: tx(t.nav.services),  href: "#services" },
    { label: tx(t.nav.bundle),    href: "#bundle" },
    { label: tx(t.nav.pricing),   href: "#pricing" },
    { label: tx(t.nav.portfolio), href: "#portfolio" },
    { label: tx(t.nav.about),     href: "#about" },
    { label: tx(t.nav.contact),   href: "#contact" },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-card border-b border-[rgba(16,185,129,0.15)] py-3"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group" aria-label="Krenovai Solutions home">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-emerald-500/10 border border-emerald-500/30 group-hover:border-emerald-400/60 transition-all duration-300">
            <Zap className="w-4 h-4 text-emerald-400" strokeWidth={2.5} />
          </div>
          <span
            className="font-bold text-lg tracking-wide"
            style={{ fontFamily: "'Orbitron', monospace" }}
          >
            <span className="gradient-text">KRENOVAI</span>
            <span className="text-slate-400 font-normal text-sm ml-1">Solutions</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-400 hover:text-emerald-400 transition-colors duration-200 relative group cursor-pointer"
              style={{ fontFamily: "'Exo 2', sans-serif" }}
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-emerald-400 group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* Right side: lang toggle + CTA */}
        <div className="hidden md:flex items-center gap-3">
          {/* Language toggle */}
          <button
            onClick={toggle}
            aria-label={lang === "es" ? "Switch to English" : "Cambiar a Español"}
            className="relative flex items-center h-8 w-[72px] rounded-full border border-[rgba(16,185,129,0.25)] bg-[rgba(16,185,129,0.05)] hover:border-emerald-500/50 transition-all duration-200 cursor-pointer overflow-hidden"
            title={lang === "es" ? "Switch to English" : "Cambiar a Español"}
          >
            {/* Sliding pill */}
            <motion.span
              layout
              animate={{ x: lang === "es" ? 2 : 38 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="absolute w-[30px] h-[26px] rounded-full bg-emerald-500 z-10"
            />
            {/* Labels */}
            <span
              className={`relative z-20 w-1/2 text-center text-[11px] font-bold transition-colors duration-200 ${
                lang === "es" ? "text-[#050a14]" : "text-slate-500"
              }`}
              style={{ fontFamily: "'Exo 2', sans-serif" }}
            >
              ES
            </span>
            <span
              className={`relative z-20 w-1/2 text-center text-[11px] font-bold transition-colors duration-200 ${
                lang === "en" ? "text-[#050a14]" : "text-slate-500"
              }`}
              style={{ fontFamily: "'Exo 2', sans-serif" }}
            >
              EN
            </span>
          </button>

          {/* CTA */}
          <a
            href="#contact"
            className="px-5 py-2 text-sm font-semibold rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#050a14] transition-all duration-200 cursor-pointer glow-emerald animate-pulse-glow"
            style={{ fontFamily: "'Exo 2', sans-serif" }}
          >
            {tx(t.nav.cta)}
          </a>
        </div>

        {/* Mobile: lang toggle + hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggle}
            aria-label={lang === "es" ? "Switch to English" : "Cambiar a Español"}
            className="relative flex items-center h-7 w-[60px] rounded-full border border-[rgba(16,185,129,0.25)] bg-[rgba(16,185,129,0.05)] cursor-pointer overflow-hidden"
          >
            <motion.span
              layout
              animate={{ x: lang === "es" ? 2 : 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="absolute w-[26px] h-[23px] rounded-full bg-emerald-500 z-10"
            />
            <span
              className={`relative z-20 w-1/2 text-center text-[10px] font-bold transition-colors duration-200 ${
                lang === "es" ? "text-[#050a14]" : "text-slate-500"
              }`}
              style={{ fontFamily: "'Exo 2', sans-serif" }}
            >
              ES
            </span>
            <span
              className={`relative z-20 w-1/2 text-center text-[10px] font-bold transition-colors duration-200 ${
                lang === "en" ? "text-[#050a14]" : "text-slate-500"
              }`}
              style={{ fontFamily: "'Exo 2', sans-serif" }}
            >
              EN
            </span>
          </button>

          <button
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-slate-300 hover:text-emerald-400 transition-colors cursor-pointer p-1"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden glass-card border-t border-[rgba(16,185,129,0.1)] overflow-hidden"
          >
            <nav className="flex flex-col px-6 py-4 gap-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-slate-300 hover:text-emerald-400 transition-colors border-b border-[rgba(255,255,255,0.04)] last:border-0 cursor-pointer"
                  style={{ fontFamily: "'Exo 2', sans-serif" }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 py-3 text-center font-semibold rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#050a14] transition-colors cursor-pointer"
                style={{ fontFamily: "'Exo 2', sans-serif" }}
              >
                {tx(t.nav.cta)}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
