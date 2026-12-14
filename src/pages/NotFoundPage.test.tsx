import { screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { NotFoundPage } from "./NotFoundPage";
import { renderWithProviders } from "../test/renderWithProviders";

describe("NotFoundPage", () => {
  it("explains the problem and offers ways forward", () => {
    renderWithProviders(<NotFoundPage />);
    expect(screen.getByRole("heading", { name: /couldn't find that page/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Go to homepage" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Search stories" })).toHaveAttribute("href", "/search");
    expect(screen.getByRole("link", { name: "Open the radio" })).toHaveAttribute("href", "/radio");
  });
});