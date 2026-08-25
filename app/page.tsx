import Hero from "@/components/hero";
import About from "@/components/about";
import Works from "@/components/works";
import Contact from "@/components/contact";
import Expertise from "@/components/expertise";
import Services from "@/components/services";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Expertise />
      <Works />
      <Services />
      <Contact />
    </main>
  );
}
