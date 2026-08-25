import { Button } from "./ui/button";
import Portfolio from "./works/portfolio";
import Link from "next/link";

export default function Works() {
  return (
    <section id="works" className="min-h-screen px-60 pt-30">
      <div className="max-w-120 flex flex-col gap-8">
        <h4 className="text-gray-600 text-xs">WORKS / 03</h4>
        <h3 className="text-7xl">Selected Works</h3>
      </div>
      <Portfolio />
      <Link href="https://akashkhetan.vercel.app">
        <Button
          id="view-all-projects"
          variant={"secondary"}
          className="rounded-l-full rounded-r-full p-5"
        >
          VIEW ALL PROJECTS
        </Button>
      </Link>
    </section>
  );
}
