import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import App from "../App";

describe("AFTERMATH dashboard", () => {
  it("renders privacy overview", () => {
    render(<App />);
    expect(screen.getByText("Good morning, Alex")).toBeInTheDocument();
    expect(screen.getByText("Recent findings")).toBeInTheDocument();
  });
});
