import { describe, expect, it } from "vitest";
import { applications, metrics, modules, students } from "./mock";

describe("dashboard mock data", () => {
  it("covers major operating views", () => {
    expect(metrics.length).toBeGreaterThanOrEqual(4);
    expect(modules).toContain("Finance & Accounting");
    expect(modules).toContain("CBT & Examination");
  });

  it("includes admissions and student rows for table states", () => {
    expect(applications[0]).toHaveProperty("status");
    expect(students[0]).toHaveProperty("hifz");
  });
});
