import Hero from "@/components/sections/Hero";
import TechStack from "@/components/sections/TechStack";
import Manifesto from "@/components/sections/Manifesto";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import Process from "@/components/sections/Process";
import About from "@/components/sections/About";
import Proof from "@/components/sections/Proof";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <TechStack />
      <Manifesto />
      <Services />
      <Work />
      <Process />
      <About />
      <Proof />
      <Faq />
      <Contact />
    </main>
  );
}
