import { useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { CATEGORIES, PROJECTS, SKILLS, type Category, type Project } from "@/lib/portfolio-data";
import { BG } from "./colors";
import { SectionTitle } from "./SectionTitle";
import { useToybox } from "./toybox";

export function Projects() {
  const [cat, setCat] = useState<Category | "all">("all");
  const [tag, setTag] = useState<string | null>(null);
  const [open, setOpen] = useState<Project | null>(null);
  const { blip } = useToybox();

  const list = PROJECTS.filter((p) => (cat === "all" || p.category === cat) && (!tag || p.tags.includes(tag)));

  return (
    <section id="work" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="The work" title="A bit of everything." sub="Code, design, experiments and writing. Filter by type, or tap a skill sticker." />

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={cat === c.id}
              onClick={() => {
                setCat(c.id);
                blip(600);
              }}
              className={`pop pop-hover rounded-full px-4 py-2 text-sm font-bold ${cat === c.id ? "bg-foreground text-background" : "bg-card"}`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by skill">
          {SKILLS.map((s, i) => (
            <button
              key={s.name}
              type="button"
              aria-pressed={tag === s.tag}
              onClick={() => {
                setTag((t) => (t === s.tag ? null : s.tag));
                blip(900);
              }}
              style={{ rotate: `${((i * 37) % 9) - 4}deg` }}
              className={`pop pop-hover rounded-lg px-3 py-1 text-xs font-bold uppercase tracking-wide ${tag === s.tag ? "bg-primary text-primary-foreground" : (["bg-sun", "bg-mint", "bg-sky", "bg-berry", "bg-grape"][i % 5] ?? "bg-sun") + " text-foreground"}`}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <button
              type="button"
              key={p.id}
              onClick={() => {
                setOpen(p);
                blip(700);
              }}
              className={`pop pop-hover group flex flex-col overflow-hidden rounded-3xl bg-card text-left ${i % 3 === 1 ? "lg:translate-y-6" : ""}`}
            >
              <div className={`${BG[p.color]} grid h-44 place-items-center border-b-2 border-border text-7xl text-ink`}>
                <span className="transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12">{p.emoji}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <span>{CATEGORIES.find((c) => c.id === p.category)?.label}</span>
                  <span>{p.year}</span>
                </div>
                <h3 className="mt-2 text-2xl font-extrabold">{p.title}</h3>
                <p className="mt-1 text-muted-foreground">{p.blurb}</p>
              </div>
            </button>
          ))}
          {list.length === 0 ? (
            <p className="pop col-span-full rounded-2xl bg-card p-8 text-center font-semibold">
              Nothing matches that combo yet. Try another sticker! 🎈
            </p>
          ) : null}
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="pop-lg max-w-lg rounded-3xl border-2 bg-card p-0 [&>button]:hidden">
          {open ? (
            <>
              <div className={`${BG[open.color]} relative grid h-40 place-items-center rounded-t-3xl border-b-2 border-border text-7xl text-ink`}>
                {open.emoji}
                <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="pop absolute right-3 top-3 rounded-full bg-card p-1.5 text-foreground">
                  <X className="size-4" />
                </button>
              </div>
              <div className="p-6">
                <DialogTitle className="font-display text-3xl font-extrabold">{open.title}</DialogTitle>
                <DialogDescription className="mt-3 text-base text-foreground">{open.story}</DialogDescription>
                <div className="mt-4 flex flex-wrap gap-2">
                  {open.tags.map((t) => (
                    <span key={t} className="rounded-full border-2 border-border bg-muted px-3 py-0.5 text-xs font-bold">
                      {t}
                    </span>
                  ))}
                </div>
                {open.link ? (
                  <a href={open.link} target="_blank" rel="noreferrer" className="pop pop-hover mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-bold text-primary-foreground">
                    Visit project <ExternalLink className="size-4" />
                  </a>
                ) : null}
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
