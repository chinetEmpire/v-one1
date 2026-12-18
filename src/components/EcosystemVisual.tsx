import {
  BookOpen,
  CalendarDays,
  HeartHandshake,
  Sparkles,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import Logo from "./Logo";

type Node = {
  label: string;
  Icon: LucideIcon;
  pos: string;
  x: number;
  y: number;
  cx: number;
  cy: number;
};

const nodes: Node[] = [
  { label: "HR", Icon: Users, pos: "left-1/2 top-[1%] -translate-x-1/2", x: 300, y: 42, cx: 300, cy: 170 },
  { label: "CRM", Icon: HeartHandshake, pos: "right-[2%] top-[19%]", x: 520, y: 165, cx: 420, cy: 220 },
  { label: "EMS", Icon: CalendarDays, pos: "right-[2%] bottom-[19%]", x: 520, y: 435, cx: 420, cy: 380 },
  { label: "AI", Icon: Sparkles, pos: "left-1/2 bottom-[1%] -translate-x-1/2", x: 300, y: 558, cx: 300, cy: 430 },
  { label: "COLLAB", Icon: Video, pos: "left-[2%] bottom-[19%]", x: 80, y: 435, cx: 180, cy: 380 },
  { label: "BOOKS", Icon: BookOpen, pos: "left-[2%] top-[19%]", x: 80, y: 165, cx: 180, cy: 220 },
];

export default function EcosystemVisual() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[580px]"
      role="img"
      aria-label="Illustration of the V1 ecosystem: connected products around one central platform"
    >
      <svg
        viewBox="0 0 600 600"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
        fill="none"
      >
        <circle cx="300" cy="300" r="252" stroke="var(--grid-line)" strokeWidth="1" />
        <circle cx="300" cy="300" r="196" stroke="var(--grid-line)" strokeWidth="1" />
        {nodes.map((n) => (
          <g key={n.label}>
            <path d={`M300 300 Q ${n.cx} ${n.cy} ${n.x} ${n.y}`} stroke="rgb(31 152 202 / 0.16)" strokeWidth="1.25" />
            <path
              d={`M300 300 Q ${n.cx} ${n.cy} ${n.x} ${n.y}`}
              stroke="url(#vthn-line-g)"
              strokeWidth="1.5"
              strokeDasharray="3 10"
              strokeLinecap="round"
              className="animate-dash-flow"
            />
          </g>
        ))}
        <defs>
          <linearGradient id="vthn-line-g" x1="0" y1="0" x2="600" y2="600" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1F98CA" />
            <stop offset="1" stopColor="#25A7E4" />
          </linearGradient>
          <radialGradient id="vthn-halo-g">
            <stop offset="0%" stopColor="#1F98CA" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#25A7E4" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#25A7E4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="300" r="150" fill="url(#vthn-halo-g)" className="animate-glow-pulse" />
      </svg>

      <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <div className="absolute -inset-7 rounded-full border border-brand-500/20 animate-pulse-dot" />
        <div className="absolute -inset-14 rounded-full border border-brand-500/10" />
        <div className="relative flex flex-col items-center gap-2.5 rounded-3xl border border-line bg-card/95 px-7 py-5 shadow-lift backdrop-blur">
          <Logo className="h-10 w-auto rounded" />
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-600 dark:text-brand-400">
            Ecosystem Core
          </p>
        </div>
      </div>

      {nodes.map((n, i) => (
        <div
          key={n.label}
          className={`absolute z-20 ${n.pos} animate-float`}
          style={{ animationDelay: `${i * -1.4}s` }}
        >
          <div className="flex items-center gap-2 rounded-xl border border-line bg-card/90 py-2 pl-2 pr-3 shadow-card backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-500/40 hover:shadow-lift">
            <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-deep text-white shadow-sm shadow-brand-500/30">
              <n.Icon className="h-3.5 w-3.5" />
            </span>
            <span className="text-[11px] font-bold tracking-wide text-heading">{n.label}</span>
            <span className="ml-1 h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse-dot" />
          </div>
        </div>
      ))}
    </div>
  );
}
