import { renderHook, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { useRadioStations } from "./useRadioStations";
import { createQueryWrapper } from "../test/queryWrapper";
import { stubRadioBrowser } from "../test/radioBrowserFixtures";

async function loaded(query: string) {
  stubRadioBrowser();
  const hook = renderHook(() => useRadioStations(query), { wrapper: createQueryWrapper() });
  await waitFor(() => expect(hook.result.current.isPlaceholderData).toBe(false));
  return hook;
}

describe("useRadioStations", () => {
  it("returns the featured and directory stations for an empty query", async () => {
    const { result } = await loaded("");
    expect(result.current.data).toHaveLength(4);
  });

  it("filters by state", async () => {
    const { result } = await loaded("rivers");
    expect(result.current.data?.map((s) => s.name)).toEqual(["1Radio Ikwerre"]);
  });

  it("filters by frequency", async () => {
    const { result } = await loaded("88.7");
    expect(result.current.data?.map((s) => s.name)).toEqual(["Agidigbo 88.7 FM"]);
  });

  it("shows the featured station immediately while the directory loads", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    const { result } = renderHook(() => useRadioStations(""), { wrapper: createQueryWrapper() });
    expect(result.current.isPlaceholderData).toBe(true);
    expect(result.current.data?.map((s) => s.name)).toEqual(["Ogene 98.3 FM"]);
  });
});