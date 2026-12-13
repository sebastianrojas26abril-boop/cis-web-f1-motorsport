import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import { profile, siteUrl } from "@/data/site";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });

// Dominio para Open Graph: el de site.ts, o el de producción que da Vercel.
const base =
  siteUrl ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

const title = `${profile.alias} — ${profile.role} en Lima`;
const description = `${profile.slogan.join(" ")} ${profile.valueProp} ${profile.name}, ${profile.city}.`;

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
  themeColor: "#101010",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${manrope.variable} ${grotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
