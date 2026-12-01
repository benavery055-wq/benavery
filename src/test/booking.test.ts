import { describe, expect, it } from "vitest";
import { isBookableDay, openSlots } from "@/lib/booking";

// Monday 7 Dec 2026 as "today"
const today = new Date(2026, 11, 7);

describe("booking availability", () => {
  it("does not allow booking today or in the past", () => {
    expect(isBookableDay(new Date(2026, 11, 7), today)).toBe(false);
    expect(isBookableDay(new Date(2026, 11, 4), today)).toBe(false);
  });
  it("allows weekdays from tomorrow", () => {
    expect(isBookableDay(new Date(2026, 11, 8), today)).toBe(true);
  });
  it("blocks weekends", () => {
    expect(isBookableDay(new Date(2026, 11, 12), today)).toBe(false);
    expect(isBookableDay(new Date(2026, 11, 13), today)).toBe(false);
  });
  it("blocks more than 30 days ahead", () => {
    expect(isBookableDay(new Date(2027, 0, 8), today)).toBe(false);
  });
  it("hides slots that are already taken", () => {
    expect(openSlots(["10:00", "14:00"])).not.toContain("10:00");
    expect(openSlots(["10:00", "14:00"])).toContain("11:00");
  });
});
