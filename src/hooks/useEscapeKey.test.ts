import { fireEvent, renderHook } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { useEscapeKey } from "./useEscapeKey";

describe("useEscapeKey", () => {
  it("calls the callback when Escape is pressed", () => {
    const fn = vi.fn();
    renderHook(() => useEscapeKey(fn));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("ignores other keys", () => {
    const fn = vi.fn();
    renderHook(() => useEscapeKey(fn));
    fireEvent.keyDown(document, { key: "Enter" });
    expect(fn).not.toHaveBeenCalled();
  });

  it("does nothing while disabled", () => {
    const fn = vi.fn();
    renderHook(() => useEscapeKey(fn, false));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(fn).not.toHaveBeenCalled();
  });

  it("stops listening after unmount", () => {
    const fn = vi.fn();
    const { unmount } = renderHook(() => useEscapeKey(fn));
    unmount();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(fn).not.toHaveBeenCalled();
  });
});