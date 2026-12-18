// Deterministic score chart SVG for ARA 2025.
import { clamp, demoPayload, type Result } from "./core.ts";

export function graficoSvg(results: Result[] = demoPayload().items): string {
  const height = 64 + results.length * 44;
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 ${height}" font-family="sans-serif">`,
    `<rect width="720" height="${height}" fill="#0b1020"/>`,
    `<text x="24" y="34" fill="#e8eefc" font-size="19" font-weight="bold">ARA 2025 — score by item</text>`,
  ];
  results.forEach((r, i) => {
    const y = 56 + i * 44;
    const width = clamp(r.score) * 4.2;
    parts.push(`<text x="24" y="${y + 16}" fill="#a8b6d4" font-size="14">${esc(r.name)}</text>`);
    parts.push(`<rect x="210" y="${y}" width="${width.toFixed(1)}" height="20" rx="6" fill="#4ade80"/>`);
    parts.push(`<text x="${(218 + width).toFixed(1)}" y="${y + 16}" fill="#e8eefc" font-size="14">${r.score.toFixed(1)}</text>`);
  });
  parts.push("</svg>");
  return parts.join("\n") + "\n";
}
