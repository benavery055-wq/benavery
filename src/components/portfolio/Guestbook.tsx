import { useState } from "react";
import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { BG, type Swatch } from "./colors";
import { SectionTitle } from "./SectionTitle";
import { useToybox } from "./toybox";

export const guestbookQuery = queryOptions({
  queryKey: ["guestbook"],
  queryFn: async () => {
    const { data, error } = await supabase
      .from("guestbook_entries")
      .select("id,name,emoji,color,message,created_at")
      .order("created_at", { ascending: false })
      .limit(30);
    if (error) throw new Error("Could not load the guestbook");
    return data;
  },
});

const EMOJIS = ["👋", "🎉", "🌈", "🔥", "💖", "🚀", "🍕", "🦄"];
const SWATCHES: Swatch[] = ["sun", "berry", "mint", "sky", "grape"];
const schema = z.object({
  name: z.string().trim().min(1, "Add your name").max(40, "Keep the name under 40 characters"),
  message: z.string().trim().min(1, "Write a little note").max(200, "Keep it under 200 characters"),
});

export function Guestbook() {
  const { data } = useSuspenseQuery(guestbookQuery);
  const qc = useQueryClient();
  const { blip } = useToybox();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [emoji, setEmoji] = useState("👋");
  const [color, setColor] = useState<Swatch>("sun");

  const sign = useMutation({
    mutationFn: async () => {
      const parsed = schema.parse({ name, message });
      const { error } = await supabase.from("guestbook_entries").insert({ ...parsed, emoji, color });
      if (error) throw new Error("Could not save your note");
    },
    onSuccess: () => {
      setName("");
      setMessage("");
      blip(1040);
      toast.success("Thanks for signing! ✨");
      qc.invalidateQueries({ queryKey: ["guestbook"] });
    },
    onError: (e) => toast.error(e instanceof z.ZodError ? (e.issues[0]?.message ?? "Check your note") : e.message),
  });

  return (
    <section id="guestbook" className="dotted-bg border-y-2 border-border px-4 py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionTitle kicker="Guestbook" title="Leave a stamp." sub="Say hi, drop an emoji, make the wall a little louder." />
          <form
            className="pop-lg space-y-4 rounded-3xl bg-card p-6"
            onSubmit={(e) => {
              e.preventDefault();
              sign.mutate();
            }}
          >
            <label className="block">
              <span className="text-sm font-bold">Your name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} className="pop mt-1 w-full rounded-xl bg-background px-3 py-2" />
            </label>
            <label className="block">
              <span className="text-sm font-bold">Your note</span>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={200} rows={3} className="pop mt-1 w-full rounded-xl bg-background px-3 py-2" />
            </label>
            <fieldset>
              <legend className="text-sm font-bold">Stamp</legend>
              <div className="mt-1 flex flex-wrap gap-2">
                {EMOJIS.map((em) => (
                  <button key={em} type="button" aria-label={`Stamp ${em}`} aria-pressed={emoji === em} onClick={() => setEmoji(em)} className={`grid size-10 place-items-center rounded-xl border-2 border-border text-xl ${emoji === em ? "bg-secondary" : "bg-background"}`}>
                    {em}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-sm font-bold">Note color</legend>
              <div className="mt-1 flex gap-2">
                {SWATCHES.map((s) => (
                  <button key={s} type="button" aria-label={`Color ${s}`} aria-pressed={color === s} onClick={() => setColor(s)} className={`size-9 rounded-full border-2 border-border ${BG[s]} ${color === s ? "ring-3 ring-ring ring-offset-2" : ""}`} />
                ))}
              </div>
            </fieldset>
            <button type="submit" disabled={sign.isPending} className="pop pop-hover w-full rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground disabled:opacity-60">
              {sign.isPending ? "Stamping…" : "Sign the guestbook"}
            </button>
          </form>
        </div>
        <ul className="grid content-start gap-4 sm:grid-cols-2" aria-label="Guestbook notes">
          {data.length === 0 ? <li className="pop rounded-2xl bg-card p-6 font-semibold">Be the first to sign! 🖊️</li> : null}
          {data.map((g, i) => (
            <li key={g.id} className={`pop ${BG[(g.color as Swatch) in BG ? (g.color as Swatch) : "sun"]} rounded-2xl p-4 text-ink ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
                <span className="text-3xl">{g.emoji}</span>
                <p className="truncate font-display font-extrabold">{g.name}</p>
              </div>
              <p className="mt-2 break-words">{g.message}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
