// CLI for ARA 2025: demo, plan, grafico, serve, --version.
import { readFileSync, writeFileSync } from "node:fs";
import { demoText, payload, type Item } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { PORT, startServer } from "./servidor.ts";

const USAGE = "usage: ara2025 [demo|plan <file.json>|grafico [path]|serve|--version] [--lang en|pt|es]";
const args = process.argv.slice(2);
const li = args.indexOf("--lang");
if (li >= 0) {
  if (!["en", "pt", "es"].includes(args[li + 1] ?? "")) { console.error(USAGE); process.exit(2); }
  args.splice(li, 2);
}
const cmd = args[0] ?? "demo";
if (cmd === "demo") console.log(demoText());
else if (cmd === "--version") console.log("ara2025 1.0.0");
else if (cmd === "plan") {
  if (!args[1]) { console.error(USAGE); process.exit(2); }
  const data = JSON.parse(readFileSync(args[1], "utf-8")) as { items?: Item[] };
  console.log(JSON.stringify(payload(data.items ?? []), null, 2));
} else if (cmd === "grafico") {
  if (args[1]) writeFileSync(args[1], graficoSvg());
  else process.stdout.write(graficoSvg());
} else if (cmd === "serve") {
  startServer();
  console.log(`ARA 2025 at http://127.0.0.1:${PORT} (Ctrl+C to stop)`);
} else { console.error(USAGE); process.exit(2); }
