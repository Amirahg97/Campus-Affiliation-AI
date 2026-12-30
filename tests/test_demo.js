"use strict";
const {infer} = require("../demo/engine");
const model = require("../artifacts/model.json");
const cases = require("../artifacts/parity_cases.json");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
for (const c of cases) {
  const result = infer(c.features, model);
  assert.ok(Math.abs(result.score-c.score)<1e-5);
  assert.equal(result.label,c.class);
}
assert.throws(()=>infer({...cases[0].features,id_exists:true},model));
assert.throws(()=>infer({...cases[0].features,extra_verification_score:101},model));
assert.throws(()=>infer({...cases[0].features,unknown:1},model));
const exported = vm.runInNewContext(fs.readFileSync(require.resolve("../demo/model-data.js"),"utf8")+"; JSON.stringify({model:CAMPUS_MODEL,metrics:CAMPUS_METRICS})");
const bundle=JSON.parse(exported);
assert.deepEqual(bundle.model, model);
assert.deepEqual(bundle.metrics, require("../artifacts/metrics.json"));
console.log("24 Keras/JavaScript parity examples, invalid-input checks and exported bundle consistency: passed.");
