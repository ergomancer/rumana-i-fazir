import { Button } from "./ui/button";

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
          <Button
            id="goto-works"
            className="rounded-l-full rounded-r-full p-5 bg-blue-600 text-white"
          >
            VIEW PROJECTS
          </Button>
          <Button
            id="goto-contact"
            className="rounded-l-full rounded-r-full p-5 border-gray-600 border"
            variant="ghost"
          >
            LET'S WORK TOGETHER
          </Button>
          <Button id="resume" className="p-5 text-gray-600" variant="ghost">
            RESUME
          </Button>
        </div>
      </div>
    </section>
  );
}
