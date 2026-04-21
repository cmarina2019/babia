import * as fs from "fs";
import * as path from "path";

const DEFAULT_IGNORED = ["node_modules", ".git", "dist", "out", ".vscode"];

export function getFiles(
  dir: string,
  options?: { ignored?: string[]; limit?: number },
  out: string[] = []
) {
  const ignored = options?.ignored ?? DEFAULT_IGNORED;
  const limit = options?.limit ?? 250;

  if (out.length >= limit) return out;

  let entries: string[] = [];
  try {
    entries = fs.readdirSync(dir);
  } catch {
    return out;
  }

  for (const e of entries) {
    const full = path.join(dir, e);
    if (ignored.some(i => full.includes(i))) continue;

    try {
      const stat = fs.statSync(full);
      if (stat.isDirectory()) {
        getFiles(full, options, out);
      } else {
        out.push(full);
      }
    } catch {
      continue;
    }

    if (out.length >= limit) break;
  }

  return out;
}