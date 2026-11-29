import { describe, it, expect } from "vitest";
import { normaliseState } from "./nigeria";

describe("normaliseState", () => {
  it("fixes capitalisation", () => {
    expect(normaliseState("RIVERS")).toBe("Rivers");
  });
  it("drops a trailing 'State'", () => {
    expect(normaliseState("Akwa Ibom State")).toBe("Akwa Ibom");
  });
  it("understands the Abuja aliases", () => {
    expect(normaliseState("Abuja")).toBe("FCT");
    expect(normaliseState("Federal Capital Territory")).toBe("FCT");
  });
  it("returns an empty string for blank or unknown values", () => {
    expect(normaliseState("")).toBe("");
    expect(normaliseState(undefined)).toBe("");
    expect(normaliseState("Narnia")).toBe("");
  });
});