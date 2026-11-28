import { describe, expect, it } from "vitest";

import { classifyPageChange, nextScheduledAt, type CadenceDays } from "@/lib/monitoring-model";

const anchor = new Date("2026-11-28T12:00:00.000Z");

describe("source scan cadence", () => {
  it("schedules daily checks one day later", () => {
    expect(nextScheduledAt(anchor, 1 as CadenceDays).toISOString()).toBe("2026-11-29T12:00:00.000Z");
  });

  it("schedules three-day checks three days later", () => {
    expect(nextScheduledAt(anchor, 3 as CadenceDays).toISOString()).toBe("2026-12-01T12:00:00.000Z");
  });

  it("schedules weekly checks seven days later", () => {
    expect(nextScheduledAt(anchor, 7 as CadenceDays).toISOString()).toBe("2026-12-05T12:00:00.000Z");
  });

  it("schedules two-week checks fourteen days later", () => {
    expect(nextScheduledAt(anchor, 14 as CadenceDays).toISOString()).toBe("2026-12-12T12:00:00.000Z");
  });
});

describe("mapped page change detection", () => {
  it("marks a first-seen URL as a new page", () => {
    expect(classifyPageChange(null, "hash-one")).toBe("new_page");
  });

  it("marks a changed content hash as an updated article", () => {
    expect(classifyPageChange("before", "after")).toBe("updated_page");
  });

  it("does not create a dispatch when content is unchanged", () => {
    expect(classifyPageChange("same", "same")).toBeNull();
  });
});