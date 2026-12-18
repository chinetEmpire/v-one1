import {
  Database,
  IdCard,
  Scaling,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import PlatformVisual from "./PlatformVisual";
import Reveal from "./Reveal";

const features: { title: string; description: string; Icon: LucideIcon }[] = [
  {
    title: "One Account",
    description: "Access your V1 applications with a single identity.",
    Icon: IdCard,
  },
  {
    title: "Connected Products",
    description:
      "Move information and workflows between applications more easily.",
    Icon: Workflow,
  },
  {
    title: "One Business Ecosystem",
    description:
      "Bring your teams, operations, and business tools together.",
    Icon: Database,
  },
  {
    title: "Built to Scale",
    description:
      "Start with what you need today and add more as your business grows.",
    Icon: Scaling,
  },
];

export default function PlatformSection() {
  return (
    <section
      id="platform"
      className="dark-section relative scroll-mt-20 overflow-hidden bg-ink-900 py-24 lg:py-32"
    >
      <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black_20%,transparent_75%)]" />
      <div className="absolute -top-24 left-1/4 h-[360px] w-[520px] rounded-full bg-deep/25 blur-3xl animate-glow-pulse" />
      <div className="absolute bottom-0 right-0 h-[300px] w-[420px] rounded-full bg-brand-500/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow justify-center">The Platform</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-[44px] sm:leading-tight">
              More Than Apps. <span className="text-yellow">An Ecosystem.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-400">
              <p>V1 products are designed to work better together.</p>
              <p>
                With a unified V1 account, businesses can access
                multiple applications without managing disconnected systems,
                duplicate user accounts, or scattered business data.
              </p>
              <p>As your business grows, your V1 ecosystem grows with you.</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="mt-16">
          <PlatformVisual />
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 80} className="h-full">
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-colors duration-300 hover:border-brand-500/40 hover:bg-white/[0.06]">
                <span className="grid h-10 w-10 place-items-center rounded-lg border border-brand-500/25 bg-brand-500/10 text-brand-300">
                  <feature.Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{feature.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
