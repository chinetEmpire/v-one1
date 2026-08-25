export default function Logo({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/vone.png"
      alt="v-one1 Technologies logo"
      width={1600}
      height={281}
      decoding="async"
      className={`object-contain ${className}`}
    />
  );
}
