// Local JSON API + dashboard for ARA 2025, bound to 127.0.0.1 only.
import { createServer, type Server } from "node:http";
import { demoPayload, payload, type Item } from "./core.ts";
import { PAGE } from "./pagina.ts";

export const PORT = 20250;

export function startServer(port: number = PORT): Server {
  const server = createServer((req, res) => {
    const send = (code: number, body: string, type = "application/json") => {
      res.writeHead(code, { "Content-Type": type + "; charset=utf-8" });
      res.end(body);
    };
    if (req.method === "GET" && req.url === "/") return send(200, PAGE, "text/html");
    if (req.method === "GET" && req.url === "/api/health")
      return send(200, JSON.stringify({ ok: true, agente: "ara2025", porta: PORT }));
    if (req.method === "GET" && req.url === "/api/demo")
      return send(200, JSON.stringify(demoPayload()));
    if (req.method === "POST" && req.url === "/api/plan") {
      let data = "";
      req.on("data", (chunk) => (data += chunk));
      req.on("end", () => {
        try {
          const parsed = JSON.parse(data || "{}") as { items?: Item[] };
          if (!Array.isArray(parsed.items)) throw new Error("items must be a list");
          send(200, JSON.stringify(payload(parsed.items)));
        } catch (err) {
          send(400, JSON.stringify({ error: String(err) }));
        }
      });
      return;
    }
    send(404, JSON.stringify({ error: "not found" }));
  });
  server.listen(port, "127.0.0.1");
  return server;
}
