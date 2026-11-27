import { renderHook, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { useStoredList } from "./useStoredList";

describe("useStoredList", () => {
  it("moves an existing item to the front instead of duplicating it", () => {
    const { result } = renderHook(() => useStoredList("test:list"));
    act(() => result.current.addToFront("a"));
    act(() => result.current.addToFront("b"));
    act(() => result.current.addToFront("a"));
    expect(result.current.items).toEqual(["a", "b"]);
  });

  it("keeps only the newest items up to the limit", () => {
    const { result } = renderHook(() => useStoredList("test:list", 2));
    act(() => result.current.addToFront("a"));
    act(() => result.current.addToFront("b"));
    act(() => result.current.addToFront("c"));
    expect(result.current.items).toEqual(["c", "b"]);
  });

  it("saves under its own key", () => {
    const { result } = renderHook(() => useStoredList("test:list"));
    act(() => result.current.toggle("a"));
    expect(JSON.parse(localStorage.getItem("test:list") ?? "[]")).toEqual(["a"]);
  });
});