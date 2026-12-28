import { test } from "node:test";
import assert from "node:assert/strict";
import { validateTask } from "../src/utils/taskUtils.js";

test("title validation", () => {
  assert.ok(validateTask({ title: "" }).title);
  assert.ok(validateTask({ title: "     " }).title);
  assert.ok(validateTask({ title: "ab" }).title);
  assert.ok(validateTask({ title: "x".repeat(61) }).title);
  assert.deepEqual(validateTask({ title: "Buy milk" }), {});
});

test("description validation", () => {
  assert.deepEqual(validateTask({ title: "Buy milk", description: "" }), {});
  assert.deepEqual(validateTask({ title: "Buy milk", description: "   " }), {});
  assert.ok(validateTask({ title: "Buy milk", description: "hi" }).description);
  assert.ok(validateTask({ title: "Buy milk", description: "x".repeat(201) }).description);
  assert.deepEqual(validateTask({ title: "Buy milk", description: "Two litres, full fat" }), {});
});
