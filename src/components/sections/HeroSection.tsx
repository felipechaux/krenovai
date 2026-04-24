"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Cpu, TrendingUp, Shield } from "lucide-react";
import { useLang, t } from "@/context/LanguageContext";

export default function HeroSection() {
  const { tx } = useLang();

  const stats = [
    { value: tx(t.hero.stat1v), label: tx(t.hero.stat1l) },
    { value: tx(t.hero.stat2v), label: tx(t.hero.stat2l) },
    { value: tx(t.hero.stat3v), label: tx(t.hero.stat3l) },
    { value: tx(t.hero.stat4v), label: tx(t.hero.stat4l) },
  ];

  const pillars = [
    { icon: Shield,     label: tx(t.hero.pillar1) },
    { icon: TrendingUp, label: tx(t.hero.pillar2) },
    { icon: Cpu,        label: tx(t.hero.pillar3) },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg"
      aria-label="Hero section"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(16,185,129,0.08) 0%, rgba(16,185,129,0.03) 40%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom right, rgba(16,185,129,0.06) 0%, transparent 60%)",
        }}
      />

      {/* Circuit lines */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line x1="0" y1="30%" x2="100%" y2="30%" stroke="rgba(16,185,129,0.3)" strokeWidth="1" strokeDasharray="8 12" className="animate-dash" />
        <line x1="20%" y1="0" x2="20%" y2="100%" stroke="rgba(16,185,129,0.2)" strokeWidth="1" strokeDasharray="6 16" />
        <line x1="80%" y1="0" x2="80%" y2="100%" stroke="rgba(16,185,129,0.2)" strokeWidth="1" strokeDasharray="6 16" />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center pt-24 pb-16">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-emerald-500/25 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold text-emerald-400 tracking-widest uppercase" style={{ fontFamily: "'Exo 2', sans-serif" }}>
            {tx(t.hero.badge)}
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] tracking-tight mb-6"
          style={{ fontFamily: "'Orbitron', monospace" }}
        >
          <span className="text-white">{tx(t.hero.h1a)}</span>
          <br />
          <span className="gradient-text glow-text">{tx(t.hero.h1b)}</span>
          <br />
          <span className="text-white">{tx(t.hero.h1c)}</span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed"
          style={{ fontFamily: "'Exo 2', sans-serif" }}
        >
          {tx(t.hero.sub1)}{" "}
          <strong className="text-slate-200">{tx(t.hero.sub2)}</strong>
          {tx(t.hero.sub3)}
          <strong className="text-slate-200">{tx(t.hero.sub4)}</strong>
          {tx(t.hero.sub5)}{" "}
          <strong className="text-emerald-400">{tx(t.hero.sub6)}</strong>
          {tx(t.hero.sub7)}
        </motion.p>

        {/* Pillar badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {pillars.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2 px-4 py-2 rounded-lg glass-card border border-[rgba(16,185,129,0.15)]">
              <Icon className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
              <span className="text-sm text-slate-300" style={{ fontFamily: "'Exo 2', sans-serif" }}>{label}</span>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
        >
          <a
            href="#contact"
            className="group flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#050a14] font-bold text-base transition-all duration-200 glow-emerald cursor-pointer"
            style={{ fontFamily: "'Exo 2', sans-serif" }}
          >
            {tx(t.hero.ctaPrimary)}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </a>
          <a
            href="#services"
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl gradient-border-card border text-emerald-400 hover:text-emerald-300 font-semibold text-base transition-all duration-200 cursor-pointer"
            style={{ fontFamily: "'Exo 2', sans-serif" }}
          >
            {tx(t.hero.ctaSecondary)}
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-black gradient-text glow-text" style={{ fontFamily: "'Orbitron', monospace" }}>
                {value}
              </div>
              <div className="text-xs text-slate-500 mt-1 uppercase tracking-wider" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-600 tracking-widest uppercase" style={{ fontFamily: "'Exo 2', sans-serif" }}>
          {tx(t.hero.scroll)}
        </span>
        <ChevronDown className="w-5 h-5 text-emerald-500 animate-bounce" />
      </motion.div>
    </section>
  );
}
