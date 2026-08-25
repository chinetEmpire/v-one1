import { ArrowRight, CircleCheck } from "lucide-react";
import EcosystemVisual from "./EcosystemVisual";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black_30%,transparent_75%)]" />
      <div className="absolute -top-32 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl animate-glow-pulse" />
      <div className="absolute -right-40 top-40 h-[380px] w-[380px] rounded-full bg-deep/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="lg:col-span-6 xl:col-span-5">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-brand-500/25 bg-brand-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-700 dark:text-brand-300">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500 animate-pulse-dot" />
              The Connected Business Ecosystem
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-7 text-5xl font-bold leading-[1.04] tracking-tight text-heading sm:text-6xl xl:text-[72px]">
              One Ecosystem.
              <br />
              <span className="bg-gradient-to-r from-brand-500 via-brand-600 to-deep bg-clip-text text-transparent">
                Limitless Possibilities.
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-body">
              v-one1 Technologies is building a new generation of connected
              SaaS products that help businesses manage, automate, and grow —
              all within one intelligent ecosystem.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#products"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-deep px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-500/30"
              >
                Explore Products
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <a
                href="#platform"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-card/70 px-6 py-3 text-sm font-semibold text-heading backdrop-blur transition-all duration-200 hover:border-brand-500/40 hover:bg-card"
              >
                Discover the Platform
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p className="mt-9 flex items-center gap-2.5 text-sm font-medium text-muted">
              <CircleCheck className="h-4.5 w-4.5 text-brand-500" />
              One account. Multiple products. Seamlessly connected.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-6 xl:col-span-7">
          <Reveal delay={200}>
            <EcosystemVisual />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
