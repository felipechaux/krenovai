"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { Shield, TrendingUp, Cpu } from "lucide-react";
import { useLang, t } from "@/context/LanguageContext";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

const engineConfig = {
  Operations: { icon: Shield,     color: "from-emerald-500/20 to-teal-500/10",  border: "border-emerald-500/25",  badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
  Finance:    { icon: TrendingUp, color: "from-cyan-500/20 to-emerald-500/10",  border: "border-cyan-500/25",     badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" },
  Tech:       { icon: Cpu,        color: "from-violet-500/20 to-emerald-500/10", border: "border-violet-500/25",   badge: "bg-violet-500/10 text-violet-400 border-violet-500/20" },
} as const;

type EngineKey = keyof typeof engineConfig;

export default function AboutSection() {
  const { tx } = useLang();

  const timeline = [
    {
      year:  tx(t.about.tl1year),
      title: tx(t.about.tl1title),
      desc:  tx(t.about.tl1desc),
      dot:   "bg-emerald-500/30 border-emerald-500/50",
    },
    {
      year:  tx(t.about.tl2year),
      title: tx(t.about.tl2title),
      desc:  tx(t.about.tl2desc),
      dot:   "bg-emerald-500/50 border-emerald-400/60",
    },
    {
      year:  tx(t.about.tl3year),
      title: tx(t.about.tl3title),
      desc:  tx(t.about.tl3desc),
      dot:   "bg-emerald-500 border-emerald-300 glow-emerald",
    },
  ];

  const team: {
    initials: string;
    photo: string;
    name: string;
    country: string;
    role: string;
    engineKey: EngineKey;
    engineLabel: string;
    title: string;
    bio: string;
    skills: string[];
    gradient: string;
  }[] = [
    {
      initials:    "AG",
      photo:       "/team/alma.jpg",
      name:        tx(t.about.m1name),
      country:     tx(t.about.m1country),
      role:        tx(t.about.m1role),
      engineKey:   "Operations",
      engineLabel: tx(t.about.m1engine),
      title:       tx(t.about.m1title),
      bio:         tx(t.about.m1bio),
      skills:      [tx(t.about.m1s1), tx(t.about.m1s2), tx(t.about.m1s3), tx(t.about.m1s4)],
      gradient:    "from-emerald-400 to-teal-500",
    },
    {
      initials:    "AGr",
      photo:       "/team/anita.jpg",
      name:        tx(t.about.m2name),
      country:     tx(t.about.m2country),
      role:        tx(t.about.m2role),
      engineKey:   "Finance",
      engineLabel: tx(t.about.m2engine),
      title:       tx(t.about.m2title),
      bio:         tx(t.about.m2bio),
      skills:      [tx(t.about.m2s1), tx(t.about.m2s2), tx(t.about.m2s3), tx(t.about.m2s4)],
      gradient:    "from-cyan-400 to-emerald-500",
    },
    {
      initials:    "FC",
      photo:       "/team/felipe.jpg",
      name:        tx(t.about.m3name),
      country:     tx(t.about.m3country),
      role:        tx(t.about.m3role),
      engineKey:   "Tech",
      engineLabel: tx(t.about.m3engine),
      title:       tx(t.about.m3title),
      bio:         tx(t.about.m3bio),
      skills:      [tx(t.about.m3s1), tx(t.about.m3s2), tx(t.about.m3s3), tx(t.about.m3s4)],
      gradient:    "from-violet-400 to-emerald-500",
    },
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative" aria-labelledby="about-heading">
      {/* Top rule */}
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">

        {/* ── Section header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-emerald-400 mb-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>
            {tx(t.about.sectionLabel)}
          </span>
          <h2
            id="about-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "'Orbitron', monospace" }}
          >
            {tx(t.about.h2a)}{" "}
            <span className="gradient-text">{tx(t.about.h2b)}</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-400 text-base md:text-lg leading-relaxed" style={{ fontFamily: "'Exo 2', sans-serif" }}>
            {tx(t.about.intro)}
          </p>
        </motion.div>

        {/* ── Timeline ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-20"
        >
          <p className="text-center text-xs font-semibold tracking-[0.25em] uppercase text-emerald-400 mb-10" style={{ fontFamily: "'Exo 2', sans-serif" }}>
            {tx(t.about.timelineLabel)}
          </p>

          {/* Desktop: horizontal timeline */}
          <div className="hidden md:flex items-start gap-0 relative">
            {/* Connector line */}
            <div aria-hidden="true" className="absolute top-[22px] left-[calc(16.66%-8px)] right-[calc(16.66%-8px)] h-px bg-gradient-to-r from-emerald-500/20 via-emerald-500/60 to-emerald-500" />

            {timeline.map((item, i) => (
              <div key={item.year} className="flex-1 flex flex-col items-center text-center px-4">
                {/* Dot */}
                <div className={`w-11 h-11 rounded-full border-2 flex items-center justify-center mb-5 relative z-10 ${item.dot}`}>
                  <span className="text-xs font-black text-white" style={{ fontFamily: "'Orbitron', monospace" }}>
                    {i + 1}
                  </span>
                </div>
                {/* Year badge */}
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 mb-3" style={{ fontFamily: "'Orbitron', monospace" }}>
                  {item.year}
                </span>
                <h3 className="text-sm font-bold text-white mb-2 leading-snug" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-[220px]" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile: vertical timeline */}
          <div className="flex md:hidden flex-col gap-0 relative pl-8">
            <div aria-hidden="true" className="absolute left-[18px] top-4 bottom-4 w-px bg-gradient-to-b from-emerald-500/20 via-emerald-500/60 to-emerald-500" />
            {timeline.map((item, i) => (
              <div key={item.year} className="relative flex gap-4 pb-8 last:pb-0">
                {/* Dot */}
                <div className={`absolute -left-8 w-9 h-9 rounded-full border-2 flex items-center justify-center shrink-0 ${item.dot}`}>
                  <span className="text-[10px] font-black text-white" style={{ fontFamily: "'Orbitron', monospace" }}>{i + 1}</span>
                </div>
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 mb-2" style={{ fontFamily: "'Orbitron', monospace" }}>
                    {item.year}
                  </span>
                  <h3 className="text-sm font-bold text-white mb-1" style={{ fontFamily: "'Exo 2', sans-serif" }}>{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed" style={{ fontFamily: "'Exo 2', sans-serif" }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── Team ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-emerald-400 mb-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>
            {tx(t.about.teamLabel)}
          </span>
          <h3 className="text-2xl md:text-3xl font-black text-white mb-3" style={{ fontFamily: "'Orbitron', monospace" }}>
            {tx(t.about.teamTitle)}
          </h3>
          <p className="max-w-xl mx-auto text-slate-400 text-sm md:text-base" style={{ fontFamily: "'Exo 2', sans-serif" }}>
            {tx(t.about.teamIntro)}
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          transition={{ staggerChildren: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {team.map((member) => {
            const cfg = engineConfig[member.engineKey];
            const EngineIcon = cfg.icon;

            return (
              <motion.article
                key={member.name}
                variants={cardVariants}
                className={`gradient-border-card glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col border ${cfg.border} group`}
              >
                {/* Card top gradient bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${member.gradient}`} aria-hidden="true" />

                <div className="p-7 flex flex-col flex-1">
                  {/* Avatar + country */}
                  <div className="flex items-start justify-between mb-5">
                    {/* Avatar */}
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.gradient} p-[2px] shadow-lg group-hover:scale-105 transition-transform duration-300`}
                    >
                      <div className="w-full h-full rounded-[14px] overflow-hidden bg-[#0d1b2a]">
                        <Image
                          src={member.photo}
                          alt={member.name}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>

                    {/* Country + Engine badge */}
                    <div className="flex flex-col items-end gap-1.5">
                      <span className="text-xs text-slate-500" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                        {member.country}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border ${cfg.badge}`}
                        style={{ fontFamily: "'Exo 2', sans-serif" }}
                      >
                        <EngineIcon className="w-3 h-3" strokeWidth={2} />
                        {tx(t.about.engineBadge)}: {member.engineLabel}
                      </span>
                    </div>
                  </div>

                  {/* Name + role */}
                  <h4
                    className="text-xl font-black text-white mb-0.5 leading-tight"
                    style={{ fontFamily: "'Orbitron', monospace" }}
                  >
                    {member.name}
                  </h4>
                  <p
                    className="text-xs font-semibold text-emerald-400 mb-1 uppercase tracking-wider"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                  >
                    {member.role}
                  </p>
                  <p
                    className="text-xs text-slate-500 mb-4 italic"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                  >
                    {member.title}
                  </p>

                  {/* Bio */}
                  <p
                    className="text-sm text-slate-400 leading-relaxed mb-5 flex-1"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                  >
                    {member.bio}
                  </p>

                  {/* Skill tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[rgba(255,255,255,0.05)]">
                    {member.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded-md text-[11px] font-medium text-slate-400 bg-white/[0.04] border border-white/[0.06]"
                        style={{ fontFamily: "'Exo 2', sans-serif" }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 max-w-3xl mx-auto text-center"
        >
          <div className="glass-card rounded-2xl p-8 border border-emerald-500/15 relative overflow-hidden">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at center, rgba(16,185,129,0.04) 0%, transparent 70%)" }} />
            <blockquote
              className="text-slate-300 text-lg md:text-xl leading-relaxed italic border-l-2 border-emerald-500 pl-5 text-left relative z-10"
              style={{ fontFamily: "'Exo 2', sans-serif" }}
            >
              &ldquo;{tx(t.about.quote)}&rdquo;
            </blockquote>
            <div className="flex items-center gap-3 mt-6 relative z-10">
              <div className="flex -space-x-2">
                {[
                  { photo: "/team/alma.jpg",   gradient: "from-emerald-400 to-teal-500",  name: "Alma" },
                  { photo: "/team/anita.jpg",  gradient: "from-cyan-400 to-emerald-500",  name: "Anita" },
                  { photo: "/team/felipe.jpg", gradient: "from-violet-400 to-emerald-500", name: "Felipe" },
                ].map(({ photo, gradient, name }) => (
                  <div
                    key={name}
                    className={`w-9 h-9 rounded-full bg-gradient-to-br ${gradient} p-[1.5px] border-2 border-[#050a14]`}
                  >
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <Image
                        src={photo}
                        alt={name}
                        width={36}
                        height={36}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-white text-sm font-bold" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                  Alma, Anita & Felipe
                </p>
                <p className="text-emerald-400 text-xs" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                  {tx(t.about.teamLabel)}, Krenovai Solutions
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
