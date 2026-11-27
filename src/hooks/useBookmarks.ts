import { useStoredList } from "./useStoredList";

const STORAGE_KEY = "naija-wire:saved";

export function useBookmarks() {
  const { items, has, toggle } = useStoredList(STORAGE_KEY);
  return { saved: items, isSaved: has, toggle };
}