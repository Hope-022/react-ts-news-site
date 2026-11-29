import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { useRadioStations } from "./useRadioStations";
import { createQueryWrapper } from "../test/queryWrapper";
import { stubRadioBrowser } from "../test/radioBrowserFixtures";

function run(query: string) {
  stubRadioBrowser();
  return renderHook(() => useRadioStations(query), { wrapper: createQueryWrapper() });
}

describe("useRadioStations", () => {
  it("returns the featured and directory stations for an empty query", async () => {
    const { result } = run("");
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toHaveLength(4);
  });

  it("filters by state", async () => {
    const { result } = run("rivers");
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.map((s) => s.name)).toEqual(["1Radio Ikwerre"]);
  });

  it("filters by frequency", async () => {
    const { result } = run("88.7");
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.map((s) => s.name)).toEqual(["Agidigbo 88.7 FM"]);
  });
});