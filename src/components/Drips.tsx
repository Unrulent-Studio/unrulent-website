import { prng } from "@/lib/rough";

/** A row of paint drips hanging from the bottom edge of whatever it sits in. */
export function Drips({
  color = "var(--color-purp)",
  count = 9,
  seed = 1,
  maxLength = 70,
  className = "",
}: {
  color?: string;
  count?: number;
  seed?: number;
  maxLength?: number;
  className?: string;
}) {
  const rand = prng(seed);
  const drips = Array.from({ length: count }, (_, i) => {
    const x = ((i + 0.2 + rand() * 0.6) / count) * 100;
    const len = 12 + rand() * maxLength;
    const w = 3 + rand() * 4;
    return { x, len, w, delay: rand() * 1.2 };
  });
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 top-full h-0 ${className}`}
    >
      {drips.map((d, i) => (
        <span
          key={i}
          className="animate-drip absolute top-0 block rounded-b-full"
          style={{
            left: `${d.x}%`,
            width: d.w,
            height: d.len,
            background: color,
            animationDelay: `${d.delay}s`,
          }}
        >
          <span
            className="absolute -bottom-1 left-1/2 block -translate-x-1/2 rounded-full"
            style={{ width: d.w * 1.7, height: d.w * 1.9, background: color }}
          />
        </span>
      ))}
    </div>
  );
}
