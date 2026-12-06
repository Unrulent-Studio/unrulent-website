const STAR = "✱";

/** Caution-tape style ticker. Content is duplicated so the loop is seamless. */
export function Marquee({
  words,
  tone = "gold",
  reverse = false,
  className = "",
}: {
  words: string[];
  tone?: "gold" | "purp";
  reverse?: boolean;
  className?: string;
}) {
  const colors =
    tone === "gold"
      ? "bg-gold text-ink border-ink"
      : "bg-purp text-chalk border-ink";
  const run = (key: string, hidden: boolean) => (
    <div key={key} aria-hidden={hidden} className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="px-6">{w}</span>
          <span className={tone === "gold" ? "text-purp" : "text-gold"}>
            {STAR}
          </span>
        </span>
      ))}
    </div>
  );
  return (
    <div
      className={`overflow-hidden border-y-4 py-3 shadow-[0_10px_30px_rgb(0_0_0/0.5)] ${colors} ${className}`}
    >
      <div
        className={`poster flex w-max text-2xl sm:text-3xl ${reverse ? "animate-marquee-rev" : "animate-marquee"}`}
      >
        {run("a", false)}
        {run("b", true)}
      </div>
    </div>
  );
}
