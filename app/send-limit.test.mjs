// Run: node --test app/send-limit.test.mjs
import assert from "node:assert/strict";
import { test } from "node:test";
import { allowSend } from "./send-limit.ts";

test("blocks the sixth send, per address, until ten minutes pass", () => {
  for (let i = 0; i < 5; i++) assert.equal(allowSend("a", i), true);
  assert.equal(allowSend("a", 5), false);
  assert.equal(allowSend("b", 5), true);
  assert.equal(allowSend("a", 10 * 60 * 1000), true);
});
