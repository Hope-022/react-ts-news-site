import { describe, it, expect } from "vitest";
import { getRadioStations } from "./source";
import { stubRadioBrowser } from "../test/radioBrowserFixtures";

describe("getRadioStations", () => {
  it("returns featured stations first, then the cleaned directory", async () => {
    stubRadioBrowser();
    const stations = await getRadioStations();
    expect(stations[0].featured).toBe(true);
    expect(stations.map((s) => s.name)).toEqual([
      "Ogene 98.3 FM",
      "Agidigbo 88.7 FM",
      "1Radio Ikwerre",
      "Afrobeats Gospel Radio",
    ]);
  });

  it("falls back to the featured stations when the directory is unreachable", async () => {
    const stations = await getRadioStations();
    expect(stations.map((s) => s.name)).toEqual(["Ogene 98.3 FM"]);
  });
});