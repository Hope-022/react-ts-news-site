import type { ChangeEvent, ReactNode } from "react";
import { PagedStationSection } from "../components/radio/PagedStationSection";
import { StationSection } from "../components/radio/StationSection";
import { useRadio } from "../context/radioContext";
import { useRadioStations } from "../hooks/useRadioStations";
import { useUrlQuery } from "../hooks/useUrlQuery";
import type { RadioStation } from "../types/radioStation";
import { useDocumentTitle } from "../hooks/useDocumentTitle";


export function RadioPage() {
  const { text, setSearchText } = useUrlQuery();
  const query = text.trim();
  const { data: stations, isLoading, isError, isPlaceholderData, refetch } = useRadioStations(query);
    const directoryMissing =
    !isLoading &&
    !isPlaceholderData &&
    query === "" &&
    stations !== undefined &&
    stations.every((s) => s.featured);
  const { favouriteIds, recentIds } = useRadio();
  useDocumentTitle("Radio");

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setSearchText(event.target.value);
  }

  let content: ReactNode;
  if (isLoading) {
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
        <PagedStationSection
          key={query}
          title={showPersonal ? "All stations" : "Results"}
          stations={stations}
        />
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
        placeholder="Search by name, frequency (e.g. 94.1), state or genre..."
        aria-label="Search stations"
        className="mt-4 w-full rounded-md border border-bottle/20 bg-white px-4 py-3 text-base focus:border-bottle focus:outline-none"
      />
      <div className="mt-6" aria-live="polite">
          {isPlaceholderData && (
          <p role="status" className="mb-4 text-sm text-bottle/75">
            Updating the station list...
          </p>
        )}
        {content}

                {directoryMissing && (
          <div role="alert" className="mb-4 rounded-md border border-vermilion-deep/40 p-3 text-sm">
            <p>We couldn't load the full station list right now, so only featured stations are shown.</p>
            <button type="button" onClick={() => refetch()} className="mt-2 font-semibold underline">
              Try again
            </button>
          </div>
        )}
      </div>
      <p className="mt-10 text-xs text-bottle/75">
        Station directory from{" "}
        <a href="https://www.radio-browser.info" className="underline">
          Radio Browser
        </a>
        , a community database. Stations are listed by their own public streams.
      </p>
    </main>
  );
}