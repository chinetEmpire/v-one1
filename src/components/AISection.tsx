import { ArrowRight, ChartColumn, Sparkles } from "lucide-react";
import Reveal from "./Reveal";

const sources = ["CRM", "Books", "Collab"];

export default function AISection() {
  return (
    <section
      id="ai"
      className="dark-section relative scroll-mt-20 overflow-hidden bg-ink-950 py-24 lg:py-32"
    >
      <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_65%_60%_at_60%_45%,black_20%,transparent_78%)]" />
      <div className="absolute left-1/2 top-1/2 h-[520px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-deep/20 blur-3xl animate-glow-pulse" />
      <div className="absolute -right-24 bottom-0 h-[280px] w-[380px] rounded-full bg-brand-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div>
          <Reveal>
            <p className="eyebrow">Intelligence Built In</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-[44px] sm:leading-tight">
              <span className="text-white">Intelligence Built Into <span className="text-yellow">Your Business.</span></span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-400">
              <p>
                The future of business software isn&apos;t just about storing
                information. It&apos;s about helping you understand it,
                automate it, and act on it.
              </p>
              <p>
                V1 is integrating intelligent automation and AI across
                its ecosystem to help businesses reduce repetitive work,
                uncover insights, and make smarter decisions.
              </p>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#products"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-deep px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-deep/40 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Discover V1 AI
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <span className="text-xs text-slate-500">
                Concept illustration — part of the V1 vision.
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div className="relative mx-auto w-full max-w-lg">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[32px] bg-gradient-to-br from-brand-500/15 via-transparent to-deep/25 blur-2xl"
            />
            <div className="relative rounded-2xl border border-white/10 bg-ink-800/90 shadow-lift backdrop-blur">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
                </div>
                <p className="flex items-center gap-2 text-xs font-medium text-slate-300">
                  <Sparkles className="h-3.5 w-3.5 text-brand-400" />
                   V1 AI
                </p>
                <span className="rounded-full border border-brand-500/30 bg-brand-500/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest text-brand-300">
                  Vision
                </span>
              </div>

              <div className="space-y-4 p-5 sm:p-6">
                <div className="flex justify-end">
                  <p className="max-w-[85%] rounded-2xl rounded-br-md bg-gradient-to-r from-brand-500 to-deep px-4 py-3 text-sm leading-relaxed text-white shadow-md shadow-deep/30">
                    Show me this month&apos;s sales performance.
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                    Pulling context from
                  </p>
                  <ul className="mt-2.5 flex flex-wrap items-center gap-2">
                    {sources.map((source) => (
                      <li key={source}>
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-ink-900 px-2.5 py-1.5 text-[11px] font-medium text-slate-300">
                          <ChartColumn className="h-3 w-3 text-brand-400" />
                          {source}
                        </span>
                      </li>
                    ))}
                    <li className="flex items-center gap-1 pl-1" aria-label="Processing">
                      {[0, 1, 2].map((d) => (
                        <span
                          key={d}
                          className="h-1 w-1 rounded-full bg-brand-400 animate-pulse-dot"
                          style={{ animationDelay: `${d * 0.25}s` }}
                        />
                      ))}
                    </li>
                  </ul>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-deep text-white">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <p className="max-w-[85%] rounded-2xl rounded-tl-md border border-white/10 bg-white/[0.05] px-4 py-3 text-sm leading-relaxed text-slate-200">
                    Sales increased 18%. Here are the top opportunities...
                    <span aria-hidden="true" className="ml-1 inline-block h-4 w-[7px] translate-y-[3px] bg-brand-400 animate-blink" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
