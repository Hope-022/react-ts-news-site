import { Heart } from "lucide-react";
import type { RadioStation } from "../../types/radioStation";

interface StationCardProps {
  station: RadioStation;
  isPlaying: boolean;
  isFavourite: boolean;
  onPlay: (station: RadioStation) => void;
  onToggleFavourite: () => void;
}

export function StationCard({
  station,
  isPlaying,
  isFavourite,
  onPlay,
  onToggleFavourite,
}: StationCardProps) {
  const canPlay = Boolean(station.streamUrl);

  return (
    <article className="flex items-center justify-between gap-3 rounded-lg border border-bottle/20 p-4">
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold">{station.name}</h3>
        <p className="text-sm text-bottle/75">
          {station.frequency} FM · {station.city}, {station.state}
        </p>
      </div>
      <button
        type="button"
        onClick={onToggleFavourite}
        aria-pressed={isFavourite}
        aria-label={`Favourite ${station.name}`}
        className={`shrink-0 hover:text-vermilion-deep ${isFavourite ? "text-vermilion-deep" : "text-bottle/60"}`}
      >
        <Heart size={20} fill={isFavourite ? "currentColor" : "none"} />
      </button>
      <button
        type="button"
        onClick={() => onPlay(station)}
        disabled={!canPlay}
        aria-label={isPlaying ? `Stop ${station.name}` : `Listen to ${station.name}`}
        className="shrink-0 rounded-full bg-lime-400 px-4 py-2 text-sm font-bold text-bottle disabled:bg-gray-200 disabled:text-bottle/75"
      >
        {isPlaying ? "Stop" : canPlay ? "Listen" : "Unavailable"}
      </button>
    </article>
  );
}
