import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { RadioPage } from "./RadioPage";
import { renderWithProviders } from "../test/renderWithProviders";
import { stubRadioBrowser } from "../test/radioBrowserFixtures";
import { writeStationCache } from "../data/stationCache";

async function setup() {
  stubRadioBrowser();
  renderWithProviders(<RadioPage />, { route: "/radio" });
  await screen.findAllByText("1Radio Ikwerre");
  return userEvent.setup();
}

const searchbox = () => screen.getByRole("searchbox", { name: /search stations/i });

describe("RadioPage", () => {
  it("lists the featured station and the cleaned directory", async () => {
    await setup();
    expect(screen.getByText("Agidigbo 88.7 FM")).toBeInTheDocument();
    expect(screen.getByText("1Radio Ikwerre")).toBeInTheDocument();
    expect(screen.getAllByText("Afrobeats Gospel Radio")).toHaveLength(1);
    expect(screen.queryByText("Adamimogo FM")).not.toBeInTheDocument();
  });

  it("finds a station by frequency", async () => {
    const user = await setup();
    await user.type(searchbox(), "88.7");
    expect(screen.getByText("Agidigbo 88.7 FM")).toBeInTheDocument();
    expect(screen.queryByText("Ogene 98.3 FM")).not.toBeInTheDocument();
  });

  it("finds stations by state", async () => {
    const user = await setup();
    await user.type(searchbox(), "rivers");
    expect(screen.getByText("1Radio Ikwerre")).toBeInTheDocument();
    expect(screen.queryByText("Agidigbo 88.7 FM")).not.toBeInTheDocument();
  });

  it("finds stations by genre", async () => {
    const user = await setup();
    await user.type(searchbox(), "gospel");
    expect(screen.getByText("Afrobeats Gospel Radio")).toBeInTheDocument();
    expect(screen.queryByText("1Radio Ikwerre")).not.toBeInTheDocument();
  });

  it("says when nothing matches", async () => {
    const user = await setup();
    await user.type(searchbox(), "zzzz");
    expect(screen.getByText(/no stations found/i)).toBeInTheDocument();
  });

  it("credits Radio Browser", async () => {
    await setup();
    expect(screen.getByRole("link", { name: "Radio Browser" })).toHaveAttribute(
      "href",
      "https://www.radio-browser.info"
    );
  });

  it("moves a favourited station into a favourites section", async () => {
    const user = await setup();
    await user.click(screen.getByRole("button", { name: "Favourite Ogene 98.3 FM" }));
    const section = screen.getByRole("region", { name: "Your favourites" });
    expect(within(section).getByText("Ogene 98.3 FM")).toBeInTheDocument();
  });

  it("lists recently played stations", async () => {
    localStorage.setItem("naija-wire:recent-stations", JSON.stringify(["rb-u2"]));
    await setup();
    const section = screen.getByRole("region", { name: "Recently played" });
    expect(within(section).getByText("1Radio Ikwerre")).toBeInTheDocument();
  });

    it("shows the featured station straight away while the directory loads", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    renderWithProviders(<RadioPage />, { route: "/radio" });
    expect(screen.getByText("Ogene 98.3 FM")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(/updating/i);
  });

  it("shows the last saved stations straight away", () => {
    writeStationCache([{ id: "rb-c1", name: "Cached FM", streamUrl: "https://x.test/c" }]);
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    renderWithProviders(<RadioPage />, { route: "/radio" });
    expect(screen.getByText("Cached FM")).toBeInTheDocument();
  });

    it("says so when the full station list could not be loaded, and lets the visitor retry", async () => {
    const user = userEvent.setup();
    renderWithProviders(<RadioPage />, { route: "/radio" });
    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(/couldn't load the full station list/i);
    stubRadioBrowser();
    await user.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByText("1Radio Ikwerre")).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});