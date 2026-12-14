import Hero from "@/components/sections/Hero";
import EuphoriaSpotlight from "@/components/sections/EuphoriaSpotlight";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <EuphoriaSpotlight />
        <Projects />
        <About />
        <Services />
        <Contact />
      </main>
    </>
  );
}
