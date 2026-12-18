import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";

export default function FinalCTA() {
  return (
    <section id="cta" className="relative scroll-mt-20 overflow-hidden bg-ink-950 py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-br from-deep-dark/80 via-ink-900 to-brand-900/60" />
      <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_55%_65%_at_50%_50%,black_10%,transparent_70%)]" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[420px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-500/15"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[580px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-500/8"
      />
      <div className="absolute left-1/2 top-1/2 h-[300px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/15 blur-3xl animate-glow-pulse" />

      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl sm:leading-tight">
            Your Business Deserves <span className="text-yellow">Better Tools.</span>
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-6 text-lg leading-relaxed text-slate-400">
Discover a smarter way to work with V1 Technologies. Explore
              the V1 ecosystem and find the tools built for your business.
          </p>
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#products"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink-900 shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl"
            >
              Explore Products
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
            <a
              href="#vision"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10"
            >
              Join the V1 Journey
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
