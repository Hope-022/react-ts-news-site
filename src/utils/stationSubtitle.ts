import type { RadioStation } from "../types/radioStation";

export function stationSubtitle(station: RadioStation): string {
  const location = [station.city, station.state].filter(Boolean).join(", ");
  return [station.frequency ? `${station.frequency} FM` : "", location, station.genre ?? ""]
    .filter(Boolean)
    .join(" · ");
}