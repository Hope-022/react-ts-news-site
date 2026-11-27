import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { RadioPlayer } from "./RadioPlayer";
import type { RadioStation } from "../../types/radioStation";

const station: RadioStation = {
  id: "s1",
  name: "Test FM",
  frequency: "99.9",
  city: "Ikeja",
  state: "Lagos",
  streamUrl: "https://example.com/live",
};

function setup(isFavourite = false) {
  const onToggleFavourite = vi.fn();
  const onClose = vi.fn();
  render(
    <RadioPlayer
      station={station}
      isFavourite={isFavourite}
      onToggleFavourite={onToggleFavourite}
      onClose={onClose}
    />
  );
  const audio = document.querySelector("audio") as HTMLAudioElement;
  return { audio, onToggleFavourite, onClose, user: userEvent.setup() };
}

describe("RadioPlayer", () => {
  it("shows what is playing and points the audio at the stream", () => {
    const { audio } = setup();
    expect(screen.getByRole("region", { name: "Radio player" })).toBeInTheDocument();
    expect(screen.getByText(/Test FM · 99\.9 FM/)).toBeInTheDocument();
    expect(audio).toHaveAttribute("src", station.streamUrl);
  });

  it("shows Pause while playing and pauses when clicked", async () => {
    const { audio, user } = setup();
    fireEvent.playing(audio);
    expect(screen.getByText("Now playing")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Pause" }));
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
  });

  it("offers Play when paused and starts the stream again when clicked", async () => {
    const { audio, user } = setup();
    fireEvent.pause(audio);
    expect(screen.getByText("Paused")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Play" }));
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
  });

  it("calls onClose when Close player is clicked", async () => {
    const { onClose, user } = setup();
    await user.click(screen.getByRole("button", { name: "Close player" }));
    expect(onClose).toHaveBeenCalled();
  });

  it("shows the favourite state and toggles it", async () => {
    const { onToggleFavourite, user } = setup(true);
    const heart = screen.getByRole("button", { name: "Favourite Test FM" });
    expect(heart).toHaveAttribute("aria-pressed", "true");
    await user.click(heart);
    expect(onToggleFavourite).toHaveBeenCalled();
  });

  it("shows a message when the stream fails to load", () => {
    const { audio } = setup();
    fireEvent.error(audio);
    expect(screen.getByRole("alert")).toHaveTextContent(/isn't available right now/i);
  });
});