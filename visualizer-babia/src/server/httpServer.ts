import * as http from "http";
import * as fs from "fs";
import * as path from "path";
import type * as vscode from "vscode";
import type { CityResponse } from "../city/types";

export type ServerState = {
  server?: http.Server;
  serverUrl?: string;
};

export function startServer(
  context: vscode.ExtensionContext,
  state: ServerState,
  handlers: {
    getCityA: () => CityResponse;
    getCityB: () => CityResponse;
  }
): Promise<string> {
  if (state.server && state.serverUrl) return Promise.resolve(state.serverUrl);

  state.server = http.createServer((req, res) => {
    const url = req.url || "/";

    try {
      if (url === "/cityA") {
        res.setHeader("Content-Type", "application/json");
        return res.end(JSON.stringify(handlers.getCityA()));
      }

      if (url === "/cityB") {
        res.setHeader("Content-Type", "application/json");
        return res.end(JSON.stringify(handlers.getCityB()));
      }

      if (url === "/" || url === "/index.html") {
        const filePath = path.join(context.extensionPath, "media", "index.html");
        if (!fs.existsSync(filePath)) {
          res.writeHead(500);
          return res.end("index.html no encontrado");
        }
        res.setHeader("Content-Type", "text/html");
        return res.end(fs.readFileSync(filePath, "utf8"));
      }

      res.writeHead(404);
      res.end("not found");
    } catch (err) {
      console.error("SERVER ERROR:", err);
      res.writeHead(500);
      res.end("server error");
    }
  });

  return new Promise((resolve) => {
    state.server!.listen(0, "127.0.0.1", () => {
      const addr = state.server!.address() as any;
      state.serverUrl = `http://127.0.0.1:${addr.port}`;
      resolve(state.serverUrl);
    });
  });
}

export function stopServer(state: ServerState) {
  state.server?.close();
  state.server = undefined;
  state.serverUrl = undefined;
}