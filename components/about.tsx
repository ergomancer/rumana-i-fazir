import Journey from "./about/journey";
import { Button } from "./ui/button";
import Link from "next/link";

export default function About({ active }: { active: string }) {
  return (
    <section
      id="about"
      className="h-screen flex flex-row gap-10 px-60 pt-30 justify-between"
    >
      <div className="max-w-120 flex flex-col gap-8">
        <h4 className="text-gray-600 text-xs">ABOUT / 01</h4>
        <h3 className="text-7xl">Visual Storyteller</h3>
        <p className="text-lg text-gray-600">
          I'm Rumana Ismat Fazir, a graphic designer passionate about building
          visual experiences that leave lasting impressions. My work combines
          strategy, aesthetics, and storytelling to craft meaningful brand
          identities that resonate with people. I enjoy exploring typography,
          identity systems, editorial layouts, digital experiences, and visual
          communication. <br />
          <br />
          Great design is not about decoration. It's about communication. Every
          curve, color, and composition serves a purpose. I believe in stripping
          away the unnecessary to reveal what truly matters, creating identities
          that are both timeless and distinct.
        </p>
        <Link href="./rumana.png" download="rumana.png">
          <Button
            id="dl-resume"
            className="p-5 text-blue-600 text-xs"
            variant="ghost"
          >
            DOWNLOAD RESUME
          </Button>
        </Link>
      </div>
      <Journey active={active} />
    </section>
  );
}
