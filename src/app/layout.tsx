import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Krenovai Solutions | Transforming SMEs with Process, Profit & Code",
  description:
    "Krenovai Solutions is a high-impact consulting and tech agency for SMEs in Latin America. We offer Operations, Financial Strategy, AI Automation, and Software Development.",
  keywords: [
    "Krenovai Solutions",
    "Desarrollo de Software Colombia",
    "Desarrollo de Software México",
    "Desarrollo de Software Ecuador",
    "Agencia Tech PYMES",
    "Automatización con IA",
    "Consultoría Empresarial Latinoamérica",
    "Aplicaciones Móviles Colombia",
    "Videojuegos Educativos",
    "n8n automation",
    "AI Automation Latin America",
    "SME consulting",
  ],
  authors: [{ name: "Krenovai Solutions" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Krenovai Solutions",
    title: "Krenovai Solutions | Your Partner in Integral Transformation",
    description:
      "Triple-Engine agency for SMEs: Operations, Finance & Marketing, and Cutting-Edge Tech with AI.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krenovai Solutions",
    description: "Transforming SMEs with Process, Profit, and Code.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
