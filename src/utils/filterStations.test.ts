import { describe, it, expect } from "vitest";
import { filterStations } from "./filterStations";
import type { RadioStation } from "../types/radioStation";

const stations: RadioStation[] = [
  { id: "1", name: "Alpha FM", frequency: "94.1", state: "Lagos", genre: "Talk" },
  { id: "2", name: "Beta Radio", state: "Rivers", genre: "Gospel" },
];

describe("filterStations", () => {
  it("returns everything for a blank query", () => {
    expect(filterStations(stations, "  ")).toHaveLength(2);
  });
  it("matches name, frequency, state and genre", () => {
    expect(filterStations(stations, "alpha")).toHaveLength(1);
    expect(filterStations(stations, "94.1")).toHaveLength(1);
    expect(filterStations(stations, "rivers")).toHaveLength(1);
    expect(filterStations(stations, "gospel")).toHaveLength(1);
  });
  it("returns nothing when nothing matches", () => {
    expect(filterStations(stations, "zzzz")).toEqual([]);
  });
});