import { describe, it, expect } from "vitest";
import { stationSubtitle } from "./stationSubtitle";

describe("stationSubtitle", () => {
  it("joins frequency, location and genre", () => {
    expect(
      stationSubtitle({ id: "1", name: "X", frequency: "98.3", city: "Awka", state: "Anambra", genre: "Talk" })
    ).toBe("98.3 FM · Awka, Anambra · Talk");
  });
  it("skips whatever is missing", () => {
    expect(stationSubtitle({ id: "1", name: "X", state: "Rivers" })).toBe("Rivers");
    expect(stationSubtitle({ id: "1", name: "X" })).toBe("");
  });
});