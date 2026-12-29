const test = require("node:test");
const assert = require("node:assert/strict");
const { evaluate, documents } = require("./model.js");
const labels = documents.map(([, relevant]) => relevant);
test("retrieval includes ranks through K", () => {
  assert.deepEqual(evaluate(labels, 3), {
    hits: 2,
    relevant: 3,
    missed: [6],
    precision: 2 / 3,
    recall: 2 / 3,
  });
  assert.equal(evaluate(labels, 6).recall, 1);
  assert.equal(evaluate(labels, 6).precision, 0.5);
});
test("no relevant documents makes recall undefined", () => {
  assert.equal(evaluate([false, false], 1).recall, null);
  assert.equal(evaluate([false, true], 1).recall, 0);
});
test("invalid cutoffs and nonboolean judgments fail", () => {
  assert.throws(() => evaluate(labels, 0), RangeError);
  assert.throws(() => evaluate(labels, 8), RangeError);
  assert.throws(() => evaluate([1], 1), RangeError);
});
