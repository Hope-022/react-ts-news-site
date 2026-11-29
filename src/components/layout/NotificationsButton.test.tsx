import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { NotificationsButton } from "./NotificationsButton";

describe("NotificationsButton", () => {
  it("opens a dialog explaining that alerts are coming soon", async () => {
    const user = userEvent.setup();
    render(<NotificationsButton />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /manage notifications/i }));
    expect(screen.getByRole("dialog", { name: "Notifications" })).toBeInTheDocument();
    expect(screen.getByText(/coming soon/i)).toBeInTheDocument();
  });

  it("closes with Got it", async () => {
    const user = userEvent.setup();
    render(<NotificationsButton />);
    await user.click(screen.getByRole("button", { name: /manage notifications/i }));
    await user.click(screen.getByRole("button", { name: "Got it" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes with Escape", async () => {
    const user = userEvent.setup();
    render(<NotificationsButton />);
    await user.click(screen.getByRole("button", { name: /manage notifications/i }));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});