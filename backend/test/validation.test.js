import test from "node:test";
import assert from "node:assert/strict";
import { validateFinding } from "../src/validation.js";

test("finding validation requires core fields", () => {
  assert.equal(validateFinding({ title: "Leak", description: "Public", source: "Scan" }), null);
  assert.ok(validateFinding({ title: "" }));
});
