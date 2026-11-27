import { useCallback, useEffect, useState } from "react";

function readList(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

export function useStoredList(key: string, maxItems = Number.POSITIVE_INFINITY) {
  const [items, setItems] = useState<string[]>(() => readList(key));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch {
      // storage can be full or blocked; the list just won't persist
    }
  }, [key, items]);

  const has = (id: string) => items.includes(id);

  const toggle = useCallback(
    (id: string) =>
      setItems((current) =>
        current.includes(id)
          ? current.filter((i) => i !== id)
          : [id, ...current].slice(0, maxItems)
      ),
    [maxItems]
  );

  const addToFront = useCallback(
    (id: string) =>
      setItems((current) => [id, ...current.filter((i) => i !== id)].slice(0, maxItems)),
    [maxItems]
  );

  return { items, has, toggle, addToFront };
}