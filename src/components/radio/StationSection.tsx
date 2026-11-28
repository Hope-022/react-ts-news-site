import { useRadio } from "../../context/radioContext";
import type { RadioStation } from "../../types/radioStation";
import { StationCard } from "./StationCard";

interface StationSectionProps {
  title: string;
  stations: RadioStation[];
}

export function StationSection({ title, stations }: StationSectionProps) {
  const { current, play, stop, isFavourite, toggleFavourite } = useRadio();
  const headingId = `section-${title.toLowerCase().replace(/\s+/g, "-")}`;

  return (
    <section aria-labelledby={headingId} className="mt-8 first:mt-0">
      <h2 id={headingId} className="mb-3 text-sm font-bold uppercase text-bottle/75">
        {title}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stations.map((station) => (
          <StationCard
            key={station.id}
            station={station}
            isPlaying={current?.id === station.id}
            isFavourite={isFavourite(station.id)}
            onPlay={(s) => (current?.id === s.id ? stop() : play(s))}
            onToggleFavourite={() => toggleFavourite(station.id)}
          />
        ))}
      </div>
    </section>
  );
}