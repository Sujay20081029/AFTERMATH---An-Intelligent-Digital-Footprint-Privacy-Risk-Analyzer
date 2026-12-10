import test from "node:test";
import assert from "node:assert/strict";
import { realtimeStatus } from "../src/realtime.js";

test("realtime status is available", () => {
  assert.equal(realtimeStatus().connected, true);
});
