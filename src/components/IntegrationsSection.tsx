import {
  ArrowRight,
  Calendar,
  Cloud,
  CreditCard,
  Database,
  FileText,
  Globe,
  Mail,
  MessageSquare,
  Phone,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";

const tiles: { label: string; Icon: LucideIcon }[] = [
  { label: "Email", Icon: Mail },
  { label: "Messaging", Icon: MessageSquare },
  { label: "Databases", Icon: Database },
  { label: "Cloud Storage", Icon: Cloud },
  { label: "Payments", Icon: CreditCard },
  { label: "Calendars", Icon: Calendar },
  { label: "Documents", Icon: FileText },
  { label: "Telephony", Icon: Phone },
  { label: "Web Services", Icon: Globe },
];

export default function IntegrationsSection() {
  return (
    <section id="integrations" className="scroll-mt-20 bg-page py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <Reveal>
            <p className="eyebrow">Connected by Design</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-heading sm:text-[44px] sm:leading-tight">
              <span className="text-yellow">Your Tools. Connected.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-body">
              <p>
                Your business already uses different tools and services.
                V1 is designed to fit into your existing technology
                environment.
              </p>
              <p>
                Connect V1 applications with the platforms your
                business already relies on through integrations and APIs.
              </p>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#developers"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-deep px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-500/30"
              >
                Explore Integrations
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-chip px-3 py-1.5 text-xs font-medium text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse-dot" />
                Coming Soon
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <ul className="grid grid-cols-3 gap-3" aria-label="Integration categories">
            {tiles.map(({ label, Icon }, i) => (
              <li key={label} className="animate-float" style={{ animationDelay: `${i * -0.9}s`, animationDuration: "9s" }}>
                <div className="flex h-full flex-col items-center justify-center gap-2.5 rounded-xl border border-line bg-subtle/60 p-5 text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500/40 hover:bg-card hover:text-brand-600 hover:shadow-card dark:hover:text-brand-400">
                  <Icon className="h-5 w-5" />
                  <span className="text-[11px] font-medium">{label}</span>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
