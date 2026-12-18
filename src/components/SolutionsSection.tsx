import {
  Briefcase,
  Building2,
  Landmark,
  Rocket,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";

const solutions: { title: string; description: string; Icon: LucideIcon }[] = [
  {
    title: "Small & Growing Businesses",
    description: "Get the tools you need to build, operate, and scale.",
    Icon: Rocket,
  },
  {
    title: "Corporate Organizations",
    description: "Connect teams, processes, and business operations.",
    Icon: Building2,
  },
  {
    title: "Enterprise",
    description:
      "Build a technology ecosystem that grows with your organization.",
    Icon: Landmark,
  },
  {
    title: "Professional Services",
    description:
      "Manage clients, projects, teams, and operations from connected applications.",
    Icon: Briefcase,
  },
];

export default function SolutionsSection() {
  return (
    <section id="solutions" className="scroll-mt-20 bg-page py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <Reveal>
            <p className="eyebrow">Built for Business</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-heading sm:text-[44px] sm:leading-tight">
              <span className="text-yellow">Built Around the Way Businesses Work.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-body">
              <p>
                Every business is different. Your software shouldn&apos;t
                force you into a rigid way of working.
              </p>
              <p>
                V1 is building flexible, scalable solutions that adapt
                to different teams, industries, and business models.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution, i) => (
            <Reveal key={solution.title} delay={i * 80} className="h-full">
              <article className="group relative flex h-full flex-col rounded-2xl border border-line bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/40 hover:shadow-lift">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-500/10 text-brand-600 ring-1 ring-brand-500/25 transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-brand-500 group-hover:to-deep group-hover:text-white dark:text-brand-400">
                    <solution.Icon className="h-5 w-5" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-xs font-bold tracking-widest text-ghost transition-colors duration-300 group-hover:text-brand-400"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight text-heading">
                  {solution.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {solution.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
