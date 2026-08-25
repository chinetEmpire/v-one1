import Logo from "./Logo";

const columns: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: "Products",
    links: [
      { label: "HR", href: "#products" },
      { label: "CRM", href: "#products" },
      { label: "EMS", href: "#products" },
      { label: "Collab", href: "#products" },
      { label: "Books", href: "#products" },
      { label: "AI", href: "#ai" },
      { label: "All Products", href: "#products" },
    ],
  },
  {
    heading: "Platform",
    links: [
      { label: "v-one1 Platform", href: "#platform" },
      { label: "Integrations", href: "#integrations" },
      { label: "Security", href: "#security" },
      { label: "API", href: "#developers" },
      { label: "AI", href: "#ai" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#vision" },
      { label: "Careers", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Partners", href: "#" },
      { label: "News", href: "#" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Documentation", href: "#developers" },
      { label: "Developer Resources", href: "#developers" },
      { label: "Blog", href: "#" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Security", href: "#security" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="dark-section bg-ink-950 pb-10 pt-16 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center rounded-xl bg-white px-3.5 py-2" aria-label="v-one1 Technologies home">
              <Logo className="h-8 w-auto" />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              One Ecosystem. Limitless Possibilities.
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-500">
              Connected software for the way modern businesses work.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5"
          >
            {columns.map((column) => (
              <div key={column.heading}>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-200">
                  {column.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-slate-500 transition-colors hover:text-brand-300"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-slate-600">
            © 2026 v-one1 Technologies. All rights reserved.
          </p>
          <p className="text-xs font-medium tracking-wide text-slate-600">
            One Ecosystem. Limitless Possibilities.
          </p>
        </div>
      </div>
    </footer>
  );
}
