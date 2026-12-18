import {
  BookOpen,
  CalendarDays,
  Fingerprint,
  HeartHandshake,
  Sparkles,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";

const ecosystemChips: { label: string; Icon: LucideIcon }[] = [
  { label: "HR", Icon: Users },
  { label: "CRM", Icon: HeartHandshake },
  { label: "EMS", Icon: CalendarDays },
  { label: "COLLAB", Icon: Video },
  { label: "BOOKS", Icon: BookOpen },
  { label: "AI", Icon: Sparkles },
];

export default function VisionIntro() {
  return (
    <section id="vision" className="scroll-mt-20 bg-subtle py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">The V1 Vision</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-heading sm:text-[44px]">
                A Suite of Software.
                <br className="hidden sm:block" /> <span className="text-yellow">One Connected Ecosystem.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-5">
            <p className="border-l-2 border-brand-500/40 pl-5 text-lg leading-relaxed text-body">
              Businesses shouldn&apos;t have to juggle dozens of disconnected
              tools to run their operations.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid items-start gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 text-lg leading-relaxed text-body lg:col-span-6">
            <Reveal>
              <p>
                V1 Technologies is building a growing suite of
                cloud-based business applications that bring essential tools
                together in one connected ecosystem.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <p>
                From managing people, meetings, and customer relationships to
                handling events, exhibitions, finances, and business
                operations, our products are designed to work independently
                when you need them —{" "}
                <strong className="font-semibold text-heading">
                  and together when you need more.
                </strong>
              </p>
            </Reveal>
            <Reveal delay={180}>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
                {[
                  "Independent when you need it",
                  "Connected when it matters",
                  "Built to grow with you",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-sm font-medium text-heading"
                  >
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand-500" />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={160} className="lg:col-span-6">
            <aside
              aria-label="Vision of one V1 account connecting all products"
              className="dark-section relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900 p-8 shadow-lift sm:p-10"
            >
              <div className="bg-grid-dark absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,black_10%,transparent_75%)]" />
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/20 blur-3xl animate-glow-pulse" />

              <div className="relative flex items-center gap-3.5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-deep text-white shadow-md shadow-brand-500/30">
                  <Fingerprint className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">One V1 Account</p>
                  <p className="text-xs text-slate-400">Your identity across every product</p>
                </div>
              </div>

              <div aria-hidden="true" className="relative mx-auto my-5 h-9 w-px bg-gradient-to-b from-brand-400/60 to-brand-400/10" />

              <ul className="relative grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {ecosystemChips.map(({ label, Icon }) => (
                  <li
                    key={label}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2.5 backdrop-blur transition-colors duration-300 hover:border-brand-500/40"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-brand-300" />
                    <span className="text-xs font-semibold tracking-wide text-slate-200">{label}</span>
                  </li>
                ))}
              </ul>

              <blockquote className="relative mt-8 border-t border-white/10 pt-7">
                <p className="text-xl font-semibold leading-snug tracking-tight text-white sm:text-[22px]">
                  One account. One ecosystem.{" "}
                  <span className="bg-gradient-to-r from-brand-300 to-brand-500 bg-clip-text text-transparent">
                    Endless possibilities.
                  </span>
                </p>
              </blockquote>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
