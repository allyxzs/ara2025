import { test } from "node:test";
import assert from "node:assert/strict";
import { startServer } from "../src/servidor.ts";

test("health, demo and POST endpoints", async () => {
  const server = startServer(0);
  await new Promise((r) => server.once("listening", r));
  const addr = server.address();
  const base = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
  try {
    const health = await (await fetch(base + "/api/health")).json() as any;
    assert.equal(health.agente, "ara2025");
    const demo = await (await fetch(base + "/api/demo")).json() as any;
    assert.equal(demo.summary.count, 5);
    const post = await (await fetch(base + "/api/plan", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: [{ name: "x", payload_t: 200, cycle_min: 30, grade_pct: 5, fuel_l: 80, trucks: 5 }] }),
    })).json() as any;
    assert.equal(post.summary.count, 1);
  } finally {
    server.close();
  }
});
