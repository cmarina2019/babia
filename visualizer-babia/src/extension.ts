import * as vscode from "vscode";
import { buildCity } from "./city/buildCity";
import type { CityResponse } from "./city/types";
import { startServer, stopServer, type ServerState } from "./server/httpServer";

const STEPS = 5;

let cityA: CityResponse = { meta: { steps: STEPS }, data: [] };
let cityB: CityResponse = { meta: { steps: STEPS }, data: [] };

const serverState: ServerState = {};

function loadCityA() {
  const folders = vscode.workspace.workspaceFolders;
  if (!folders?.[0]) return;
  const root = folders[0].uri.fsPath;

  cityA = { meta: { steps: STEPS }, data: buildCity(root, STEPS) };
}

async function loadCityB() {
  const uri = await vscode.window.showOpenDialog({
    canSelectFolders: true,
    canSelectMany: false,
    openLabel: "Selecciona Proyecto B"
  });
  if (!uri?.[0]) return false;

  cityB = { meta: { steps: STEPS }, data: buildCity(uri[0].fsPath, STEPS) };
  return true;
}

export function activate(context: vscode.ExtensionContext) {
  const cmd = vscode.commands.registerCommand(
    "babia-xr-visualizer.compareProjects",
    async () => {
      loadCityA();

      const ok = await loadCityB();
      if (!ok) {
        vscode.window.showErrorMessage("No seleccionaste proyecto B");
        return;
      }

      const url = await startServer(context, serverState, {
        getCityA: () => cityA,
        getCityB: () => cityB
      });

      vscode.env.openExternal(vscode.Uri.parse(url));
    }
  );

  context.subscriptions.push(cmd);
}

export function deactivate() {
  stopServer(serverState);
}