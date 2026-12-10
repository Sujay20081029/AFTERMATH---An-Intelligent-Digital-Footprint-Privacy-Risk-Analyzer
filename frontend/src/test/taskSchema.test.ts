import { describe, expect, it } from "vitest";
import { validateFinding } from "../schemas/taskSchema";

describe("finding schema", () => {
  it("requires core finding fields", () => {
    expect(validateFinding({ title: "Email leak", description: "Public exposure", source: "Directory" })).toBe(true);
    expect(validateFinding({ title: "" })).toBe(false);
  });
});
