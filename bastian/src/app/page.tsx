import { Footer, Nav, Player } from "@/components/landing/Chrome";
import { Hero } from "@/components/landing/Hero";
import { Universe } from "@/components/landing/Universe";
import { Plans, Services } from "@/components/landing/Offer";
import { Contact } from "@/components/landing/Contact";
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
  sameAs: [contact.instagramUrl],
};

/* Landing V4: cinco secciones y nada más. */
export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main>
        <Hero />
        <Universe />
        <Services />
        <Plans />
        <Contact />
      </main>
      <Footer />
      <Player />
      <Enhance />
    </>
  );
}
