import { describe, expect, it } from "vitest";
import { successResponse } from "../lib/apiResponse";

describe("API response", () => {
  it("wraps successful data", () => {
    expect(successResponse({ status: "healthy" })).toEqual({ success: true, data: { status: "healthy" } });
  });
});
