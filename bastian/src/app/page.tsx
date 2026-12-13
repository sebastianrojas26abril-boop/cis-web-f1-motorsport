import { Hero, Nav } from "@/components/landing/Top";
import { Reel } from "@/components/landing/Reel";
import { Work } from "@/components/landing/Work";
import { Brands, Cases, Experience } from "@/components/landing/Proof";
import { Divisions, Method, Plans } from "@/components/landing/Offer";
import { Contact, Courtesy, Footer, Player } from "@/components/landing/Close";
import { Enhance } from "@/components/landing/Enhance";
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
        <Reel />
        <Work />
        <Experience />
        <Cases />
        <Brands />
        <Divisions />
        <Method />
        <Plans />
        <Courtesy />
        <Contact />
      </main>
      <Footer />
      <Player />
      <Enhance />
    </>
  );
}
