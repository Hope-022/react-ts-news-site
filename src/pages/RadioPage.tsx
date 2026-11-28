import type { ChangeEvent, ReactNode } from "react";
import { StationSection } from "../components/radio/StationSection";
import { useRadio } from "../context/radioContext";
import { useRadioStations } from "../hooks/useRadioStations";
import { useUrlQuery } from "../hooks/useUrlQuery";
import type { RadioStation } from "../types/radioStation";

export function RadioPage() {
  const { text, query, setSearchText, isWaiting } = useUrlQuery();
  const { data: stations, isLoading, isError } = useRadioStations(query);
  const { favouriteIds, recentIds } = useRadio();

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setSearchText(event.target.value);
  }

  let content: ReactNode;
  if (isWaiting || isLoading) {
    content = <p className="text-bottle/75">Loading stations...</p>;
  } else if (isError || !stations) {
    content = <p className="text-vermilion-deep">Could not load stations.</p>;
  } else if (stations.length === 0) {
    content = (
      <p>
        No stations found for <strong>{query}</strong>.
      </p>
    );
  } else {
    const showPersonal = query === "";
    const favourites = showPersonal
      ? stations.filter((s) => favouriteIds.includes(s.id))
      : [];
    const recent = showPersonal
      ? recentIds
          .map((id) => stations.find((s) => s.id === id))
          .filter((s): s is RadioStation => s !== undefined)
      : [];

    content = (
      <>
        {favourites.length > 0 && <StationSection title="Your favourites" stations={favourites} />}
        {recent.length > 0 && <StationSection title="Recently played" stations={recent} />}
        <StationSection title={showPersonal ? "All stations" : "Results"} stations={stations} />
      </>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-6">
      <h1 className="text-2xl font-bold">Radio</h1>
      <p className="mt-1 text-bottle/75">Find and listen to stations across Nigeria.</p>
      <input
        type="search"
        value={text}
        onChange={handleChange}
        placeholder="Search by name, frequency (e.g. 94.1) or state..."
        aria-label="Search stations"
        className="mt-4 w-full rounded-md border border-bottle/20 px-4 py-3 text-base focus:border-bottle focus:outline-none"
      />
      <div className="mt-6" aria-live="polite">
        {content}
      </div>
    </main>
  );
}