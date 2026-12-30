import { ProjectDemo } from "./home/demos";

export function PortfolioPreviewSection() {
  return (
    <section
      id="product-demos"
      className="band indigo"
      aria-labelledby="product-heading"
    >
      <div className="frame">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10">
          <div>
            <p className="lens">Interactive demos</p>
            <h2 className="heading" id="product-heading">
              Try it for yourself.
            </h2>
          </div>
          <p className="lead max-w-[35ch]">
            Explore two product concepts with sample data. Neither demo submits a real
            request.
          </p>
        </div>
        <div className="grid gap-x-7 gap-y-12 md:grid-cols-2">
          <div>
            <ProjectDemo kind="resume" />
            <p className="text-muted mt-3 max-w-[52ch] leading-relaxed">
              Compare layouts and colors without retyping a resume. See the same content
              adapt as you change the design.
            </p>
          </div>
          <div>
            <ProjectDemo kind="farm" />
            <p className="text-muted mt-3 max-w-[52ch] leading-relaxed">
              See how a farm visitor could check listings or plan a visit through a
              guided conversation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
