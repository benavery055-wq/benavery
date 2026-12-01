import { useEffect, useState } from "react";
import { Palette, Volume2, VolumeX } from "lucide-react";
import { useToybox, PALETTES } from "./toybox";

const LINKS = [
  ["Work", "#work"],
  ["Résumé", "#resume"],
  ["Book", "#book"],
  ["Guestbook", "#guestbook"],
  ["Contact", "#contact"],
] as const;

export function Nav() {
  const { palette, cyclePalette, sound, toggleSound, blip } = useToybox();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const current = PALETTES.find((p) => p.id === palette) ?? PALETTES[0]!;
  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <nav
        className={`pop mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-full bg-card px-4 py-2 transition-all sm:flex sm:justify-between ${scrolled ? "shadow-none" : ""}`}
      >
        <a href="#top" className="font-display text-xl font-extrabold" onClick={() => blip(660)}>
          ben<span className="text-primary">.</span>avery
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onMouseEnter={() => blip(880)} className="rounded-full px-3 py-1.5 text-sm font-semibold hover:bg-secondary">
              {label}
            </a>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={cyclePalette}
            aria-label={`Change color palette (now ${current.label})`}
            className="pop pop-hover flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-sm font-bold text-secondary-foreground"
          >
            <Palette className="size-4" />
            <span className="hidden sm:inline">{current.label}</span>
          </button>
          <button
            type="button"
            onClick={toggleSound}
            aria-label={sound ? "Turn sound effects off" : "Turn sound effects on"}
            aria-pressed={sound}
            className="pop pop-hover rounded-full bg-accent p-2 text-accent-foreground"
          >
            {sound ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
