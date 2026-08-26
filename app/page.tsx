"use client";

import { useActiveSection } from "@/lib/hooks";
import Logo from "@/components/header/logo";
import Nav from "@/components/header/nav";
import { ModeToggle } from "@/components/header/mode-toggle";
import { sections } from "@/lib/data";
import Hero from "@/components/hero";

export default function Home() {
  const { active, ref } = useActiveSection();
  return (
    <div>
      <header className="flex flex-row items-center gap-5 justify-between px-10 sticky top-0 backdrop-blur-lg z-2 h-[10vh]">
        <Logo />
        <Nav active={active} />
        <ModeToggle />
      </header>
      <main ref={ref}>
        <Hero />
        {sections.map((section, idx) => {
          const Section = section.Component;
          return <Section key={idx} active={active} />;
        })}
      </main>
    </div>
  );
}
