import { describe, it, expect } from "vitest";
import { readStationCache, writeStationCache } from "./stationCache";

const stations = [{ id: "rb-1", name: "One FM", streamUrl: "https://x.test/1" }];

describe("stationCache", () => {
  it("returns nothing when nothing has been saved", () => {
    expect(readStationCache()).toBeNull();
  });

  it("saves a list and reads it back", () => {
    writeStationCache(stations, 1000);
    expect(readStationCache(1000)).toEqual({ savedAt: 1000, stations });
  });

  it("ignores a cache older than a week", () => {
    writeStationCache(stations, 0);
    expect(readStationCache(8 * 24 * 60 * 60 * 1000)).toBeNull();
  });

  it("ignores corrupted or wrongly shaped data", () => {
    localStorage.setItem("naija-wire:stations-cache", "not json");
    expect(readStationCache()).toBeNull();
    localStorage.setItem("naija-wire:stations-cache", JSON.stringify({ savedAt: "x", stations: 5 }));
    expect(readStationCache()).toBeNull();
  });

  it("drops entries that are not stations", () => {
    localStorage.setItem(
      "naija-wire:stations-cache",
      JSON.stringify({ savedAt: 1000, stations: [stations[0], { nope: true }, null] })
    );
    expect(readStationCache(1000)?.stations).toEqual(stations);
  });
});