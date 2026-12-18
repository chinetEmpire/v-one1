export default function Logo({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/main logo.png"
      alt="V1 Technologies logo"
      width={3705}
      height={1749}
      decoding="async"
      className={`object-contain ${className}`}
    />
  );
}
