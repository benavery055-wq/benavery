import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { Copy, Github, Linkedin, Send, Twitter } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { CONTACT_EMAIL } from "@/lib/portfolio-data";
import { SectionTitle } from "./SectionTitle";
import { useToybox } from "./toybox";

const TOPICS = ["Freelance project", "Full-time role", "Coffee chat", "Just saying hi"];
const schema = z.object({
  name: z.string().trim().min(1, "Add your name").max(100),
  email: z.string().trim().email("That email looks off").max(255),
  topic: z.string().max(40),
  message: z.string().trim().min(1, "Write a message").max(2000, "Keep it under 2000 characters"),
});

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", topic: TOPICS[0]!, message: "" });
  const [sent, setSent] = useState(false);
  const { blip } = useToybox();

  const send = useMutation({
    mutationFn: async () => {
      const p = schema.parse(form);
      const { error } = await supabase.from("contact_messages").insert(p);
      if (error) throw new Error("Could not send. Try again.");
    },
    onSuccess: () => {
      setSent(true);
      blip(1100);
      toast.success("Message sent! Ben will get back to you soon.");
    },
    onError: (e) => toast.error(e instanceof z.ZodError ? (e.issues[0]?.message ?? "Check the form") : e.message),
  });

  return (
    <section id="contact" className="border-t-2 border-border bg-secondary px-4 py-24 text-secondary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <div>
          <SectionTitle kicker="Say hello" title="Let's make something fun." sub="Got a project, a role, or a weird idea? Send it over." />
          <button
            type="button"
            onClick={() => {
              void navigator.clipboard.writeText(CONTACT_EMAIL);
              toast.success("Email copied!");
              blip(980);
            }}
            className="pop pop-hover inline-flex items-center gap-2 rounded-full bg-card px-5 py-3 font-bold text-foreground"
          >
            <Copy className="size-4" /> {CONTACT_EMAIL}
          </button>
          <div className="mt-6 flex gap-3">
            {[
              [Github, "GitHub", "https://github.com"],
              [Linkedin, "LinkedIn", "https://linkedin.com"],
              [Twitter, "X", "https://x.com"],
            ].map(([Icon, label, href]) => {
              const I = Icon as typeof Github;
              return (
                <a key={label as string} href={href as string} target="_blank" rel="noreferrer" aria-label={label as string} className="pop pop-hover grid size-12 place-items-center rounded-full bg-card text-foreground">
                  <I className="size-5" />
                </a>
              );
            })}
          </div>
        </div>
        {sent ? (
          <div className="pop-lg grid place-items-center rounded-3xl bg-card p-10 text-center text-foreground">
            <div>
              <p className="text-6xl">💌</p>
              <h3 className="mt-4 text-3xl font-extrabold">Message sent!</h3>
              <p className="mt-2 text-muted-foreground">Thanks, {form.name.split(" ")[0]}. Ben will reply to {form.email}.</p>
              <button type="button" onClick={() => { setSent(false); setForm({ name: "", email: "", topic: TOPICS[0]!, message: "" }); }} className="pop pop-hover mt-6 rounded-full bg-secondary px-5 py-2 font-bold text-secondary-foreground">
                Send another
              </button>
            </div>
          </div>
        ) : (
          <form className="pop-lg space-y-4 rounded-3xl bg-card p-6 text-foreground" onSubmit={(e) => { e.preventDefault(); send.mutate(); }}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="text-sm font-bold">Name</span><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} className="pop mt-1 w-full rounded-xl bg-background px-3 py-2" /></label>
              <label className="block"><span className="text-sm font-bold">Email</span><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} maxLength={255} className="pop mt-1 w-full rounded-xl bg-background px-3 py-2" /></label>
            </div>
            <fieldset>
              <legend className="text-sm font-bold">Topic</legend>
              <div className="mt-1 flex flex-wrap gap-2">
                {TOPICS.map((t) => (
                  <button key={t} type="button" aria-pressed={form.topic === t} onClick={() => setForm({ ...form, topic: t })} className={`rounded-full border-2 border-border px-3 py-1 text-sm font-bold ${form.topic === t ? "bg-primary text-primary-foreground" : "bg-background"}`}>
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="block"><span className="text-sm font-bold">Message</span><textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} maxLength={2000} rows={5} className="pop mt-1 w-full rounded-xl bg-background px-3 py-2" /></label>
            <button type="submit" disabled={send.isPending} className="pop pop-hover inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-bold text-primary-foreground disabled:opacity-60">
              <Send className="size-4" /> {send.isPending ? "Sending…" : "Send message"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
