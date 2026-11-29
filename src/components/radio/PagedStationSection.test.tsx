import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { PagedStationSection } from "./PagedStationSection";
import { renderWithProviders } from "../../test/renderWithProviders";
import type { RadioStation } from "../../types/radioStation";

const stations: RadioStation[] = [1, 2, 3].map((n) => ({
  id: `s${n}`,
  name: `Station ${n}`,
  streamUrl: "https://example.com/live",
}));

describe("PagedStationSection", () => {
  it("shows the first page and a Show more button", () => {
    renderWithProviders(<PagedStationSection title="All stations" stations={stations} pageSize={2} />);
    expect(screen.getByText("Station 2")).toBeInTheDocument();
    expect(screen.queryByText("Station 3")).not.toBeInTheDocument();
    expect(screen.getByText(/showing 2 of 3 stations/i)).toBeInTheDocument();
  });

  it("shows the rest after Show more and then hides the button", async () => {
    const user = userEvent.setup();
    renderWithProviders(<PagedStationSection title="All stations" stations={stations} pageSize={2} />);
    await user.click(screen.getByRole("button", { name: "Show more stations" }));
    expect(screen.getByText("Station 3")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Show more stations" })).not.toBeInTheDocument();
  });
});