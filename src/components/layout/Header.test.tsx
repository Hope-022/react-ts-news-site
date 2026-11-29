import { screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Header } from "./Header";
import { SITE_NAME } from "../../config/site";
import { renderWithProviders } from "../../test/renderWithProviders";
import userEvent from "@testing-library/user-event";

describe("Header", () => {
  it("renders the site name as a link to the homepage", () => {
    renderWithProviders(<Header />);
    const logo = screen.getByRole("link", { name: SITE_NAME });
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("href", "/");
  });

  it("has a search link that goes to the search page", () => {
    renderWithProviders(<Header />);
    expect(screen.getByRole("link", { name: "Search" })).toHaveAttribute(
      "href",
      "/search"
    );
  });

    it("has a link to saved stories", () => {
    renderWithProviders(<Header />);
    expect(screen.getByRole("link", { name: "Saved stories" })).toHaveAttribute("href", "/saved");
  });

    it("opens and closes the full menu", async () => {
    const user = userEvent.setup();
    renderWithProviders(<Header />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Close menu" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});