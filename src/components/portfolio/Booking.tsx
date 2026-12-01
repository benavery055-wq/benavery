import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { CalendarCheck } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { supabase } from "@/integrations/supabase/client";
import { MEETING_TYPES, isBookableDay, openSlots, toIsoDate, type MeetingType } from "@/lib/booking";
import { SectionTitle } from "./SectionTitle";
import { useToybox } from "./toybox";

const schema = z.object({
  name: z.string().trim().min(1, "Add your name").max(100),
  email: z.string().trim().email("That email looks off").max(255),
  note: z.string().trim().max(1000),
});

export function Booking() {
  const [type, setType] = useState<MeetingType>("coffee");
  const [day, setDay] = useState<Date | undefined>();
  const [slot, setSlot] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", note: "" });
  const [done, setDone] = useState<string | null>(null);
  const qc = useQueryClient();
  const { blip } = useToybox();
  const iso = day ? toIsoDate(day) : null;

  const taken = useQuery({
    queryKey: ["taken-slots", iso],
    enabled: !!iso,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_taken_slots", { _date: iso! });
      if (error) throw new Error("Could not load times");
      return (data ?? []) as string[];
    },
  });

  const book = useMutation({
    mutationFn: async () => {
      if (!iso || !slot) throw new Error("Pick a day and a time first");
      const p = schema.parse(form);
      const { error } = await supabase.from("bookings").insert({
        name: p.name,
        email: p.email,
        note: p.note || null,
        meeting_type: type,
        booking_date: iso,
        slot,
      });
      if (error) throw new Error(error.code === "23505" ? "That time was just taken. Pick another!" : "Could not book. Try again.");
    },
    onSuccess: () => {
      const m = MEETING_TYPES.find((t) => t.id === type);
      setDone(`${m?.label} on ${day?.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })} at ${slot} (Lisbon time)`);
      blip(1200);
      qc.invalidateQueries({ queryKey: ["taken-slots", iso] });
    },
    onError: (e) => {
      toast.error(e instanceof z.ZodError ? (e.issues[0]?.message ?? "Check the form") : e.message);
      qc.invalidateQueries({ queryKey: ["taken-slots", iso] });
    },
  });

  const slots = openSlots(taken.data ?? []);

  return (
    <section id="book" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="Book a chat" title="Grab a slot on my calendar." sub="Weekdays, Lisbon time. Pick a vibe, a day and a time." />
        {done ? (
          <div className="pop-lg mx-auto max-w-xl rounded-3xl bg-accent p-10 text-center text-accent-foreground">
            <CalendarCheck className="mx-auto size-12" />
            <h3 className="mt-4 text-3xl font-extrabold">You're booked!</h3>
            <p className="mt-2 text-lg">{done}</p>
            <button type="button" onClick={() => { setDone(null); setSlot(null); setForm({ name: "", email: "", note: "" }); }} className="pop pop-hover mt-6 rounded-full bg-card px-5 py-2 font-bold text-foreground">
              Book another
            </button>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="pop rounded-3xl bg-card p-5">
              <h3 className="text-lg font-extrabold">1. Meeting type</h3>
              <div className="mt-3 space-y-2">
                {MEETING_TYPES.map((m) => (
                  <button key={m.id} type="button" aria-pressed={type === m.id} onClick={() => setType(m.id)} className={`pop pop-hover grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-2xl p-3 text-left ${type === m.id ? "bg-secondary text-secondary-foreground" : "bg-background"}`}>
                    <span className="text-2xl">{m.emoji}</span>
                    <span className="min-w-0 truncate font-bold">{m.label}</span>
                    <span className="text-sm font-semibold">{m.minutes}m</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="pop rounded-3xl bg-card p-5">
              <h3 className="text-lg font-extrabold">2. Day & time</h3>
              <Calendar mode="single" selected={day} onSelect={(d) => { setDay(d); setSlot(null); }} disabled={(d) => !isBookableDay(d)} className="mx-auto mt-2" />
              {iso ? (
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {taken.isLoading ? <p className="col-span-3 text-sm">Checking times…</p> : null}
                  {!taken.isLoading && slots.length === 0 ? <p className="col-span-3 text-sm">Fully booked. Try another day!</p> : null}
                  {slots.map((s) => (
                    <button key={s} type="button" aria-pressed={slot === s} onClick={() => setSlot(s)} className={`rounded-xl border-2 border-border py-2 text-sm font-bold ${slot === s ? "bg-primary text-primary-foreground" : "bg-background hover:bg-secondary"}`}>
                      {s}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-muted-foreground">Pick a weekday to see open times.</p>
              )}
            </div>
            <form className="pop rounded-3xl bg-card p-5" onSubmit={(e) => { e.preventDefault(); book.mutate(); }}>
              <h3 className="text-lg font-extrabold">3. Your details</h3>
              <div className="mt-3 space-y-3">
                <label className="block"><span className="text-sm font-bold">Name</span><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} className="pop mt-1 w-full rounded-xl bg-background px-3 py-2" /></label>
                <label className="block"><span className="text-sm font-bold">Email</span><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255} className="pop mt-1 w-full rounded-xl bg-background px-3 py-2" /></label>
                <label className="block"><span className="text-sm font-bold">What's on your mind? (optional)</span><textarea value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} maxLength={1000} rows={3} className="pop mt-1 w-full rounded-xl bg-background px-3 py-2" /></label>
                <button type="submit" disabled={book.isPending} className="pop pop-hover w-full rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground disabled:opacity-60">
                  {book.isPending ? "Booking…" : slot ? `Book ${slot}` : "Confirm booking"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
