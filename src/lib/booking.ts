export const MEETING_TYPES = [
  { id: "coffee", label: "Quick coffee chat", minutes: 15, emoji: "☕" },
  { id: "deep-dive", label: "Project deep dive", minutes: 30, emoji: "🧠" },
  { id: "freelance", label: "Freelance inquiry", minutes: 30, emoji: "🤝" },
] as const;

export type MeetingType = (typeof MEETING_TYPES)[number]["id"];

export const DAILY_SLOTS = ["10:00", "11:00", "13:00", "14:00", "15:00", "16:30"] as const;

/** Bookable days: weekdays only, from tomorrow up to 30 days ahead. */
export function isBookableDay(day: Date, today: Date = new Date()): boolean {
  const d = new Date(day.getFullYear(), day.getMonth(), day.getDate());
  const t = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const diff = Math.round((d.getTime() - t.getTime()) / 86_400_000);
  const weekday = d.getDay();
  return diff >= 1 && diff <= 30 && weekday !== 0 && weekday !== 6;
}

export function openSlots(taken: readonly string[]): string[] {
  return DAILY_SLOTS.filter((s) => !taken.includes(s));
}

export function toIsoDate(d: Date): string {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}
