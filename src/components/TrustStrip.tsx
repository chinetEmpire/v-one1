const keywords = [
  "Business Operations",
  "Productivity",
  "Collaboration",
  "Automation",
  "Intelligence",
  "Growth",
];

export default function TrustStrip() {
  return (
    <section aria-label="Built for the modern business" className="border-y border-line-soft bg-page">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.26em] text-faint">
          Built for the modern business
        </p>
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          {keywords.map((word, i) => (
            <li key={word} className="flex items-center gap-7">
              <span className="text-sm font-medium text-muted">{word}</span>
              {i < keywords.length - 1 && (
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-brand-400" />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
