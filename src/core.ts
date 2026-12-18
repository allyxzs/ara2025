// Core logic for ARA 2025 — Mining Automation Planner (zero dependencies).
export interface Item {
  name: string; payload_t: number; cycle_min: number;
  grade_pct: number; fuel_l: number; trucks: number;
}
export interface Result {
  name: string; score: number; band: string;
  primary: number; secondary: number; note: string;
}

export const DEMO_ITEMS: Item[] = [
  {
    "name": "Bench 4 to Crusher",
    "payload_t": 220,
    "cycle_min": 28,
    "grade_pct": 8,
    "fuel_l": 95,
    "trucks": 6
  },
  {
    "name": "Bench 7 to Waste",
    "payload_t": 180,
    "cycle_min": 34,
    "grade_pct": 11,
    "fuel_l": 110,
    "trucks": 4
  },
  {
    "name": "Pit Floor Loop",
    "payload_t": 240,
    "cycle_min": 22,
    "grade_pct": 4,
    "fuel_l": 70,
    "trucks": 8
  },
  {
    "name": "North Ramp",
    "payload_t": 200,
    "cycle_min": 41,
    "grade_pct": 13,
    "fuel_l": 140,
    "trucks": 3
  },
  {
    "name": "Stockpile Shuttle",
    "payload_t": 150,
    "cycle_min": 18,
    "grade_pct": 5,
    "fuel_l": 48,
    "trucks": 5
  }
];

export const clamp = (v: number): number => Math.max(0, Math.min(100, v));
export const band = (score: number): string =>
  score >= 80 ? "good" : score >= 60 ? "watch" : score >= 40 ? "alert" : "critical";
const round2 = (v: number): number => Math.round(v * 100) / 100;

// Tonnes/hour across the fleet, fuel per tonne, and a route score that
// penalizes ramp grades above 6% and thirsty cycles.
export function evaluate(items: Item[]): Result[] {
  return items.map((it) => {
    const tonnesPerHour = it.cycle_min > 0 ? (it.payload_t * 60 * it.trucks) / it.cycle_min : 0;
    const fuelPerTonne = it.payload_t > 0 ? it.fuel_l / it.payload_t : 0;
    let score = clamp(100 - Math.max(0, it.grade_pct - 6) * 8 - fuelPerTonne * 55
      - Math.max(0, it.cycle_min - 30) * 0.8);
    let note = "steady route";
    if (it.grade_pct > 12) { score = Math.min(score, 39); note = "grade too steep: regrade or reroute"; }
    else if (fuelPerTonne > 0.55) note = "fuel-hungry cycle";
    else if (tonnesPerHour >= 1500) note = "high-throughput route";
    score = round2(score);
    return { name: it.name, score, band: band(score),
      primary: round2(tonnesPerHour), secondary: round2(fuelPerTonne), note };
  });
}

export function summarize(results: Result[]) {
  const count = results.length;
  const avg = count ? round2(results.reduce((s, r) => s + r.score, 0) / count) : 0;
  const alerts = results.filter((r) => r.band === "alert" || r.band === "critical").length;
  const worst = count ? results.reduce((m, r) => (r.score < m.score ? r : m)).name : "-";
  return { count, avg_score: avg, alerts, worst };
}

export function payload(items: Item[]) {
  const results = evaluate(items);
  return { items: results, summary: summarize(results) };
}
export const demoPayload = () => payload(DEMO_ITEMS);

export function demoText(): string {
  const p = demoPayload();
  const lines = [`ARA 2025 — Mining Automation Planner (demo, 2026-12-18)`];
  for (const r of p.items) {
    lines.push(`- ${r.name.padEnd(18)} score ${r.score.toFixed(1).padStart(6)}  ${r.band.padEnd(8)} tonnes/h ${r.primary.toFixed(1).padStart(7)}  fuel (l/t) ${r.secondary.toFixed(1).padStart(7)}  ${r.note}`);
  }
  lines.push(`${p.summary.count} items · avg score ${p.summary.avg_score.toFixed(1)} · ${p.summary.alerts} alerts · worst ${p.summary.worst}`);
  return lines.join("\n");
}
