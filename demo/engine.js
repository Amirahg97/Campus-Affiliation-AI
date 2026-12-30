"use strict";
// Cross-runtime, dependency-free forward pass using exported Keras weights.
function infer(features, model) {
  if (Object.keys(features).length !== model.features.length) throw Error("Expected seven features");
  const row = model.features.map((key, i) => {
    const value = features[key];
    if (typeof value !== "number" || !Number.isFinite(value) ||
        (i === 6 ? value < 0 || value > 100 : value !== 0 && value !== 1)) {
      throw Error("Invalid feature: " + key);
    }
    return value;
  });
  let x = row.map((v, i) => (v - model.mean[i]) / model.scale[i]);
  for (const layer of model.layers) {
    x = layer.bias.map((b, j) => {
      const z = x.reduce((sum, v, i) => sum + v * layer.kernel[i][j], b);
      if (layer.activation === "relu") return Math.max(0, z);
      if (layer.activation === "sigmoid") return 1 / (1 + Math.exp(-Math.max(-60, Math.min(60, z))));
      throw Error("Unsupported activation");
    });
  }
  return { score: x[0], label: Number(x[0] >= model.threshold),
    baseline: Number(row.slice(0,6).reduce((a,b)=>a+b,0)>=5 && row[6]>=50) };
}
if (typeof module !== "undefined") module.exports = { infer };
