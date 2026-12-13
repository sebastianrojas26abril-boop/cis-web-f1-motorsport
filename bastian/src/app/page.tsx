import { MobileBar, Nav } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Showreel } from "@/components/landing/Showreel";
import { Experience, Value } from "@/components/landing/About";
import { Work } from "@/components/landing/Work";
import { Brands, Cases } from "@/components/landing/Cases";
import { Method, Services } from "@/components/landing/Offer";
import { Courtesy, Faq, Plans } from "@/components/landing/Plans";
import { Contact, Footer } from "@/components/landing/Contact";
import { RevealObserver } from "@/components/landing/RevealObserver";
import { contact, profile } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.alias,
  jobTitle: profile.role,
  address: { "@type": "PostalAddress", addressLocality: "Lima", addressCountry: "PE" },
  email: `mailto:${contact.email}`,
  sameAs: [contact.instagramUrl, contact.portfolioUrl],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main>
        <Hero />
        <Showreel />
        <Value />
        <Experience />
        <Work />
        <Cases />
        <Brands />
        <Services />
        <Method />
        <Plans />
        <Faq />
        <Courtesy />
        <Contact />
      </main>
      <Footer />
      <MobileBar />
      <RevealObserver />
    </>
  );
}
