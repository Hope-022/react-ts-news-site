import type { RadioStation } from "../../types/radioStation";
import { extractFrequency } from "../../utils/frequency";
import { normaliseState } from "../../utils/nigeria";

const DISCOVERY_URL = "https://all.api.radio-browser.info/json/servers";
const FALLBACK_SERVERS = ["https://de1.api.radio-browser.info"];
const MAX_SERVERS = 3;
const LIMIT = 400;
const DISCOVERY_TIMEOUT_MS = 3000;
const HEDGE_DELAY_MS = 2000;
const OVERALL_TIMEOUT_MS = 12000;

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

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export async function discoverServers(): Promise<string[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), DISCOVERY_TIMEOUT_MS);
  try {
    const response = await fetch(DISCOVERY_URL, { signal: controller.signal });
    if (!response.ok) throw new Error(`Server list responded with ${response.status}`);
    const list = (await response.json()) as { name?: string }[];
    const servers = [
      ...new Set(
        list
          .map((item) => item.name)
          .filter((name): name is string => Boolean(name))
          .map((name) => `https://${name}`)
      ),
    ];
    return servers.length > 0 ? servers : FALLBACK_SERVERS;
  } catch {
    return FALLBACK_SERVERS;
  } finally {
    clearTimeout(timer);
  }
}

async function requestStations(server: string, signal: AbortSignal): Promise<RawStation[]> {
  const url = `${server}/json/stations/bycountrycodeexact/NG?hidebroken=true&order=votes&reverse=true&limit=${LIMIT}`;
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Radio Browser responded with ${response.status}`);
  return (await response.json()) as RawStation[];
}

function raceServers(servers: string[], signal: AbortSignal): Promise<RawStation[]> {
  return new Promise<RawStation[]>((resolve, reject) => {
    if (servers.length === 0) {
      reject(new Error("No radio servers to try"));
      return;
    }

    let started = 0;
    let failed = 0;
    let hedgeTimer: ReturnType<typeof setTimeout> | undefined;

    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(hedgeTimer);
        reject(new Error("Radio request timed out"));
      },
      { once: true }
    );

    function startNext() {
      clearTimeout(hedgeTimer);
      if (started >= servers.length || signal.aborted) return;
      const server = servers[started];
      started += 1;

      requestStations(server, signal).then(
        (stations) => {
          clearTimeout(hedgeTimer);
          resolve(stations);
        },
        () => {
          failed += 1;
          if (failed >= servers.length) {
            clearTimeout(hedgeTimer);
            reject(new Error("Every radio server failed"));
          } else {
            startNext();
          }
        }
      );

      if (started < servers.length) {
        hedgeTimer = setTimeout(startNext, HEDGE_DELAY_MS);
      }
    }

    startNext();
  });
}

export async function fetchRawStations(servers?: string[]): Promise<RawStation[]> {
  const candidates = servers ?? shuffle(await discoverServers()).slice(0, MAX_SERVERS);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), OVERALL_TIMEOUT_MS);
  try {
    return await raceServers(candidates, controller.signal);
  } finally {
    clearTimeout(timer);
    controller.abort();
  }
}

export async function fetchDirectoryStations(featured: RadioStation[] = []): Promise<RadioStation[]> {
  return cleanStations(await fetchRawStations(), featured);
}