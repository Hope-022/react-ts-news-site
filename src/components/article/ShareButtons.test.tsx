import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, it, expect, vi } from "vitest";
import { ShareButtons } from "./ShareButtons";

const title = "Big story";
const url = "https://naija-wire.netlify.app/article/big-story";

afterEach(() => {
  Reflect.deleteProperty(navigator, "share");
});

describe("ShareButtons", () => {
  it("links to WhatsApp with the title and address", () => {
    render(<ShareButtons title={title} url={url} />);
    expect(screen.getByRole("link", { name: /share on whatsapp/i })).toHaveAttribute(
      "href",
      `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`
    );
  });

  it("copies the link and says so", async () => {
    const user = userEvent.setup();
    const writeText = vi.spyOn(navigator.clipboard, "writeText");
    render(<ShareButtons title={title} url={url} />);
    await user.click(screen.getByRole("button", { name: "Copy link" }));
    expect(writeText).toHaveBeenCalledWith(url);
    expect(await screen.findByText("Link copied")).toBeInTheDocument();
  });

  it("says when copying fails", async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("denied"));
    render(<ShareButtons title={title} url={url} />);
    await user.click(screen.getByRole("button", { name: "Copy link" }));
    expect(await screen.findByText(/couldn't copy/i)).toBeInTheDocument();
  });

  it("hides the Share button when the browser cannot share", () => {
    render(<ShareButtons title={title} url={url} />);
    expect(screen.queryByRole("button", { name: "Share" })).not.toBeInTheDocument();
  });

  it("offers the built-in share sheet when the browser supports it", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "share", { value: share, configurable: true });
    const user = userEvent.setup();
    render(<ShareButtons title={title} url={url} />);
    await user.click(screen.getByRole("button", { name: "Share" }));
    expect(share).toHaveBeenCalledWith({ title, url });
  });
});