import type { RadioStation } from "../../types/radioStation";
import { extractFrequency } from "../../utils/frequency";
import { normaliseState } from "../../utils/nigeria";

const SERVERS = [
  "https://de1.api.radio-browser.info",
  "https://de2.api.radio-browser.info",
  "https://fi1.api.radio-browser.info",
];
const LIMIT = 400;
const TIMEOUT_MS = 8000;

export interface RawStation {
  stationuuid: string;
  name: string;
  url_resolved?: string;
  state?: string;
  tags?: string;
  homepage?: string;
}

const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const nameKey = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

export function mapStation(raw: RawStation): RadioStation | null {
  const name = raw.name?.trim();
  const streamUrl = raw.url_resolved?.trim();
  if (!name || !streamUrl || !streamUrl.startsWith("https://")) return null;

  const tags = (raw.tags ?? "").split(",").map((t) => t.trim()).filter(Boolean);
  return {
    id: `rb-${raw.stationuuid}`,
    name,
    frequency: extractFrequency(name),
    state: normaliseState(raw.state) || undefined,
    genre: tags.slice(0, 2).map(capitalise).join(", ") || undefined,
    streamUrl,
    homepage: raw.homepage || undefined,
  };
}

export function cleanStations(raw: RawStation[], featured: RadioStation[] = []): RadioStation[] {
  const seen = new Set(featured.map((s) => nameKey(s.name)));
  const result: RadioStation[] = [];
  for (const item of raw) {
    const station = mapStation(item);
    if (!station) continue;
    const key = nameKey(station.name) || station.id;
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(station);
  }
  return result;
}

export async function fetchRawStations(): Promise<RawStation[]> {
  let lastError: unknown = new Error("No radio server available");
  for (const server of SERVERS) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const url = `${server}/json/stations/bycountrycodeexact/NG?hidebroken=true&order=votes&reverse=true&limit=${LIMIT}`;
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error(`Radio Browser responded with ${response.status}`);
      return (await response.json()) as RawStation[];
    } catch (error) {
      lastError = error;
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}

export async function fetchDirectoryStations(featured: RadioStation[] = []): Promise<RadioStation[]> {
  return cleanStations(await fetchRawStations(), featured);
}