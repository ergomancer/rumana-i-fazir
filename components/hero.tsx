import Link from "next/link";
import { Button } from "./ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { Download01Icon } from "@hugeicons/core-free-icons";

export default function Hero() {
  return (
    <section id="hero" className="h-[90vh] pl-60 pt-60">
      <div className="max-w-120 flex flex-col gap-8">
        <h2 className="text-blue-600 text-xs">GRAPHIC DESIGNER</h2>
        <h1 className="text-7xl">Rumana Ismat Fazir</h1>
        <p className="text-lg text-gray-600">
          I design meaningful visual identities that transform ideas into
          memorable brands. Through thoughtful strategy, timeless aesthetics,
          and purposeful design, I create work that is not only visually
          compelling but built to communicate, connect, and endure.
        </p>
        <div className="flex gap-5">
          <Link href={`#works`} replace>
            <Button
              id="goto-works"
              className="rounded-l-full rounded-r-full p-5 bg-blue-600 text-white"
            >
              VIEW WORKS
            </Button>
          </Link>
          <Link href="#contact" replace>
            <Button
              id="goto-contact"
              className="rounded-l-full rounded-r-full p-5 border-gray-600 border"
              variant="ghost"
            >
              LET'S WORK TOGETHER
            </Button>
          </Link>
          <Link href="./rumana.png" download="rumana.png">
            <Button id="resume" className="p-5 text-gray-600" variant="ghost">
              RESUME
              <HugeiconsIcon icon={Download01Icon} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
