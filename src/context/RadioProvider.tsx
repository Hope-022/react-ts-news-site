import { useCallback, useMemo, useState, type ReactNode } from "react";
import { useStoredList } from "../hooks/useStoredList";
import type { RadioStation } from "../types/radioStation";
import { RadioContext } from "./radioContext";

const MAX_RECENT = 6;

export function RadioProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<RadioStation | null>(null);
  const { items: favouriteIds, toggle: toggleFavourite } = useStoredList(
    "naija-wire:favourite-stations"
  );
  const { items: recentIds, addToFront: addRecent } = useStoredList(
    "naija-wire:recent-stations",
    MAX_RECENT
  );

  const play = useCallback(
    (station: RadioStation) => {
      setCurrent(station);
      addRecent(station.id);
    },
    [addRecent]
  );

  const stop = useCallback(() => setCurrent(null), []);

  const isFavourite = useCallback(
    (id: string) => favouriteIds.includes(id),
    [favouriteIds]
  );

  const value = useMemo(
    () => ({ current, play, stop, favouriteIds, isFavourite, toggleFavourite, recentIds }),
    [current, play, stop, favouriteIds, isFavourite, toggleFavourite, recentIds]
  );

  return <RadioContext.Provider value={value}>{children}</RadioContext.Provider>;
}