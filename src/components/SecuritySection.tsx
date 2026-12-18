import {
  Cloud,
  IdCard,
  KeyRound,
  Lock,
  Radar,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";

const features: { title: string; description: string; Icon: LucideIcon }[] = [
  {
    title: "Secure Authentication",
    description:
      "Modern sign-in experiences designed to keep accounts protected.",
    Icon: IdCard,
  },
  {
    title: "Role-Based Access Control",
    description:
      "The right access for the right people, at the right level.",
    Icon: KeyRound,
  },
  {
    title: "Data Protection",
    description:
      "Business information safeguarded with modern protection practices.",
    Icon: ShieldCheck,
  },
  {
    title: "Secure APIs",
    description:
      "Connections between products and tools built with security in mind.",
    Icon: Lock,
  },
  {
    title: "Scalable Cloud Infrastructure",
    description:
      "Reliable infrastructure designed to grow with your business.",
    Icon: Cloud,
  },
  {
    title: "Continuous Security Improvements",
    description:
      "Security practices that evolve as threats and technology change.",
    Icon: Radar,
  },
];

export default function SecuritySection() {
  return (
    <section id="security" className="scroll-mt-20 bg-subtle py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow justify-center">Security &amp; Trust</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-heading sm:text-[44px] sm:leading-tight">
              Your Business. Your Data.
              <br className="hidden sm:block" /> <span className="text-yellow">Our Responsibility.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-body">
              <p>
                We believe business software should be built with security,
                privacy, and reliability at its foundation.
              </p>
              <p>
                V1 products are being designed with modern security
                practices, access controls, data protection, and scalable
                infrastructure to help keep your business information secure.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 60}>
              <div className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-brand-500/25 bg-card text-brand-600 shadow-sm transition-colors duration-300 hover:bg-brand-500 hover:text-white dark:text-brand-400">
                  <feature.Icon className="h-4.5 w-4.5" />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold tracking-tight text-heading">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">
                    {feature.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mx-auto mt-14 max-w-xl text-center text-xs leading-relaxed text-faint">
            Certifications and compliance attestations will be announced here
            as they are completed.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
