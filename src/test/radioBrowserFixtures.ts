import { vi } from "vitest";
import type { RawStation } from "../data/api/radioBrowser";

export const rawStations: RawStation[] = [
  { stationuuid: "u1", name: "Agidigbo 88.7 FM", url_resolved: "https://example.com/agidigbo", state: "", tags: "yoruba,talk" },
  { stationuuid: "u2", name: "1Radio Ikwerre", url_resolved: "https://example.com/ikwerre", state: "RIVERS", tags: "community" },
  { stationuuid: "u3", name: "Afrobeats Gospel Radio", url_resolved: "https://example.com/gospel", state: "Akwa Ibom State", tags: "gospel,afrobeats" },
  { stationuuid: "u4", name: "Afrobeats Gospel Radio", url_resolved: "https://example.com/gospel2", state: "Akwa Ibom State", tags: "gospel" },
  { stationuuid: "u5", name: "Adamimogo FM", url_resolved: "http://example.com/insecure", state: "" },
];

export function stubRadioBrowser(stations: RawStation[] = rawStations) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({ ok: true, json: async () => stations })
  );
}