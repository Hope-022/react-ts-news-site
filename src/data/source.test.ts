import { describe, it, expect } from "vitest";
import { getInstantRadioStations, getRadioStations } from "./source";
import { stubRadioBrowser } from "../test/radioBrowserFixtures";
import { readStationCache, writeStationCache } from "./stationCache";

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

    it("saves the cleaned directory for the next visit", async () => {
    stubRadioBrowser();
    await getRadioStations();
    expect(readStationCache()?.stations.map((s) => s.name)).toEqual([
      "Agidigbo 88.7 FM",
      "1Radio Ikwerre",
      "Afrobeats Gospel Radio",
    ]);
  });

  it("falls back to the last saved copy when the network fails", async () => {
    writeStationCache([{ id: "rb-c1", name: "Cached FM", streamUrl: "https://x.test/c" }]);
    const stations = await getRadioStations();
    expect(stations.map((s) => s.name)).toEqual(["Ogene 98.3 FM", "Cached FM"]);
  });

  it("offers featured plus saved stations instantly", () => {
    writeStationCache([{ id: "rb-c1", name: "Cached FM", streamUrl: "https://x.test/c" }]);
    expect(getInstantRadioStations().map((s) => s.name)).toEqual(["Ogene 98.3 FM", "Cached FM"]);
  });
});