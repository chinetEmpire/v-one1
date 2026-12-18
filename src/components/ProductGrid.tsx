import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  HeartHandshake,
  Plus,
  Sparkles,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";

type Product = {
  name: string;
  tagline: string;
  description: string;
  Icon: LucideIcon;
};

const products: Product[] = [
  {
    name: "V1 HR",
    tagline: "Employee management, simplified.",
    description:
      "Manage employees, teams, attendance, leave, performance, and HR operations from one platform.",
    Icon: Users,
  },
  {
    name: "V1 CRM",
    tagline: "Build stronger customer relationships.",
    description:
      "Manage leads, customers, sales opportunities, and customer interactions.",
    Icon: HeartHandshake,
  },
  {
    name: "V1 EMS",
    tagline: "Powering better events.",
    description:
      "Plan, manage, promote, and deliver events and exhibitions with a connected event management platform.",
    Icon: CalendarDays,
  },
  {
    name: "V1 Collab",
    tagline: "Meetings that move work forward.",
    description:
      "Schedule, host, and manage business meetings and team collaboration in one connected workspace.",
    Icon: Video,
  },
  {
    name: "V1 Books",
    tagline: "Accounting made effortless.",
    description:
      "Manage invoices, expenses, and business finances with simple, connected accounting tools.",
    Icon: BookOpen,
  },
  {
    name: "V1 AI",
    tagline: "Intelligence across your business.",
    description:
      "Use AI and automation to reduce repetitive work, discover insights, and make better decisions.",
    Icon: Sparkles,
  },
];

function StatusBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-chip px-2.5 py-1 text-[11px] font-medium text-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse-dot" />
      Coming Soon
    </span>
  );
}

export default function ProductGrid() {
  return (
    <section id="products" className="scroll-mt-20 bg-page py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow justify-center">The Ecosystem</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-heading sm:text-[44px] sm:leading-tight">
              Everything Your Business Needs.
              <br className="hidden sm:block" /> <span className="text-yellow">In One Ecosystem.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 text-lg leading-relaxed text-body">
              Explore a growing collection of intelligent SaaS products built
              to simplify the way businesses operate.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <Reveal key={product.name} delay={i * 70} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/40 hover:shadow-lift">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-500/5 via-brand-500/[0.08] to-deep/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-deep text-white shadow-md shadow-brand-500/25 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110">
                      <product.Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <h3 className="text-[15px] font-semibold tracking-tight text-heading">
                      {product.name}
                    </h3>
                    <StatusBadge />
                  </div>
                  <p className="mt-2 text-lg font-semibold leading-snug tracking-tight text-heading">
                    {product.tagline}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-body">
                    {product.description}
                  </p>
                  <span className="group/link mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400">
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover/link:translate-x-1" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={products.length * 70} className="h-full">
            <article className="flex h-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-line-strong bg-subtle/60 p-7 text-center transition-colors duration-300 hover:border-brand-500/50">
              <span className="grid h-12 w-12 place-items-center rounded-full border border-line bg-card text-muted transition-colors duration-300 hover:text-brand-500">
                <Plus className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-heading">
                More coming soon.
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-body">
                We&apos;re continuously expanding the V1 ecosystem with
                new solutions designed around the evolving needs of modern
                businesses.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
