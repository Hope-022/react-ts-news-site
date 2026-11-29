import { useRef, useState } from "react";
import { Heart, Pause, Play, X } from "lucide-react";
import type { RadioStation } from "../../types/radioStation";

type Status = "loading" | "playing" | "paused" | "error";

const STATUS_LABEL: Record<Status, string> = {
  loading: "Connecting...",
  playing: "Now playing",
  paused: "Paused",
  error: "Unavailable",
};

interface RadioPlayerProps {
  station: RadioStation;
  isFavourite: boolean;
  onToggleFavourite: () => void;
  onClose: () => void;
}

export function RadioPlayer({
  station,
  isFavourite,
  onToggleFavourite,
  onClose,
}: RadioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [status, setStatus] = useState<Status>("loading");

  function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (status === "playing") {
      audio.pause();
    } else {
      setStatus("loading");
      audio.load(); // reconnect so a live stream resumes live, not from old buffered audio
      audio.play().catch(() => setStatus("error"));
    }
  }

  return (
    <div
      role="region"
      aria-label="Radio player"
      className="fixed inset-x-0 bottom-14 z-50 border-t border-bone/20 bg-bottle px-4 py-3 text-white md:bottom-0"
    >
      <div className="mx-auto flex max-w-6xl items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={status === "playing" ? "Pause" : "Play"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lime-400 text-bottle"
        >
          {status === "playing" ? <Pause size={20} /> : <Play size={20} />}
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase text-lime-300">
            {STATUS_LABEL[status]}
          </p>
          <p className="truncate font-semibold">
            {station.name}
            {station.frequency && ` · ${station.frequency} FM`}
          </p>
        </div>
        <button
          type="button"
          onClick={onToggleFavourite}
          aria-pressed={isFavourite}
          aria-label={`Favourite ${station.name}`}
          className="shrink-0 hover:text-red-300"
        >
          <Heart size={20} fill={isFavourite ? "currentColor" : "none"} />
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close player"
          className="shrink-0 hover:text-red-300"
        >
          <X size={20} />
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="mx-auto mt-2 max-w-6xl text-sm text-red-200">
          Sorry, this station isn't available right now. Please try again later
          or pick another station.
        </p>
      )}
      <audio
        ref={audioRef}
        autoPlay
        src={station.streamUrl}
        onPlaying={() => setStatus("playing")}
        onPause={() => setStatus("paused")}
        onWaiting={() => setStatus("loading")}
        onError={() => setStatus("error")}
      />
    </div>
  );
}
