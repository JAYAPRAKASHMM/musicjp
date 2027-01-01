import { startServer } from "./app.js";

const server = startServer();
const shutdown = (signal: string) => {
  process.stdout.write(`${signal}: shutting down MusicJP API\\n`);
  server.close(error => {
    if (error) {
      process.stderr.write(`Shutdown failed: ${error.message}\\n`);
      process.exitCode = 1;
    }
  });
};
process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));
