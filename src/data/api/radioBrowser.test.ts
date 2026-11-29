import { describe, it, expect, vi } from "vitest";
import { cleanStations, fetchRawStations, mapStation } from "./radioBrowser";
import { rawStations } from "../../test/radioBrowserFixtures";

describe("mapStation", () => {
  it("maps the fields we use and tidies them", () => {
    expect(mapStation(rawStations[1])).toEqual({
      id: "rb-u2",
      name: "1Radio Ikwerre",
      frequency: undefined,
      state: "Rivers",
      genre: "Community",
      streamUrl: "https://example.com/ikwerre",
      homepage: undefined,
    });
  });

  it("pulls the frequency out of the name and joins two tags", () => {
    const station = mapStation(rawStations[0]);
    expect(station?.frequency).toBe("88.7");
    expect(station?.genre).toBe("Yoruba, Talk");
    expect(station?.state).toBeUndefined();
  });

  it("rejects insecure streams and records with no stream", () => {
    expect(mapStation(rawStations[4])).toBeNull();
    expect(mapStation({ stationuuid: "x", name: "No stream" })).toBeNull();
  });
});

describe("cleanStations", () => {
  it("removes unusable records and duplicates", () => {
    expect(cleanStations(rawStations).map((s) => s.name)).toEqual([
      "Agidigbo 88.7 FM",
      "1Radio Ikwerre",
      "Afrobeats Gospel Radio",
    ]);
  });

  it("drops a directory station that matches a featured one", () => {
    const featured = [{ id: "9", name: "Ogene 98.3 FM" }];
    const raw = [{ stationuuid: "x", name: "OGENE 98.3 fm", url_resolved: "https://example.com/x" }];
    expect(cleanStations(raw, featured)).toEqual([]);
  });
});

describe("fetchRawStations", () => {
  it("tries the next server when the first one fails", async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new Error("down"))
      .mockResolvedValueOnce({ ok: true, json: async () => rawStations });
    vi.stubGlobal("fetch", fetchMock);
    expect(await fetchRawStations()).toEqual(rawStations);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(String(fetchMock.mock.calls[1][0])).toContain("de2");
  });

  it("throws when every server fails", async () => {
    await expect(fetchRawStations()).rejects.toThrow();
  });
});