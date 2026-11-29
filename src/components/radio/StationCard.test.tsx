import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { StationCard } from "./StationCard";
import type { RadioStation } from "../../types/radioStation";

const station: RadioStation = {
  id: "s1",
  name: "Test FM",
  frequency: "99.9",
  city: "Ikeja",
  state: "Lagos",
  streamUrl: "https://example.com/live",
};

const baseProps = {
  station,
  isPlaying: false,
  isFavourite: false,
  onPlay: () => {},
  onToggleFavourite: () => {},
};

describe("StationCard", () => {
  it("shows the name, frequency and location", () => {
    render(<StationCard {...baseProps} />);
    expect(screen.getByText("Test FM")).toBeInTheDocument();
    expect(screen.getByText(/99\.9 FM · Ikeja, Lagos/)).toBeInTheDocument();
  });

  it("calls onPlay with the station when Listen is clicked", async () => {
    const user = userEvent.setup();
    const onPlay = vi.fn();
    render(<StationCard {...baseProps} onPlay={onPlay} />);
    await user.click(screen.getByRole("button", { name: "Listen to Test FM" }));
    expect(onPlay).toHaveBeenCalledWith(station);
  });

  it("is disabled when the station has no stream", () => {
    render(<StationCard {...baseProps} station={{ ...station, streamUrl: "" }} />);
    expect(screen.getByRole("button", { name: "Listen to Test FM" })).toBeDisabled();
  });

  it("shows Stop when this section is playing", () => {
    render(<StationCard {...baseProps} isPlaying={true} />);
    expect(screen.getByRole("button", { name: "Stop Test FM" })).toHaveTextContent("Stop");
  });

    it("shows a Featured label for featured stations", () => {
    render(<StationCard {...baseProps} station={{ ...station, featured: true }} />);
    expect(screen.getByText("Featured")).toBeInTheDocument();
  });

  it("copes with a station that has no frequency or city", () => {
    render(
      <StationCard {...baseProps} station={{ ...station, frequency: undefined, city: undefined, state: "Rivers" }} />
    );
    expect(screen.getByText("Rivers")).toBeInTheDocument();
  });
  
  it("shows whether it is a favourite and toggles it", async () => {
    const user = userEvent.setup();
    const onToggleFavourite = vi.fn();
    render(<StationCard {...baseProps} isFavourite={true} onToggleFavourite={onToggleFavourite} />);
    const heart = screen.getByRole("button", { name: "Favourite Test FM" });
    expect(heart).toHaveAttribute("aria-pressed", "true");
    await user.click(heart);
    expect(onToggleFavourite).toHaveBeenCalled();
  });
});