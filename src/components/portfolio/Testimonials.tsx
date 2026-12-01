import { TESTIMONIALS } from "@/lib/portfolio-data";
import { BG } from "./colors";
import { SectionTitle } from "./SectionTitle";

const TILT = ["-rotate-2", "rotate-1", "rotate-2", "-rotate-1"];

export function Testimonials() {
  return (
    <section className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="Kind words" title="Sticky notes from friends." />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((t, i) => (
            <figure key={t.who} className={`pop relative ${BG[t.color]} ${TILT[i % 4] ?? ""} p-6 text-ink transition-transform hover:rotate-0 hover:scale-105`}>
              <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 rotate-2 bg-card/70" />
              <blockquote className="font-display text-xl font-bold leading-snug">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-sm">
                <strong>{t.who}</strong>
                <br />
                {t.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
