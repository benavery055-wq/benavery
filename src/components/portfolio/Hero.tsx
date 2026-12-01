import { useEffect, useState } from "react";
import { ArrowDown, Download, Mic } from "lucide-react";
import { NOW } from "@/lib/portfolio-data";

function useLocalTime() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: NOW.timeZone }).format(new Date());
    setT(fmt());
    const id = setInterval(() => setT(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export function Hero({ onTalk }: { onTalk: () => void }) {
  const time = useLocalTime();
  return (
    <section id="top" className="dotted-bg relative overflow-hidden px-4 pb-20 pt-14 sm:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <span className="pop inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">
            <span className="size-2 animate-pulse rounded-full bg-foreground" /> Open for fun projects & roles
          </span>
          <h1 className="mt-6 text-6xl font-extrabold leading-[0.9] sm:text-8xl">
            Hi, I'm Ben.
            <br />I make{" "}
            <span className="relative inline-block">
              <span className="relative z-10">playful</span>
              <span className="absolute inset-x-0 bottom-1 -z-0 h-5 -rotate-1 bg-secondary sm:h-7" />
            </span>{" "}
            <span className="text-primary">things.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
            Designer, developer, writer and tinkerer. I build apps, brands, odd experiments and words — usually all at once.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="pop pop-hover inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground">
              See my work <ArrowDown className="size-4" />
            </a>
            <button type="button" onClick={onTalk} className="pop pop-hover inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 font-bold">
              <Mic className="size-4" /> Talk to my AI twin
            </button>
            <a href="/ben-avery-resume.pdf" download className="pop pop-hover inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 font-bold text-secondary-foreground">
              <Download className="size-4" /> Résumé
            </a>
          </div>
        </div>

        <aside aria-label="What Ben is up to now" className="pop-lg relative rotate-1 rounded-3xl bg-card p-6">
          <span className="pop absolute -top-4 left-6 -rotate-3 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">
            /now
          </span>
          <ul className="mt-2 space-y-4">
            {[
              ["🛠️", "Building", NOW.building],
              ["🎧", "On repeat", NOW.listening],
              ["📚", "Reading", NOW.reading],
              ["📍", "Local time", `${NOW.city} · ${time ?? "--:--"}`],
            ].map(([icon, label, value]) => (
              <li key={label} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
                <span className="pop grid size-11 place-items-center rounded-xl bg-secondary text-xl">{icon}</span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
                  <p className="truncate font-semibold">{value}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex h-8 items-end gap-1" aria-hidden="true">
            {Array.from({ length: 24 }).map((_, i) => (
              <span key={i} className="animate-bar w-full rounded-sm bg-primary" style={{ animationDelay: `${(i % 6) * 0.12}s`, height: "100%" }} />
            ))}
          </div>
        </aside>
      </div>
      <span aria-hidden="true" className="animate-float absolute right-[8%] top-10 hidden text-5xl lg:block">✨</span>
      <span aria-hidden="true" className="animate-wobble absolute bottom-8 left-[45%] hidden text-5xl lg:block">🍭</span>
    </section>
  );
}
