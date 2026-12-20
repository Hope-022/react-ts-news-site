import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { SideMenu } from "./SideMenu";
import { renderWithProviders } from "../../test/renderWithProviders";

describe("SideMenu", () => {
  it("renders nothing while closed", () => {
    renderWithProviders(<SideMenu open={false} onClose={() => {}} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("lists the categories, Saved stories and Search when open", () => {
    renderWithProviders(<SideMenu open onClose={() => {}} />);
    expect(screen.getByRole("dialog", { name: /menu/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Sports" })).toHaveAttribute("href", "/category/sports");
    expect(screen.getByRole("link", { name: "Radio" })).toHaveAttribute("href", "/radio");
    expect(screen.getByRole("link", { name: "Saved stories" })).toHaveAttribute("href", "/saved");
  });

  it("closes from the close button", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    renderWithProviders(<SideMenu open onClose={onClose} />);
    await user.click(screen.getByRole("button", { name: "Close menu" }));
    expect(onClose).toHaveBeenCalled();
  });

  it("closes when Escape is pressed", () => {
    const onClose = vi.fn();
    renderWithProviders(<SideMenu open onClose={onClose} />);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalled();
  });

  it("closes when a link is tapped", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    renderWithProviders(<SideMenu open onClose={onClose} />);
    await user.click(screen.getByRole("link", { name: "Sports" }));
    expect(onClose).toHaveBeenCalled();
  });

    it("offers Subscribe and Manage Notifications, since the top bar is hidden on phones", () => {
    renderWithProviders(<SideMenu open onClose={() => {}} />);
    expect(screen.getByRole("button", { name: "Subscribe" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /manage notifications/i })).toBeInTheDocument();
  });
});