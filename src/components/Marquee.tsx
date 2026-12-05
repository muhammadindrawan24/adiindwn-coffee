const defaultWords = [
  "Single Origin",
  "Small Batch",
  "Slow Roast",
  "Hand Brewed",
  "Nusantara",
];

export function Marquee({
  words = defaultWords,
  tone = "default",
}: {
  words?: string[];
  tone?: "default" | "warm";
}) {
  return (
    <div
      aria-hidden
      className={`relative flex overflow-hidden border-y py-5 ${
        tone === "warm"
          ? "border-gold/15 bg-gold/[0.04]"
          : "border-white/8 bg-charcoal/40"
      }`}
    >
      <div className="animate-marquee flex w-max items-center will-change-transform">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center gap-10 pr-10"
          >
            {words.map((word) => (
              <span
                key={`${copy}-${word}`}
                className="flex items-center gap-10 whitespace-nowrap"
              >
                <span className="font-display text-[11px] uppercase tracking-[0.38em] text-sand/60">
                  {word}
                </span>
                <span className="inline-block h-1 w-1 rotate-45 bg-gold/60" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
