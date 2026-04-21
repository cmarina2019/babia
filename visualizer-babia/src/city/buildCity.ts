import * as fs from "fs";
import * as path from "path";
import { getFiles } from "../fs/fileWalker";
import { computeSignals } from "../metrics/signals";
import { scoreForStep, clamp } from "../metrics/scoring";
import type { CityItem } from "./types";

const ALLOWED_EXT = new Set([".js", ".ts", ".py", ".json"]);

export function buildCity(root: string, steps: number): CityItem[] {
  const files = getFiles(root, { limit: 250 });
  const city: any[] = [];

  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (!ALLOWED_EXT.has(ext)) continue;

    let content = "";
    try {
      content = fs.readFileSync(file, "utf8");
    } catch {
      continue;
    }

    const rel = path.relative(root, file).replace(/\\/g, "/"); // id único por archivo
    const name = path.basename(file);
    const signals = computeSignals(content);

    // ✅ Layout estable (no cambia con el tiempo)
    const area = clamp(signals.lines / 140, 0.8, 2.6);              // base
    const height = clamp(Math.log2(signals.lines + 1), 1.0, 8.0);   // altura base

    for (let t = 1; t <= steps; t++) {
      const level = scoreForStep(signals, t); // 0..100, cambia con step

      city.push({
        id: rel,
        name,
        time: `step-${t}`,

        // boats
        area,
        height,

        // ✅ lo que evoluciona (para colorear)
        level
      });
    }
  }

  return city as CityItem[];
}