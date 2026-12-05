import test from "node:test";
import assert from "node:assert/strict";

import { ask } from "../src/agent.mjs";

test("agent answers ANOVA question", async () => {

  const result = await ask("Explain ANOVA");

  assert.ok(
    typeof result === "string" &&
    result.includes("Analysis of Variance")
  );

});

test("agent handles unknown topics", async () => {

  const result = await ask("Explain Banana");

  assert.equal(
    result,
    "Topic not found in the statistics knowledge base."
  );

});

test("handles empty request", async () => {

  const result = await ask("");

  assert.equal(
    result,
    "Please provide a statistics topic."
  );

});