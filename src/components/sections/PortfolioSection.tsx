"use client";

import { motion, type Variants } from "framer-motion";
import { Smartphone, Gamepad2, Bot, ExternalLink } from "lucide-react";
import { useLang, t } from "@/context/LanguageContext";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function PortfolioSection() {
  const { tx } = useLang();

  const categories = [
    { icon: Smartphone, label: tx(t.portfolio.cat1), id: "mobile" },
    { icon: Gamepad2,   label: tx(t.portfolio.cat2), id: "games" },
    { icon: Bot,        label: tx(t.portfolio.cat3), id: "ai" },
  ];

  const projects = [
    {
      category: "mobile",
      title: tx(t.portfolio.p1title), subtitle: tx(t.portfolio.p1sub),
      description: tx(t.portfolio.p1desc),
      tags: ["React Native", "Node.js", "PostgreSQL"],
      metric: tx(t.portfolio.p1metric),
      gradient: "from-emerald-500/20 to-teal-500/10",
      border: "border-emerald-500/20",
    },
    {
      category: "mobile",
      title: tx(t.portfolio.p2title), subtitle: tx(t.portfolio.p2sub),
      description: tx(t.portfolio.p2desc),
      tags: ["Flutter", "Firebase", "ML Kit"],
      metric: tx(t.portfolio.p2metric),
      gradient: "from-cyan-500/20 to-emerald-500/10",
      border: "border-cyan-500/20",
    },
    {
      category: "games",
      title: tx(t.portfolio.p3title), subtitle: tx(t.portfolio.p3sub),
      description: tx(t.portfolio.p3desc),
      tags: ["Unity", "C#", "WebGL"],
      metric: tx(t.portfolio.p3metric),
      gradient: "from-green-500/20 to-emerald-500/10",
      border: "border-green-500/20",
    },
    {
      category: "games",
      title: tx(t.portfolio.p4title), subtitle: tx(t.portfolio.p4sub),
      description: tx(t.portfolio.p4desc),
      tags: ["React", "Socket.io", "Phaser 3"],
      metric: tx(t.portfolio.p4metric),
      gradient: "from-yellow-500/20 to-emerald-500/10",
      border: "border-yellow-500/20",
    },
    {
      category: "ai",
      title: tx(t.portfolio.p5title), subtitle: tx(t.portfolio.p5sub),
      description: tx(t.portfolio.p5desc),
      tags: ["n8n", "OpenAI", "WhatsApp API"],
      metric: tx(t.portfolio.p5metric),
      gradient: "from-purple-500/20 to-emerald-500/10",
      border: "border-purple-500/20",
    },
    {
      category: "ai",
      title: tx(t.portfolio.p6title), subtitle: tx(t.portfolio.p6sub),
      description: tx(t.portfolio.p6desc),
      tags: ["n8n", "Claude AI", "QuickBooks API"],
      metric: tx(t.portfolio.p6metric),
      gradient: "from-blue-500/20 to-emerald-500/10",
      border: "border-blue-500/20",
    },
  ];

  return (
    <section id="portfolio" className="py-24 md:py-32 grid-bg relative" aria-labelledby="portfolio-heading">
      <div aria-hidden="true" className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-emerald-400 mb-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>
            {tx(t.portfolio.sectionLabel)}
          </span>
          <h2 id="portfolio-heading" className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-5" style={{ fontFamily: "'Orbitron', monospace" }}>
            {tx(t.portfolio.h2a)}{" "}
            <span className="gradient-text">{tx(t.portfolio.h2b)}</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate-400 text-base md:text-lg" style={{ fontFamily: "'Exo 2', sans-serif" }}>
            {tx(t.portfolio.intro)}
          </p>
        </motion.div>

        {/* Category legend */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
          role="list"
          aria-label="Project categories"
        >
          {categories.map(({ icon: Icon, label }) => (
            <div key={label} role="listitem" className="flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-[rgba(16,185,129,0.15)]">
              <Icon className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
              <span className="text-sm text-slate-300 font-medium" style={{ fontFamily: "'Exo 2', sans-serif" }}>{label}</span>
            </div>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => {
            const catIcon = categories.find((c) => c.id === project.category);
            const CatIcon = catIcon?.icon;
            return (
              <motion.article
                key={project.title}
                variants={cardVariants}
                className={`glass-card glass-card-hover rounded-2xl overflow-hidden flex flex-col border ${project.border}`}
              >
                <div className={`h-2 w-full bg-gradient-to-r ${project.gradient}`} aria-hidden="true" />
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold uppercase tracking-wider" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                      {CatIcon && <CatIcon className="w-3.5 h-3.5" strokeWidth={2} />}
                      {catIcon?.label}
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "'Orbitron', monospace" }}>{project.title}</h3>
                  <p className="text-xs text-slate-500 mb-3" style={{ fontFamily: "'Exo 2', sans-serif" }}>{project.subtitle}</p>
                  <p className="text-sm text-slate-400 leading-relaxed mb-5 flex-1" style={{ fontFamily: "'Exo 2', sans-serif" }}>{project.description}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded-md text-xs font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-500/15" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[rgba(255,255,255,0.05)]">
                    <span className="text-xs font-bold text-emerald-400" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                      ✦ {tx(t.portfolio.result)}: {project.metric}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mt-14"
        >
          <p className="text-slate-500 text-sm mb-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>
            {tx(t.portfolio.bottomPrompt)}
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10 font-semibold text-sm transition-all duration-200 cursor-pointer"
            style={{ fontFamily: "'Exo 2', sans-serif" }}
          >
            {tx(t.portfolio.bottomCta)}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
