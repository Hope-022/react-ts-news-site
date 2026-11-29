import { useState } from "react";
import type { RadioStation } from "../../types/radioStation";
import { StationSection } from "./StationSection";

interface PagedStationSectionProps {
  title: string;
  stations: RadioStation[];
  pageSize?: number;
}

export function PagedStationSection({ title, stations, pageSize = 30 }: PagedStationSectionProps) {
  const [count, setCount] = useState(pageSize);
  const visible = stations.slice(0, count);
  const hasMore = visible.length < stations.length;

  return (
    <>
      <StationSection title={title} stations={visible} />
      <div className="mt-6 text-center">
        <p className="text-xs text-bottle/75">
          Showing {visible.length} of {stations.length} stations
        </p>
        {hasMore && (
          <button
            type="button"
            onClick={() => setCount((current) => current + pageSize)}
            className="mt-3 rounded-md border border-vermilion-deep px-6 py-2 text-sm font-semibold text-vermilion-deep hover:bg-vermilion-deep hover:text-white"
          >
            Show more stations
          </button>
        )}
      </div>
    </>
  );
}