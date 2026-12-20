import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { SubscribeButton } from "./SubscribeButton";

describe("SubscribeButton", () => {
  it("says updates are coming soon when no channel is set up", async () => {
    const user = userEvent.setup();
    render(<SubscribeButton channelUrl="" />);
    await user.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(screen.getByRole("dialog", { name: "Stay updated" })).toBeInTheDocument();
    expect(screen.getByText(/coming soon/i)).toBeInTheDocument();
  });

  it("links to the WhatsApp channel when one is set", async () => {
    const user = userEvent.setup();
    render(<SubscribeButton channelUrl="https://whatsapp.com/channel/test" />);
    await user.click(screen.getByRole("button", { name: "Subscribe" }));
    expect(screen.getByRole("link", { name: "Join our WhatsApp channel" })).toHaveAttribute(
      "href",
      "https://whatsapp.com/channel/test"
    );
  });
});