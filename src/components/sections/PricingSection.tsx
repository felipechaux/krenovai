"use client";

import { motion } from "framer-motion";
import { Rocket, TrendingUp, Crown, ArrowRight, Zap, Clock } from "lucide-react";
import { useLang, t } from "@/context/LanguageContext";

const CheckMark = () => (
  <svg className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
  </svg>
);

const XMark = () => (
  <svg className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" fill="none" viewBox="0 0 20 20" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default function PricingSection() {
  const { tx } = useLang();

  const plans = [
    {
      key: "p1",
      Icon: Rocket,
      name: tx(t.pricing.p1name),
      tagline: tx(t.pricing.p1tagline),
      price: tx(t.pricing.p1price),
      currency: tx(t.pricing.p1currency),
      delivery: tx(t.pricing.p1delivery),
      roi: tx(t.pricing.p1roi),
      features: [
        { text: tx(t.pricing.p1f1), ok: true },
        { text: tx(t.pricing.p1f2), ok: true },
        { text: tx(t.pricing.p1f3), ok: true },
        { text: tx(t.pricing.p1f4), ok: true },
        { text: tx(t.pricing.p1f5), ok: true },
        { text: tx(t.pricing.p1f6), ok: false },
        { text: tx(t.pricing.p1f7), ok: false },
        { text: tx(t.pricing.p1f8), ok: false },
      ],
      cta: tx(t.pricing.p1cta),
      popular: false,
      badge: null as string | null,
      color: "blue" as const,
    },
    {
      key: "p2",
      Icon: TrendingUp,
      name: tx(t.pricing.p2name),
      tagline: tx(t.pricing.p2tagline),
      price: tx(t.pricing.p2price),
      currency: tx(t.pricing.p2currency),
      delivery: tx(t.pricing.p2delivery),
      roi: tx(t.pricing.p2roi),
      features: [
        { text: tx(t.pricing.p2f1), ok: true },
        { text: tx(t.pricing.p2f2), ok: true },
        { text: tx(t.pricing.p2f3), ok: true },
        { text: tx(t.pricing.p2f4), ok: true },
        { text: tx(t.pricing.p2f5), ok: true },
        { text: tx(t.pricing.p2f6), ok: true },
        { text: tx(t.pricing.p2f7), ok: true },
        { text: tx(t.pricing.p2f8), ok: true },
      ],
      cta: tx(t.pricing.p2cta),
      popular: true,
      badge: tx(t.pricing.p2badge),
      color: "emerald" as const,
    },
    {
      key: "p3",
      Icon: Crown,
      name: tx(t.pricing.p3name),
      tagline: tx(t.pricing.p3tagline),
      price: tx(t.pricing.p3price),
      currency: tx(t.pricing.p3currency),
      delivery: tx(t.pricing.p3delivery),
      roi: tx(t.pricing.p3roi),
      features: [
        { text: tx(t.pricing.p3f1), ok: true },
        { text: tx(t.pricing.p3f2), ok: true },
        { text: tx(t.pricing.p3f3), ok: true },
        { text: tx(t.pricing.p3f4), ok: true },
        { text: tx(t.pricing.p3f5), ok: true },
        { text: tx(t.pricing.p3f6), ok: true },
        { text: tx(t.pricing.p3f7), ok: true },
        { text: tx(t.pricing.p3f8), ok: true },
      ],
      cta: tx(t.pricing.p3cta),
      popular: false,
      badge: null as string | null,
      color: "amber" as const,
    },
  ] as const;

  const colorMap = {
    blue: {
      iconBg:    "bg-blue-500/10 border border-blue-500/25",
      iconColor: "text-blue-400",
      nameColor: "text-blue-400",
      roiBg:     "bg-blue-500/10 border border-blue-500/20 text-blue-300",
      deliveryColor: "text-blue-400",
      cta:       "bg-blue-500/10 border border-blue-500/25 text-blue-300 hover:bg-blue-500/20 hover:border-blue-400/50",
    },
    emerald: {
      iconBg:    "bg-emerald-500/10 border border-emerald-500/25",
      iconColor: "text-emerald-400",
      nameColor: "text-emerald-400",
      roiBg:     "bg-emerald-500/10 border border-emerald-500/20 text-emerald-300",
      deliveryColor: "text-emerald-400",
      cta:       "bg-emerald-500 hover:bg-emerald-400 text-[#050a14] glow-emerald",
    },
    amber: {
      iconBg:    "bg-amber-500/10 border border-amber-500/25",
      iconColor: "text-amber-400",
      nameColor: "text-amber-400",
      roiBg:     "bg-amber-500/10 border border-amber-500/20 text-amber-300",
      deliveryColor: "text-amber-400",
      cta:       "bg-amber-500/10 border border-amber-500/25 text-amber-300 hover:bg-amber-500/20 hover:border-amber-400/50",
    },
  };

  return (
    <section id="pricing" className="py-24 md:py-32 relative overflow-hidden" aria-labelledby="pricing-heading">
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 50% at 50% 30%, rgba(16,185,129,0.04) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-emerald-400 mb-4"
            style={{ fontFamily: "'Exo 2', sans-serif" }}
          >
            {tx(t.pricing.sectionLabel)}
          </span>
          <h2
            id="pricing-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-5 leading-tight"
            style={{ fontFamily: "'Orbitron', monospace" }}
          >
            {tx(t.pricing.h2a)}{" "}
            <span className="gradient-text">{tx(t.pricing.h2b)}</span>
          </h2>
          <p
            className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Exo 2', sans-serif" }}
          >
            {tx(t.pricing.intro)}
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {plans.map((plan, i) => {
            const c = colorMap[plan.color];
            return (
              <motion.div
                key={plan.key}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className={`relative flex flex-col rounded-2xl overflow-visible ${
                  plan.popular
                    ? "gradient-border-card ring-1 ring-emerald-500/20 shadow-2xl shadow-emerald-500/10 md:-mt-4 md:mb-4"
                    : "glass-card"
                }`}
              >
                {/* Popular badge */}
                {plan.badge && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center z-10">
                    <span
                      className="px-5 py-1 text-[11px] font-black tracking-[0.2em] uppercase bg-emerald-500 text-[#050a14] rounded-full shadow-lg shadow-emerald-500/30"
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                    >
                      ★ {plan.badge}
                    </span>
                  </div>
                )}

                <div className={`p-6 md:p-7 flex flex-col h-full ${plan.badge ? "pt-8" : ""}`}>
                  {/* Icon + name */}
                  <div className="flex items-start gap-3 mb-5">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${c.iconBg}`}>
                      <plan.Icon className={`w-5 h-5 ${c.iconColor}`} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3
                        className={`text-sm font-black tracking-[0.18em] uppercase leading-tight ${c.nameColor}`}
                        style={{ fontFamily: "'Orbitron', monospace" }}
                      >
                        {plan.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5 leading-snug" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                        {plan.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Price block */}
                  <div className="mb-5">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span
                        className="text-5xl font-black text-white leading-none"
                        style={{ fontFamily: "'Orbitron', monospace" }}
                      >
                        {plan.price}
                      </span>
                      <span className="text-xs text-slate-500" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                        {plan.currency}
                      </span>
                    </div>
                    {/* Delivery time */}
                    <div className="flex items-center gap-1.5 mt-2">
                      <Clock className={`w-3 h-3 shrink-0 ${c.deliveryColor}`} strokeWidth={2} />
                      <span className="text-xs text-slate-400" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                        {tx(t.pricing.deliveryLabel)}{" "}
                        <span className={`font-semibold ${c.deliveryColor}`}>{plan.delivery}</span>
                      </span>
                    </div>
                    {/* ROI badge */}
                    <div
                      className={`mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${c.roiBg}`}
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                    >
                      <Zap className="w-3 h-3 shrink-0" strokeWidth={2.5} />
                      {plan.roi}
                    </div>
                  </div>

                  <div className="border-t border-[rgba(255,255,255,0.06)] mb-5" />

                  {/* Features */}
                  <ul className="flex flex-col gap-3 flex-1 mb-7">
                    {plan.features.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-2.5">
                        {f.ok ? <CheckMark /> : <XMark />}
                        <span
                          className={`text-sm leading-snug ${f.ok ? "text-slate-300" : "text-slate-600 line-through decoration-slate-700"}`}
                          style={{ fontFamily: "'Exo 2', sans-serif" }}
                        >
                          {f.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <a
                    href="#contact"
                    className={`group flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-200 ${c.cta}`}
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                  >
                    {plan.cta}
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-slate-500 mt-12"
          style={{ fontFamily: "'Exo 2', sans-serif" }}
        >
          {tx(t.pricing.note)}
        </motion.p>
      </div>

      <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
    </section>
  );
}
