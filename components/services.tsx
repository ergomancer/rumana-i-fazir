import Jobs from "./services/jobs";

export default function Services() {
  return (
    <section
      id="services"
      className="h-[90vh] flex flex-row gap-10 px-60 pt-10 justify-between"
    >
      <div className="max-w-120 flex flex-col gap-8">
        <h4 className="text-gray-600 text-xs">SERVICES / 04</h4>
        <h3 className="text-7xl">What I Offer</h3>
        <p className="text-gray-600 text-lg">
          Here's a list of ways I can I help you achieve your vision. If you
          have something else in mind, do reach out to me.
        </p>
      </div>
      <Jobs />
    </section>
  );
}
