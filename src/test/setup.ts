import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, vi } from "vitest";

window.scrollTo = vi.fn();

beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network disabled in tests")));
  window.HTMLMediaElement.prototype.play = vi.fn().mockResolvedValue(undefined);
  window.HTMLMediaElement.prototype.pause = vi.fn();
  window.HTMLMediaElement.prototype.load = vi.fn();
});

afterEach(() => {
  localStorage.clear();
    vi.unstubAllGlobals();
});