import { test } from "node:test";
import assert from "node:assert/strict";
import { band, demoPayload, demoText, evaluate, payload } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo shape", () => {
  const p = demoPayload();
  assert.equal(p.summary.count, 5);
  for (const r of p.items) assert.ok(r.score >= 0 && r.score <= 100);
});
test("demo deterministic", () => {
  assert.equal(demoText(), demoText());
  assert.match(demoText(), /ARA 2025/);
});
test("empty input", () => {
  assert.deepEqual(payload([]).summary, { count: 0, avg_score: 0, alerts: 0, worst: "-" });
});
test("bands", () => {
  assert.deepEqual([90, 70, 50, 10].map(band), ["good", "watch", "alert", "critical"]);
});
test("tonnes per hour math", () => {
  const r = evaluate([{ name: "x", payload_t: 200, cycle_min: 30, grade_pct: 5, fuel_l: 80, trucks: 5 }])[0];
  assert.equal(r.primary, 2000);
  assert.equal(r.secondary, 0.4);
});
test("grafico deterministic", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.match(graficoSvg(), /#4ade80/);
});
