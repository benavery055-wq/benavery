export function SectionTitle({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <span className="pop inline-block -rotate-2 rounded-full bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-widest text-secondary-foreground">
        {kicker}
      </span>
      <h2 className="mt-4 text-4xl font-extrabold leading-none sm:text-6xl">{title}</h2>
      {sub ? <p className="mt-4 text-lg text-muted-foreground">{sub}</p> : null}
    </div>
  );
}
