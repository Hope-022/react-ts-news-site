import type { RadioStation } from "../types/radioStation";

const STORAGE_KEY = "naija-wire:stations-cache";
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

interface StationCache {
  savedAt: number;
  stations: RadioStation[];
}

export function readStationCache(now = Date.now()): StationCache | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return null;
    const { savedAt, stations } = parsed as { savedAt?: unknown; stations?: unknown };
    if (typeof savedAt !== "number" || !Array.isArray(stations)) return null;
    if (now - savedAt > MAX_AGE_MS) return null;
    const valid = stations.filter(
      (s): s is RadioStation =>
        typeof s === "object" &&
        s !== null &&
        typeof (s as RadioStation).id === "string" &&
        typeof (s as RadioStation).name === "string"
    );
    return { savedAt, stations: valid };
  } catch {
    return null;
  }
}

export function writeStationCache(stations: RadioStation[], now = Date.now()): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ savedAt: now, stations }));
  } catch {
    // storage can be full or blocked; the next visit just starts fresh
  }
}