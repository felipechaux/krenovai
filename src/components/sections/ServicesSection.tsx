"use client";

import { motion, type Variants } from "framer-motion";
import { Shield, TrendingUp, Cpu, CheckCircle2 } from "lucide-react";
import { useLang, t } from "@/context/LanguageContext";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function ServicesSection() {
  const { tx } = useLang();

  const services = [
    {
      icon: Shield,
      number: "01",
      subtitle: tx(t.services.s1subtitle),
      title:    tx(t.services.s1title),
      desc:     tx(t.services.s1desc),
      features: [
        tx(t.services.s1f1), tx(t.services.s1f2), tx(t.services.s1f3),
        tx(t.services.s1f4), tx(t.services.s1f5),
      ],
      highlight: tx(t.services.s1hl),
    },
    {
      icon: TrendingUp,
      number: "02",
      subtitle: tx(t.services.s2subtitle),
      title:    tx(t.services.s2title),
      desc:     tx(t.services.s2desc),
      features: [
        tx(t.services.s2f1), tx(t.services.s2f2), tx(t.services.s2f3),
        tx(t.services.s2f4), tx(t.services.s2f5),
      ],
      highlight: tx(t.services.s2hl),
    },
    {
      icon: Cpu,
      number: "03",
      subtitle: tx(t.services.s3subtitle),
      title:    tx(t.services.s3title),
      desc:     tx(t.services.s3desc),
      features: [
        tx(t.services.s3f1), tx(t.services.s3f2), tx(t.services.s3f3),
        tx(t.services.s3f4), tx(t.services.s3f5),
      ],
      highlight: tx(t.services.s3hl),
    },
  ];

  return (
    <section id="services" className="py-24 md:py-32 relative overflow-hidden" aria-labelledby="services-heading">
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-emerald-500/40" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-emerald-400 mb-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>
            {tx(t.services.sectionLabel)}
          </span>
          <h2 id="services-heading" className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-5" style={{ fontFamily: "'Orbitron', monospace" }}>
            {tx(t.services.h2a)}{" "}
            <span className="gradient-text">{tx(t.services.h2b)}</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-base md:text-lg leading-relaxed" style={{ fontFamily: "'Exo 2', sans-serif" }}>
            {tx(t.services.intro)}
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.number}
                variants={cardVariants}
                className="gradient-border-card glass-card glass-card-hover rounded-2xl p-8 flex flex-col group relative overflow-hidden"
              >
                <span aria-hidden="true" className="absolute top-4 right-6 text-6xl font-black text-white/[0.03] select-none pointer-events-none" style={{ fontFamily: "'Orbitron', monospace" }}>
                  {service.number}
                </span>

                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110" style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)", boxShadow: "0 0 20px rgba(16,185,129,0.15)" }}>
                  <Icon className="w-6 h-6 text-emerald-400" strokeWidth={1.5} />
                </div>

                <span className="text-xs font-semibold tracking-widest uppercase text-emerald-400 mb-2" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                  {service.subtitle}
                </span>
                <h3 className="text-xl font-bold text-white mb-3 leading-snug" style={{ fontFamily: "'Orbitron', monospace" }}>
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                  {service.desc}
                </p>

                <ul className="flex flex-col gap-2.5 mb-6 flex-1">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-slate-300" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" strokeWidth={2} />
                      {feat}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-[rgba(16,185,129,0.1)]">
                  <span className="text-xs font-bold text-emerald-400" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                    ✦ {service.highlight}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
