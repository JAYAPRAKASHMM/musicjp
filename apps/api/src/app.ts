import { createServer, type IncomingMessage, type ServerResponse } from "node:http";

function sendJson(response: ServerResponse, status: number, body: unknown): void {
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff"
  });
  response.end(JSON.stringify(body));
}

export function createApp() {
  return createServer((request: IncomingMessage, response: ServerResponse) => {
    const url = new URL(request.url ?? "/", "http://localhost");
    if (request.method === "GET" && url.pathname === "/api/health") {
      sendJson(response, 200, { status: "ok", service: "musicjp-api", version: "2.0.0" });
      return;
    }
    sendJson(response, 404, {
      error: { code: "NOT_FOUND", message: "Route not found.", retryable: false }
    });
  });
}

export function startServer(port = Number(process.env.PORT ?? 3001), host = process.env.HOST ?? "127.0.0.1") {
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535.");
  }
  const server = createApp();
  server.listen(port, host);
  return server;
}
