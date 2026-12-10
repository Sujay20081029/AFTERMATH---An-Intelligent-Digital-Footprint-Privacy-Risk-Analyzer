import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { LiveWorkspacePanel } from "../components/LiveWorkspacePanel";

describe("workspace panel", () => {
  it("shows exposure summary", () => {
    render(<LiveWorkspacePanel />);
    expect(screen.getByText("Exposure summary")).toBeInTheDocument();
    expect(screen.getByText("Moderate risk")).toBeInTheDocument();
  });
});
