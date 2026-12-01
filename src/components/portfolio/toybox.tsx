import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

export const PALETTES = [
  { id: "bubblegum", label: "Bubblegum" },
  { id: "citrus", label: "Citrus Punch" },
  { id: "mint", label: "Cyber Mint" },
  { id: "arcade", label: "Night Arcade" },
] as const;
type PaletteId = (typeof PALETTES)[number]["id"];

type Ctx = {
  palette: PaletteId;
  cyclePalette: () => void;
  sound: boolean;
  toggleSound: () => void;
  blip: (freq?: number) => void;
};
const ToyCtx = createContext<Ctx | null>(null);

export function ToyboxProvider({ children }: { children: ReactNode }) {
  const [palette, setPalette] = useState<PaletteId>("bubblegum");
  const [sound, setSound] = useState(false);
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("palette");
    const match = PALETTES.find((p) => p.id === saved);
    if (match) setPalette(match.id);
    setSound(localStorage.getItem("sound") === "on");
  }, []);

  useEffect(() => {
    if (palette === "bubblegum") document.documentElement.removeAttribute("data-palette");
    else document.documentElement.setAttribute("data-palette", palette);
    localStorage.setItem("palette", palette);
  }, [palette]);

  const blip = useCallback(
    (freq = 520) => {
      if (!sound) return;
      const ctx = (audio.current ??= new AudioContext());
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.16);
    },
    [sound],
  );

  const cyclePalette = () => {
    const i = PALETTES.findIndex((p) => p.id === palette);
    const next = PALETTES[(i + 1) % PALETTES.length]!;
    setPalette(next.id);
    blip(740);
  };
  const toggleSound = () =>
    setSound((s) => {
      localStorage.setItem("sound", s ? "off" : "on");
      return !s;
    });

  return <ToyCtx.Provider value={{ palette, cyclePalette, sound, toggleSound, blip }}>{children}</ToyCtx.Provider>;
}

export function useToybox() {
  const c = useContext(ToyCtx);
  if (!c) throw new Error("useToybox outside provider");
  return c;
}
