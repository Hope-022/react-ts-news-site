import { renderHook } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { useDocumentTitle } from "./useDocumentTitle";
import { SITE_NAME } from "../config/site";

describe("useDocumentTitle", () => {
  it("adds the site name after the page title", () => {
    renderHook(() => useDocumentTitle("Sports"));
    expect(document.title).toBe(`Sports | ${SITE_NAME}`);
  });

  it("uses just the site name when there is no page title", () => {
    renderHook(() => useDocumentTitle());
    expect(document.title).toBe(SITE_NAME);
  });

  it("updates when the title changes", () => {
    const { rerender } = renderHook(({ title }) => useDocumentTitle(title), {
      initialProps: { title: "One" },
    });
    rerender({ title: "Two" });
    expect(document.title).toBe(`Two | ${SITE_NAME}`);
  });
});