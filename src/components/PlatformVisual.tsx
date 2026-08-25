import {
  Bell,
  BookOpen,
  Braces,
  Building2,
  CalendarDays,
  CreditCard,
  Database,
  HeartHandshake,
  IdCard,
  KeyRound,
  Sparkles,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import Logo from "./Logo";

const products = [
  { label: "HR", Icon: Users },
  { label: "CRM", Icon: HeartHandshake },
  { label: "EMS", Icon: CalendarDays },
  { label: "COLLAB", Icon: Video },
  { label: "BOOKS", Icon: BookOpen },
  { label: "AI", Icon: Sparkles },
];

const services: { label: string; Icon: LucideIcon }[] = [
  { label: "Identity", Icon: IdCard },
  { label: "Organizations", Icon: Building2 },
  { label: "Users", Icon: Users },
  { label: "Permissions", Icon: KeyRound },
  { label: "Billing", Icon: CreditCard },
  { label: "Notifications", Icon: Bell },
  { label: "APIs", Icon: Braces },
  { label: "Storage", Icon: Database },
];

function Connector({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className="relative mx-auto h-14 w-px" aria-hidden="true">
      <div
        className={`absolute inset-0 bg-gradient-to-b ${
          reverse
            ? "from-brand-400/70 via-deep to-transparent"
            : "from-transparent via-deep to-brand-400/70"
        }`}
      />
      <span className="absolute -ml-[3.5px] top-[2px] h-[7px] w-[7px] rounded-full bg-brand-300 shadow-[0_0_12px_2px_rgb(2_153_247/0.6)] animate-connector-dot" />
    </div>
  );
}

export default function PlatformVisual() {
  return (
    <div
      className="relative mx-auto max-w-4xl"
      role="img"
      aria-label="Diagram of the v-one1 platform connecting shared services to business products"
    >
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {products.map(({ label, Icon }) => (
          <span
            key={label}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-semibold tracking-wide text-slate-200 backdrop-blur transition-colors duration-300 hover:border-brand-500/40"
          >
            <Icon className="h-3.5 w-3.5 text-brand-300" />
            {label}
          </span>
        ))}
      </div>

      <Connector />

      <div className="mx-auto max-w-md rounded-3xl border border-brand-500/30 bg-gradient-to-b from-brand-500/[0.12] to-deep/[0.18] p-8 text-center shadow-glow backdrop-blur">
        <div className="flex flex-col items-center gap-3">
          <span className="inline-flex items-center rounded-xl bg-white px-4 py-2">
            <Logo className="h-8 w-auto" />
          </span>
          <p className="text-sm font-bold tracking-[0.3em] text-white">
            V-ONE1 PLATFORM
          </p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-300">
            Shared Identity · Data · Services
          </p>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
          {["SSO", "Sync", "Insights"].map((cell) => (
            <span
              key={cell}
              className="bg-ink-900/80 px-3 py-2 text-[11px] font-medium text-slate-400"
            >
              {cell}
            </span>
          ))}
        </div>
      </div>

      <Connector reverse />

      <div className="flex flex-wrap items-center justify-center gap-2">
        {services.map(({ label, Icon }) => (
          <span
            key={label}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-ink-800/90 px-3 py-1.5 text-[11px] font-medium text-slate-400 transition-colors duration-300 hover:border-brand-500/30 hover:text-slate-200"
          >
            <Icon className="h-3 w-3 text-brand-400/80" />
            {label}
          </span>
        ))}
      </div>

      <p className="mt-8 text-center text-xs text-slate-500">
        One platform layer beneath every v-one1 product.
      </p>
    </div>
  );
}
