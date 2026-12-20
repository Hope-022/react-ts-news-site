import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { Modal } from "./Modal";

describe("Modal", () => {
  it("shows its title and content in a dialog", () => {
    render(
      <Modal title="Hello" onClose={() => {}}>
        <p>Inside the popup</p>
      </Modal>
    );
    expect(screen.getByRole("dialog", { name: "Hello" })).toBeInTheDocument();
    expect(screen.getByText("Inside the popup")).toBeInTheDocument();
  });

  it("closes from the close button", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Modal title="Hello" onClose={onClose}>x</Modal>);
    await user.click(screen.getByRole("button", { name: "Close dialog" }));
    expect(onClose).toHaveBeenCalled();
  });

  it("closes with Escape", () => {
    const onClose = vi.fn();
    render(<Modal title="Hello" onClose={onClose}>x</Modal>);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalled();
  });

  it("closes when the dark backdrop is clicked", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Modal title="Hello" onClose={onClose}>x</Modal>);
    await user.click(document.querySelector("div[aria-hidden='true']") as HTMLElement);
    expect(onClose).toHaveBeenCalled();
  });
});