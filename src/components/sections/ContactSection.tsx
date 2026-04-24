"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Mail, MessageSquare, Calendar, Loader2 } from "lucide-react";
import { useLang, t } from "@/context/LanguageContext";

type FormState = "idle" | "loading" | "success" | "error";

export default function ContactSection() {
  const { tx } = useLang();
  const [formState, setFormState] = useState<FormState>("idle");
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    service: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  const contactOptions = [
    { icon: Calendar, title: tx(t.contact.opt1title), desc: tx(t.contact.opt1desc) },
    { icon: MessageSquare, title: tx(t.contact.opt2title), desc: tx(t.contact.opt2desc) },
    { icon: Mail, title: tx(t.contact.opt3title), desc: tx(t.contact.opt3desc) },
  ];

  const validate = () => {
    const next: Partial<typeof form> = {};
    if (!form.name.trim()) next.name = tx(t.contact.errName);
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = tx(t.contact.errEmail);
    if (!form.message.trim()) next.message = tx(t.contact.errMsg);
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      const firstErrField = document.querySelector('[aria-invalid="true"]') as HTMLElement;
      firstErrField?.focus();
      return;
    }
    setFormState("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Request failed");
      setFormState("success");
    } catch {
      setFormState("error");
    }
  };

  const inputClass = (field: keyof typeof errors) =>
    `w-full px-4 py-3 rounded-xl text-sm text-slate-200 placeholder-slate-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/60 focus:border-emerald-500/60 ${
      errors[field]
        ? "border border-red-500/50 bg-red-500/5"
        : "border border-[rgba(16,185,129,0.12)] bg-[rgba(255,255,255,0.04)] hover:border-[rgba(16,185,129,0.25)]"
    }`;

  return (
    <section id="contact" className="py-24 md:py-32 relative" aria-labelledby="contact-heading">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 100%, rgba(16,185,129,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span
            className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-emerald-400 mb-4"
            style={{ fontFamily: "'Exo 2', sans-serif" }}
          >
            {tx(t.contact.sectionLabel)}
          </span>
          <h2
            id="contact-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-5"
            style={{ fontFamily: "'Orbitron', monospace" }}
          >
            {tx(t.contact.h2a)}{" "}
            <span className="gradient-text">{tx(t.contact.h2b)}</span>
          </h2>
          <p
            className="max-w-xl mx-auto text-slate-400 text-base md:text-lg"
            style={{ fontFamily: "'Exo 2', sans-serif" }}
          >
            {tx(t.contact.intro)}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left — Options */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4"
          >
            {contactOptions.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="glass-card glass-card-hover rounded-xl p-5 flex gap-4 items-start"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-emerald-400" strokeWidth={1.5} />
                </div>
                <div>
                  <h3
                    className="text-sm font-bold text-white mb-1"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                  >
                    {title}
                  </h3>
                  <p
                    className="text-xs text-slate-500 leading-relaxed"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                  >
                    {desc}
                  </p>
                </div>
              </div>
            ))}

            {/* n8n badge */}
            <div className="glass-card rounded-xl p-5 border border-emerald-500/20 mt-2">
              <div
                className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider mb-2"
                style={{ fontFamily: "'Exo 2', sans-serif" }}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {tx(t.contact.aiLabel)}
              </div>
              <p
                className="text-xs text-slate-500 leading-relaxed"
                style={{ fontFamily: "'Exo 2', sans-serif" }}
              >
                {tx(t.contact.aiDesc)}
              </p>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2"
          >
            <div className="gradient-border-card rounded-2xl p-8">
              {formState === "success" ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <CheckCircle2 className="w-16 h-16 text-emerald-400" strokeWidth={1.5} />
                  <h3
                    className="text-2xl font-black text-white"
                    style={{ fontFamily: "'Orbitron', monospace" }}
                  >
                    {tx(t.contact.successTitle)}
                  </h3>
                  <p
                    className="text-slate-400 max-w-sm"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                  >
                    {tx(t.contact.successDesc)}
                  </p>
                  <button
                    onClick={() => {
                      setFormState("idle");
                      setForm({ name: "", company: "", email: "", service: "", message: "" });
                    }}
                    className="mt-2 px-6 py-2.5 rounded-lg border border-emerald-500/30 text-emerald-400 text-sm font-semibold hover:bg-emerald-500/10 transition-colors cursor-pointer"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                  >
                    {tx(t.contact.successBtn)}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider"
                        style={{ fontFamily: "'Exo 2', sans-serif" }}
                      >
                        {tx(t.contact.labelName)} <span aria-hidden="true" className="text-emerald-400">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder={tx(t.contact.placeName)}
                        value={form.name}
                        onChange={handleChange}
                        className={inputClass("name")}
                        style={{ fontFamily: "'Exo 2', sans-serif" }}
                        aria-required="true"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                      {errors.name && (
                        <p id="name-error" role="alert" className="mt-1 text-xs text-red-400" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Company */}
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider"
                        style={{ fontFamily: "'Exo 2', sans-serif" }}
                      >
                        {tx(t.contact.labelCompany)}
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        placeholder={tx(t.contact.placeCompany)}
                        value={form.company}
                        onChange={handleChange}
                        className={inputClass("company")}
                        style={{ fontFamily: "'Exo 2', sans-serif" }}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider"
                        style={{ fontFamily: "'Exo 2', sans-serif" }}
                      >
                        {tx(t.contact.labelEmail)} <span aria-hidden="true" className="text-emerald-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder={tx(t.contact.placeEmail)}
                        value={form.email}
                        onChange={handleChange}
                        className={inputClass("email")}
                        style={{ fontFamily: "'Exo 2', sans-serif" }}
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                      {errors.email && (
                        <p id="email-error" role="alert" className="mt-1 text-xs text-red-400" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Service */}
                    <div>
                      <label
                        htmlFor="service"
                        className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider"
                        style={{ fontFamily: "'Exo 2', sans-serif" }}
                      >
                        {tx(t.contact.labelService)}
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className={`${inputClass("service")} cursor-pointer`}
                        style={{ fontFamily: "'Exo 2', sans-serif" }}
                      >
                        <option value="" className="bg-[#0d1b2a]">{tx(t.contact.placeService)}</option>
                        <option value="operations" className="bg-[#0d1b2a]">{tx(t.contact.optOps)}</option>
                        <option value="finance" className="bg-[#0d1b2a]">{tx(t.contact.optFin)}</option>
                        <option value="tech" className="bg-[#0d1b2a]">{tx(t.contact.optTech)}</option>
                        <option value="games" className="bg-[#0d1b2a]">{tx(t.contact.optGames)}</option>
                        <option value="ai" className="bg-[#0d1b2a]">{tx(t.contact.optAI)}</option>
                        <option value="bundle" className="bg-[#0d1b2a]">{tx(t.contact.optBundle)}</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider"
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                    >
                      {tx(t.contact.labelMessage)} <span aria-hidden="true" className="text-emerald-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder={tx(t.contact.placeMsg)}
                      value={form.message}
                      onChange={handleChange}
                      className={`${inputClass("message")} resize-none`}
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {errors.message && (
                      <p id="message-error" role="alert" className="mt-1 text-xs text-red-400" style={{ fontFamily: "'Exo 2', sans-serif" }}>
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {formState === "error" && (
                    <div
                      role="alert"
                      className="mb-5 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                    >
                      {tx(t.contact.errorGeneral)}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={formState === "loading"}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 disabled:cursor-not-allowed text-[#050a14] font-bold text-sm transition-all duration-200 glow-emerald cursor-pointer"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                  >
                    {formState === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        {tx(t.contact.submitting)}
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        {tx(t.contact.submit)}
                      </>
                    )}
                  </button>

                  <p
                    className="text-center text-xs text-slate-600 mt-4"
                    style={{ fontFamily: "'Exo 2', sans-serif" }}
                  >
                    {tx(t.contact.disclaimer)}
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
