import { useCallback, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getInstantRadioStations, getRadioStations } from "../data/source";
import type { RadioStation } from "../types/radioStation";
import { filterStations } from "../utils/filterStations";

const TEN_MINUTES = 10 * 60 * 1000;

export function useRadioStations(query = "") {
  const select = useCallback(
    (all: RadioStation[]) => filterStations(all, query),
    [query]
  );
  const instant = useMemo(() => getInstantRadioStations(), []);

  return useQuery({
    queryKey: ["radioStations"],
    queryFn: getRadioStations,
    staleTime: TEN_MINUTES,
    placeholderData: instant,
    select,
  });
}