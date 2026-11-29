import type { RadioStation } from "../types/radioStation";
import { matchesTerms } from "./matchesTerms";

export function filterStations(stations: RadioStation[], query: string): RadioStation[] {
  if (!query.trim()) return stations;
  return stations.filter((s) => {
    const frequencyText = s.frequency ? `${s.frequency} ${s.frequency} FM` : "";
    const text = [s.name, frequencyText, s.city, s.state, s.genre].filter(Boolean).join(" ");
    return matchesTerms(text, query);
  });
}