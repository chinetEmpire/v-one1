import { ArrowRight, Webhook } from "lucide-react";
import Reveal from "./Reveal";

const codeLines: { tokens: { text: string; color: string }[] }[] = [
  {
    tokens: [
      { text: "POST", color: "text-emerald-400" },
      { text: " /v1/platform/events ", color: "text-slate-200" },
      { text: "HTTP/1.1", color: "text-slate-500" },
    ],
  },
  {
    tokens: [
      { text: "Authorization", color: "text-brand-300" },
      { text: ": Bearer vthn_live_", color: "text-slate-400" },
      { text: "••••••", color: "text-slate-600" },
    ],
  },
  {
    tokens: [{ text: "", color: "" }],
  },
  {
    tokens: [{ text: "{", color: "text-slate-400" }],
  },
  {
    tokens: [
      { text: '  "event"', color: "text-brand-300" },
      { text: ": ", color: "text-slate-500" },
      { text: '"employee.created"', color: "text-amber-300" },
      { text: ",", color: "text-slate-500" },
    ],
  },
  {
    tokens: [
      { text: '  "source"', color: "text-brand-300" },
      { text: ": ", color: "text-slate-500" },
      { text: '"hr"', color: "text-amber-300" },
      { text: ",", color: "text-slate-500" },
    ],
  },
  {
    tokens: [
      { text: '  "data"', color: "text-brand-300" },
      { text: ": { ", color: "text-slate-500" },
      { text: '"id"', color: "text-brand-300" },
      { text: ": ", color: "text-slate-500" },
      { text: '"emp_8942"', color: "text-amber-300" },
      { text: " }", color: "text-slate-500" },
    ],
  },
  {
    tokens: [{ text: "}", color: "text-slate-400" }],
  },
];

export default function DeveloperSection() {
  return (
    <section id="developers" className="relative scroll-mt-20 overflow-hidden bg-page py-24 lg:py-32">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_55%_at_70%_45%,black_15%,transparent_75%)]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <Reveal>
            <p className="eyebrow">For Developers</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-heading sm:text-[44px] sm:leading-tight">
              <span className="text-yellow">Build on V1.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-body">
              Extend your business ecosystem with V1 APIs and
              integrations.
            </p>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-body">
              Connect applications, automate workflows, synchronize data, and
              build custom solutions on top of the V1 platform.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#cta"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-deep px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-500/30"
              >
                Explore Developer Tools
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-chip px-3 py-1.5 text-xs font-medium text-muted">
                <Webhook className="h-3.5 w-3.5" />
                Developer platform coming soon.
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <div className="relative mx-auto w-full max-w-xl">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[32px] bg-gradient-to-br from-brand-500/10 via-transparent to-deep/10 blur-2xl"
            />
            <div className="relative overflow-hidden rounded-2xl border border-line-strong bg-ink-900 shadow-lift">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#CF262C]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#DDA828]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
                </div>
                <p className="text-xs font-medium text-slate-500">V1-api</p>
              </div>
              <pre className="overflow-x-auto p-5 text-[13px] leading-7 sm:p-6">
                <code aria-label="Example API request preview">
                  {codeLines.map((line, i) => (
                    <span key={i} className="block whitespace-pre">
                      {!line.tokens[0].text && i === 2 ? "\u00A0" : null}
                      {line.tokens.map((token, j) => (
                        <span key={j} className={token.color}>
                          {token.text}
                        </span>
                      ))}
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
