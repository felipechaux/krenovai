import { Zap, Globe, Link, ExternalLink } from "lucide-react";
import { useLang, t } from "@/context/LanguageContext";

const socials = [
  { icon: Globe, label: "Website", href: "#" },
  { icon: Link, label: "LinkedIn", href: "#" },
  { icon: ExternalLink, label: "GitHub", href: "#" },
];

export default function Footer() {
  const { lang, tx } = useLang();

  const footerLinks = {
    [tx(t.footer.colServices)]: [
      { label: tx(t.footer.lnkOps), href: "#services" },
      { label: tx(t.footer.lnkFin), href: "#services" },
      { label: tx(t.footer.lnkAI), href: "#services" },
      { label: tx(t.footer.lnkBundle), href: "#bundle" },
    ],
    [tx(t.footer.colCompany)]: [
      { label: tx(t.footer.lnkAbout), href: "#about" },
      { label: tx(t.footer.lnkPortfolio), href: "#portfolio" },
      { label: tx(t.footer.lnkContact), href: "#contact" },
    ],
    [tx(t.footer.colRegions)]: [
      { label: "Colombia", href: "#contact" },
      { label: "México", href: "#contact" },
      { label: "Ecuador", href: "#contact" },
      { label: lang === "es" ? "Latinoamérica" : "Latin America", href: "#contact" },
    ],
  };

  return (
    <footer className="relative border-t border-[rgba(16,185,129,0.1)]" role="contentinfo">
      {/* Gradient top edge */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-emerald-500/10 border border-emerald-500/30">
                <Zap className="w-4 h-4 text-emerald-400" strokeWidth={2.5} />
              </div>
              <span
                className="font-bold text-lg tracking-wide"
                style={{ fontFamily: "'Orbitron', monospace" }}
              >
                <span className="gradient-text">KRENOVAI</span>
                <span className="text-slate-500 font-normal text-sm ml-1">Solutions</span>
              </span>
            </div>
            <p
              className="text-sm text-slate-500 leading-relaxed mb-5 max-w-xs"
              style={{ fontFamily: "'Exo 2', sans-serif" }}
            >
              {tx(t.footer.tagline)}
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={`Follow Krenovai on ${label}`}
                  className="w-9 h-9 rounded-lg glass-card border border-[rgba(16,185,129,0.12)] flex items-center justify-center text-slate-500 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-200 cursor-pointer"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3
                className="text-xs font-bold text-white uppercase tracking-widest mb-4"
                style={{ fontFamily: "'Exo 2', sans-serif" }}
              >
                {category}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-sm text-slate-500 hover:text-emerald-400 transition-colors duration-200 cursor-pointer"
                      style={{ fontFamily: "'Exo 2', sans-serif" }}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="border-t border-[rgba(255,255,255,0.05)] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-xs text-slate-600"
            style={{ fontFamily: "'Exo 2', sans-serif" }}
          >
            © {new Date().getFullYear()} Krenovai Solutions. {tx(t.footer.copyright)}
          </p>
          <p
            className="text-xs text-slate-700"
            style={{ fontFamily: "'Exo 2', sans-serif" }}
          >
            {tx(t.footer.builtWith)}
          </p>
        </div>
      </div>
    </footer>
  );
}
