import { afterEach, describe, it, expect, vi } from "vitest";
import {
  cleanStations,
  discoverServers,
  fetchRawStations,
  mapStation,
} from "./radioBrowser";
import { rawStations } from "../../test/radioBrowserFixtures";

const ok = (data: unknown) => () => Promise.resolve({ ok: true, json: async () => data });

function stubByHost(handlers: Record<string, () => unknown>) {
  vi.stubGlobal(
    "fetch",
    vi.fn((url: string | URL | Request) => {
      const handler = handlers[new URL(String(url)).hostname];
      return handler ? handler() : Promise.reject(new Error("no stub for this host"));
    })
  );
}

afterEach(() => {
  vi.useRealTimers();
});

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

describe("discoverServers", () => {
  it("uses the server names the directory reports", async () => {
    stubByHost({
      "all.api.radio-browser.info": ok([
        { name: "a.api.radio-browser.info" },
        { name: "b.api.radio-browser.info" },
      ]),
    });
    expect(await discoverServers()).toEqual([
      "https://a.api.radio-browser.info",
      "https://b.api.radio-browser.info",
    ]);
  });

  it("falls back to a known server when the lookup fails", async () => {
    expect(await discoverServers()).toEqual(["https://de1.api.radio-browser.info"]);
  });
});

describe("fetchRawStations", () => {
  it("returns the stations from a working server", async () => {
    stubByHost({ "good.test": ok(rawStations) });
    expect(await fetchRawStations(["https://good.test"])).toEqual(rawStations);
  });

  it("moves straight on to the next server when one fails", async () => {
    stubByHost({
      "bad.test": () => Promise.reject(new Error("down")),
      "good.test": ok(rawStations),
    });
    expect(await fetchRawStations(["https://bad.test", "https://good.test"])).toEqual(rawStations);
  });

  it("starts the next server after two seconds if the first is just slow", async () => {
    vi.useFakeTimers();
    stubByHost({
      "slow.test": () => new Promise(() => {}),
      "good.test": ok(rawStations),
    });
    const result = fetchRawStations(["https://slow.test", "https://good.test"]);
    await vi.advanceTimersByTimeAsync(2100);
    expect(await result).toEqual(rawStations);
  });

  it("throws when every server fails", async () => {
    await expect(fetchRawStations(["https://a.test", "https://b.test"])).rejects.toThrow();
  });
});