import Reveal from "./Reveal";

const stages = [
  {
    label: "Today",
    description: "A growing collection of business applications.",
    active: true,
  },
  {
    label: "Next",
    description: "Deeper integrations, automation, AI, and collaboration.",
    active: false,
  },
  {
    label: "Future",
    description:
      "A complete technology ecosystem for businesses of every size.",
    active: false,
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="scroll-mt-20 bg-subtle py-24 lg:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow justify-center">The Journey</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-heading sm:text-[44px] sm:leading-tight">
              <span className="text-yellow">The V1 Ecosystem Is Growing.</span>
            </h2>
          </Reveal>
        </div>

        <ol className="relative mt-16 grid gap-12 sm:grid-cols-3 sm:gap-8">
          <div
            aria-hidden="true"
            className="absolute left-[27%] right-[27%] top-[7px] hidden h-px bg-gradient-to-r from-brand-500 via-brand-400/50 to-faint sm:block"
          />
          {stages.map((stage, i) => (
            <li key={stage.label} className="relative text-center sm:text-left">
              <Reveal delay={i * 120}>
                <span
                  aria-hidden="true"
                  className={`absolute left-1/2 top-0 h-[15px] w-[15px] -translate-x-1/2 rounded-full ring-4 ring-subtle sm:left-0 sm:translate-x-0 ${
                    stage.active
                      ? "bg-gradient-to-br from-brand-500 to-deep shadow-md shadow-brand-500/40"
                      : "border-2 border-line-strong bg-card"
                  }`}
                />
                <div className="pt-10 sm:pl-0 sm:pt-10">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] ${
                      stage.active
                        ? "bg-gradient-to-r from-brand-500 to-deep text-white shadow-sm shadow-brand-500/30"
                        : "border border-line-strong bg-card text-muted"
                    }`}
                  >
                    {stage.label}
                  </span>
                  <p className="mx-auto mt-4 max-w-xs leading-relaxed text-body sm:mx-0">
                    {stage.description}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
