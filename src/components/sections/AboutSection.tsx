"use client";

import { motion } from "framer-motion";
import { MapPin, Users, Award, Lightbulb } from "lucide-react";
import { useLang, t } from "@/context/LanguageContext";

export default function AboutSection() {
  const { tx } = useLang();

  const values = [
    {
      icon: Award,
      title: tx(t.about.v1title),
      description: tx(t.about.v1desc),
    },
    {
      icon: Users,
      title: tx(t.about.v2title),
      description: tx(t.about.v2desc),
    },
    {
      icon: Lightbulb,
      title: tx(t.about.v3title),
      description: tx(t.about.v3desc),
    },
    {
      icon: MapPin,
      title: tx(t.about.v4title),
      description: tx(t.about.v4desc),
    },
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative" aria-labelledby="about-heading">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left - visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main "about" card */}
            <div className="gradient-border-card rounded-2xl p-8 relative overflow-hidden">
              {/* Background decoration */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at top right, rgba(16,185,129,0.06) 0%, transparent 60%)",
                }}
              />

              <div className="relative z-10">
                {/* Logo placeholder */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center animate-pulse-glow">
                    <span
                      className="text-emerald-400 font-black text-lg"
                      style={{ fontFamily: "'Orbitron', monospace" }}
                    >
                      K
                    </span>
                  </div>
                  <div>
                    <div
                      className="font-black text-white text-lg"
                      style={{ fontFamily: "'Orbitron', monospace" }}
                    >
                      KRENOVAI
                    </div>
                    <div
                      className="text-slate-500 text-xs"
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                    >
                      Solutions
                    </div>
                  </div>
                </div>

                <blockquote
                  className="text-slate-300 text-xl leading-relaxed mb-6 italic border-l-2 border-emerald-500 pl-4"
                  style={{ fontFamily: "'Exo 2', sans-serif" }}
                >
                  &ldquo;{tx(t.about.quote)}&rdquo;
                </blockquote>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                    <span className="text-emerald-300 font-bold text-sm">FC</span>
                  </div>
                  <div>
                    <div
                      className="text-white text-sm font-semibold"
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                    >
                      Felipe Chaux
                    </div>
                    <div
                      className="text-emerald-400 text-xs"
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                    >
                      {tx(t.about.founderRole)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating metric cards */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 glass-card rounded-xl p-4 border border-emerald-500/20 hidden lg:block"
            >
              <div
                className="text-2xl font-black gradient-text"
                style={{ fontFamily: "'Orbitron', monospace" }}
              >
                LATAM
              </div>
              <div
                className="text-xs text-slate-500 mt-0.5"
                style={{ fontFamily: "'Exo 2', sans-serif" }}
              >
                {tx(t.about.floatLabel1)}
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-4 -left-4 glass-card rounded-xl p-4 border border-emerald-500/20 hidden lg:block"
            >
              <div
                className="text-2xl font-black gradient-text"
                style={{ fontFamily: "'Orbitron', monospace" }}
              >
                3-in-1
              </div>
              <div
                className="text-xs text-slate-500 mt-0.5"
                style={{ fontFamily: "'Exo 2', sans-serif" }}
              >
                {tx(t.about.floatLabel2)}
              </div>
            </motion.div>
          </motion.div>

          {/* Right - text and values */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span
              className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-emerald-400 mb-4"
              style={{ fontFamily: "'Exo 2', sans-serif" }}
            >
              {tx(t.about.sectionLabel)}
            </span>
            <h2
              id="about-heading"
              className="text-3xl md:text-4xl font-black text-white mb-5 leading-tight"
              style={{ fontFamily: "'Orbitron', monospace" }}
            >
              {tx(t.about.h2a)}{" "}
              <span className="gradient-text">{tx(t.about.h2b)}</span>
            </h2>
            <p
              className="text-slate-400 text-base leading-relaxed mb-8"
              style={{ fontFamily: "'Exo 2', sans-serif" }}
            >
              {tx(t.about.p1)}
            </p>
            <p
              className="text-slate-400 text-base leading-relaxed mb-10"
              style={{ fontFamily: "'Exo 2', sans-serif" }}
            >
              {tx(t.about.p2)}
            </p>

            {/* Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4
                      className="text-sm font-bold text-white mb-0.5"
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                    >
                      {title}
                    </h4>
                    <p
                      className="text-xs text-slate-500 leading-relaxed"
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                    >
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
