import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Wordmark } from "./Wordmark";

describe("Wordmark", () => {
  it("shows both words of the name", () => {
    render(<Wordmark name="Naija Wire" />);
    expect(screen.getByText("Naija")).toBeInTheDocument();
    expect(screen.getByText("Wire")).toBeInTheDocument();
  });

  it("copes with a one-word name", () => {
    const { container } = render(<Wordmark name="Wire" />);
    expect(screen.getByText("Wire")).toBeInTheDocument();
    expect(container.querySelector("span span")).toBeNull();
  });
});