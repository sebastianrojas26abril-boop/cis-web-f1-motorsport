import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { profile, siteUrl } from "@/data/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", weight: ["400", "500"] });

// Dominio para Open Graph: el de site.ts, o el de producción que da Vercel.
const base =
  siteUrl ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

const title = `Hola, soy ${profile.alias}. — ${profile.role} · ${profile.city}`;
const description = `${profile.slogan.join(" ")} ${profile.intro} ${profile.name}, ${profile.city}.`;

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title,
  description,
  authors: [{ name: profile.name }],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: profile.alias,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${profile.name} — ${profile.slogan.join(" ")}` }],
    locale: "es_PE",
    type: "website",
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#08090B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${grotesk.variable} ${jetbrains.variable}`}>
      <body>
        {children}
        <div aria-hidden className="grain" />
      </body>
    </html>
  );
}
