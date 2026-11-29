import { describe, it, expect } from "vitest";
import { extractFrequency } from "./frequency";

describe("extractFrequency", () => {
  it("finds a frequency written before FM", () => {
    expect(extractFrequency("Agidigbo 88.7 FM")).toBe("88.7");
  });
  it("finds a frequency written after FM", () => {
    expect(extractFrequency("Lagos FM 101.5")).toBe("101.5");
  });
  it("ignores names with no frequency", () => {
    expect(extractFrequency("Radio 2000")).toBeUndefined();
  });
  it("needs FM or MHz in the name", () => {
    expect(extractFrequency("Hits 99.9")).toBeUndefined();
  });
  it("rejects numbers outside the FM band", () => {
    expect(extractFrequency("Big FM 150.5")).toBeUndefined();
  });
});