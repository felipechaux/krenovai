"use client";

import { motion } from "framer-motion";
import { Zap, Shield, TrendingUp, Cpu, ArrowRight, Star } from "lucide-react";
import { useLang, t } from "@/context/LanguageContext";

export default function BundleSection() {
  const { tx } = useLang();

  const bundleFeatures = [
    { icon: Shield,     title: tx(t.bundle.f1title), detail: tx(t.bundle.f1desc) },
    { icon: TrendingUp, title: tx(t.bundle.f2title), detail: tx(t.bundle.f2desc) },
    { icon: Cpu,        title: tx(t.bundle.f3title), detail: tx(t.bundle.f3desc) },
    { icon: Zap,        title: tx(t.bundle.f4title), detail: tx(t.bundle.f4desc) },
  ];

  const comparisons = [
    { aspect: tx(t.bundle.cmpA), standalone: true,  bundle: true },
    { aspect: tx(t.bundle.cmpB), standalone: false, bundle: true },
    { aspect: tx(t.bundle.cmpC), standalone: false, bundle: true },
    { aspect: tx(t.bundle.cmpD), standalone: true,  bundle: true },
    { aspect: tx(t.bundle.cmpE), standalone: false, bundle: true },
    { aspect: tx(t.bundle.cmpF), standalone: false, bundle: true },
    { aspect: tx(t.bundle.cmpG), standalone: false, bundle: true },
  ];

  const CheckIcon = () => (
    <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  );
  const CheckIconSm = () => (
    <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  );
  const XIcon = () => (
    <svg className="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 20 20" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );

  return (
    <section id="bundle" className="py-24 md:py-32 relative overflow-hidden" aria-labelledby="bundle-heading">
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(16,185,129,0.05) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-emerald-400 mb-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>
              {tx(t.bundle.sectionLabel)}
            </span>
            <h2 id="bundle-heading" className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight" style={{ fontFamily: "'Orbitron', monospace" }}>
              {tx(t.bundle.h2a)}{" "}
              <span className="gradient-text">{tx(t.bundle.h2b)}</span>
            </h2>
            <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-8" style={{ fontFamily: "'Exo 2', sans-serif" }}>
              {tx(t.bundle.intro)}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {bundleFeatures.map(({ icon: Icon, title, detail }) => (
                <div key={title} className="glass-card glass-card-hover rounded-xl p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
                    </div>
                    <span className="text-sm font-bold text-white" style={{ fontFamily: "'Exo 2', sans-serif" }}>{title}</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed" style={{ fontFamily: "'Exo 2', sans-serif" }}>{detail}</p>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#050a14] font-bold text-sm transition-all duration-200 glow-emerald cursor-pointer"
              style={{ fontFamily: "'Exo 2', sans-serif" }}
            >
              {tx(t.bundle.cta)}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
          </motion.div>

          {/* Right — comparison card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="gradient-border-card rounded-2xl overflow-hidden">
              <div className="bg-emerald-500/10 border-b border-[rgba(16,185,129,0.15)] p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="flex items-center gap-2 text-emerald-400 font-bold text-lg" style={{ fontFamily: "'Orbitron', monospace" }}>
                    <Star className="w-5 h-5 fill-emerald-400" />
                    {tx(t.bundle.cardTitle)}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold tracking-wide">
                    {tx(t.bundle.cardBadge)}
                  </span>
                </div>
                <p className="text-sm text-slate-400" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                  {tx(t.bundle.cardSub)}
                </p>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider col-span-1" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                    {tx(t.bundle.tableFeature)}
                  </span>
                  <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider text-center" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                    {tx(t.bundle.tableSingle)}
                  </span>
                  <span className="text-xs text-emerald-400 font-semibold uppercase tracking-wider text-center" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                    {tx(t.bundle.tableBundle)}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  {comparisons.map(({ aspect, standalone, bundle: hasBundle }) => (
                    <div key={aspect} className="grid grid-cols-3 gap-2 py-2.5 border-b border-[rgba(255,255,255,0.04)] last:border-0 items-center">
                      <span className="text-xs text-slate-300 col-span-1" style={{ fontFamily: "'Exo 2', sans-serif" }}>{aspect}</span>
                      <div className="flex justify-center">{standalone ? <CheckIconSm /> : <XIcon />}</div>
                      <div className="flex justify-center">{hasBundle ? <CheckIcon /> : <XIcon />}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/15">
                  <p
                    className="text-xs text-slate-400 text-center"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                    dangerouslySetInnerHTML={{
                      __html: tx(t.bundle.savings).replace(
                        /<em>(.*?)<\/em>/g,
                        '<em class="text-emerald-400 font-bold not-italic">$1</em>'
                      ),
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
    </section>
  );
}
