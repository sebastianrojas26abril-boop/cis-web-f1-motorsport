import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Experience } from "@/components/landing/Experience";
import { Brands } from "@/components/landing/Brands";
import { Portfolio } from "@/components/landing/Portfolio";
import { Method, Services } from "@/components/landing/Services";
import { Pricing } from "@/components/landing/Pricing";
import { Contact, Footer } from "@/components/landing/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Experience />
        <Brands />
        <Portfolio />
        <Services />
        <Method />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
