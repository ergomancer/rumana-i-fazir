import { Button } from "./ui/button";
import Portfolio from "./works/portfolio";

export default function Works() {
  return (
    <section id="works" className="min-h-[90vh] px-60 pt-10">
      <div className="max-w-120 flex flex-col gap-8">
        <h4 className="text-gray-600 text-xs">WORKS / 03</h4>
        <h3 className="text-7xl">Selected Works</h3>
      </div>
      <Portfolio />
      <Button id="view-all-projects">VIEW ALL PROJECTS</Button>
    </section>
  );
}
