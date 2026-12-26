// Run with node --test tests/models.test.mjs on Node 24 or newer.
import assert from "node:assert/strict";
import test from "node:test";
import { ALL_MODELS, SIMPLE_MODELS } from "../src/models.ts";

for (const [tier, description, transcription, report] of [
  ["first", "pro", "pro", "pro"],
  ["business", "pro", "flash", "pro"],
  ["economy", "flash", "flash", "flash"],
  ["budget", "flash", "flash-lite", "flash-lite"],
]) {
  test(`${tier} follows the selected simple model for each stage`, () => {
    for (const [stage, alias] of Object.entries({ description, transcription, report })) {
      const id = ALL_MODELS[tier][stage];
      assert.equal(id, SIMPLE_MODELS[alias][stage]);
      assert.doesNotMatch(id, /^gemini-2\.0-/);
    }
  });
}
