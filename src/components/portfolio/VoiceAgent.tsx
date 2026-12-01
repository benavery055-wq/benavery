import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { Mic, MicOff, Send, Volume2, VolumeX, X } from "lucide-react";
import { askAgent } from "@/lib/agent.functions";

type Msg = { role: "user" | "assistant"; content: string };

type SpeechRec = {
  lang: string;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};

const SUGGESTIONS = ["What does Ben do?", "Is he available for freelance?", "Tell me about Loopline"];

export function VoiceAgent({ open, setOpen }: { open: boolean; setOpen: (o: boolean) => void }) {
  const ask = useServerFn(askAgent);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "assistant", content: "Hey! I'm Ben's AI twin. Ask me anything about his work, skills or availability." },
  ]);
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [micSupported, setMicSupported] = useState(false);
  const recRef = useRef<SpeechRec | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = window as unknown as { SpeechRecognition?: new () => SpeechRec; webkitSpeechRecognition?: new () => SpeechRec };
    setMicSupported(!!(w.SpeechRecognition ?? w.webkitSpeechRecognition));
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  useEffect(() => {
    if (!open) {
      window.speechSynthesis?.cancel();
      recRef.current?.stop();
    }
  }, [open]);

  const speak = (t: string) => {
    if (!voiceOn || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t);
    u.rate = 1.05;
    u.pitch = 1.1;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
  };

  const chat = useMutation({
    mutationFn: (history: Msg[]) => ask({ data: { messages: history.slice(-12) } }),
    onSuccess: (res) => {
      const reply = res.error ?? res.reply;
      setMsgs((m) => [...m, { role: "assistant", content: reply }]);
      if (!res.error) speak(reply);
    },
    onError: () => setMsgs((m) => [...m, { role: "assistant", content: "Oops, I couldn't answer that. Try again?" }]),
  });

  const send = (q: string) => {
    const clean = q.trim().slice(0, 1000);
    if (!clean || chat.isPending) return;
    const history: Msg[] = [...msgs, { role: "user", content: clean }];
    setMsgs(history);
    setText("");
    chat.mutate(history.filter((_, i) => i > 0));
  };

  const toggleMic = () => {
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const w = window as unknown as { SpeechRecognition?: new () => SpeechRec; webkitSpeechRecognition?: new () => SpeechRec };
    const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!Ctor) return;
    window.speechSynthesis?.cancel();
    const rec = new Ctor();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.onresult = (e) => {
      const said = e.results[0]?.[0]?.transcript ?? "";
      if (said) send(said);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  };

  const active = listening || speaking || chat.isPending;

  return (
    <>
      {!open ? (
        <button type="button" onClick={() => setOpen(true)} aria-label="Talk to Ben's AI twin" className="pop-lg pop-hover fixed bottom-5 right-5 z-50 grid size-16 place-items-center rounded-full bg-primary text-3xl text-primary-foreground">
          <span className="animate-wobble">🎙️</span>
        </button>
      ) : null}
      {open ? (
        <div role="dialog" aria-label="Ben's AI twin" className="pop-lg fixed inset-x-3 bottom-3 z-50 flex max-h-[80vh] flex-col overflow-hidden rounded-3xl bg-card sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[380px]">
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b-2 border-border bg-primary p-4 text-primary-foreground">
            <div className={`pop grid size-12 place-items-center rounded-full bg-secondary text-2xl ${active ? "animate-wobble" : ""}`}>🤖</div>
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-extrabold">Ben's AI twin</p>
              <p className="text-xs font-semibold opacity-90">{listening ? "Listening…" : chat.isPending ? "Thinking…" : speaking ? "Speaking…" : "Ask by voice or text"}</p>
            </div>
            <div className="flex gap-1">
              <button type="button" onClick={() => { setVoiceOn((v) => !v); window.speechSynthesis?.cancel(); }} aria-label={voiceOn ? "Mute voice replies" : "Turn on voice replies"} className="rounded-full p-2 hover:bg-primary-foreground/20">
                {voiceOn ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
              </button>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close AI twin" className="rounded-full p-2 hover:bg-primary-foreground/20">
                <X className="size-4" />
              </button>
            </div>
          </div>
          <div className="flex h-10 items-end justify-center gap-1 bg-muted px-4 py-2" aria-hidden="true">
            {Array.from({ length: 28 }).map((_, i) => (
              <span key={i} className={`w-1.5 rounded-full bg-primary ${active ? "animate-bar" : ""}`} style={{ height: active ? "100%" : "20%", animationDelay: `${(i % 7) * 0.1}s` }} />
            ))}
          </div>
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`max-w-[85%] rounded-2xl border-2 border-border px-3 py-2 text-sm ${m.role === "user" ? "ml-auto bg-secondary text-secondary-foreground" : "bg-background"}`}>
                {m.content}
              </div>
            ))}
            {msgs.length === 1 ? (
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => send(s)} className="rounded-full border-2 border-border bg-accent px-3 py-1 text-xs font-bold text-accent-foreground">
                    {s}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
          <form className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-2 border-t-2 border-border p-3" onSubmit={(e) => { e.preventDefault(); send(text); }}>
            <button type="button" onClick={toggleMic} disabled={!micSupported} aria-label={listening ? "Stop listening" : "Speak your question"} title={micSupported ? "" : "Voice input isn't supported in this browser"} className={`pop grid size-10 place-items-center rounded-full disabled:opacity-40 ${listening ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>
              {listening ? <MicOff className="size-4" /> : <Mic className="size-4" />}
            </button>
            <input value={text} onChange={(e) => setText(e.target.value)} maxLength={1000} placeholder="Type a question…" aria-label="Your question" className="min-w-0 rounded-full border-2 border-border bg-background px-4" />
            <button type="submit" disabled={chat.isPending || !text.trim()} aria-label="Send question" className="pop grid size-10 place-items-center rounded-full bg-primary text-primary-foreground disabled:opacity-50">
              <Send className="size-4" />
            </button>
          </form>
        </div>
      ) : null}
    </>
  );
}
