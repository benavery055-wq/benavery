const WORDS = ["Apps", "Brands", "Zines", "Synths", "Essays", "Robots", "Design systems", "Posters"];
export function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="overflow-hidden border-y-2 border-border bg-primary py-3 text-primary-foreground" aria-hidden="true">
      <div className="animate-marquee flex w-max gap-8 whitespace-nowrap font-display text-2xl font-extrabold">
        {row.map((w, i) => (
          <span key={i}>{w} ✦</span>
        ))}
      </div>
    </div>
  );
}
