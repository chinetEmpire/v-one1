import { Cpu, Network, Scaling, Zap, type LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

const pillars: { title: string; description: string; Icon: LucideIcon }[] = [
  {
    title: "Simple",
    description:
      "Powerful software shouldn't be complicated. We focus on intuitive experiences that teams can adopt quickly.",
    Icon: Zap,
  },
  {
    title: "Connected",
    description:
      "Our products are designed as part of an ecosystem, not isolated applications.",
    Icon: Network,
  },
  {
    title: "Intelligent",
    description:
      "We integrate automation and AI to help businesses accomplish more with less effort.",
    Icon: Cpu,
  },
  {
    title: "Scalable",
    description:
      "Whether you're starting small or managing a growing organization, our technology is built to grow with you.",
    Icon: Scaling,
  },
];

export default function WhyV1() {
  return (
    <section className="bg-subtle py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow justify-center">Why V1</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-heading sm:text-[44px] sm:leading-tight">
              <span className="text-yellow">Technology That Works Together.</span>
            </h2>
          </Reveal>
        </div>

        <Reveal delay={160} className="mt-14">
          <div className="grid overflow-hidden rounded-3xl border border-line bg-heading/10 shadow-card lg:grid-cols-2">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="group flex flex-col gap-5 bg-card p-10 transition-colors duration-300 hover:bg-brand-500/5 sm:flex-row sm:items-start lg:p-12"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-deep text-white shadow-md shadow-brand-500/20 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110">
                  <pillar.Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-heading">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-body">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
