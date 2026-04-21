import type { Signals } from "./signals";

export function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function scoreToColor(score: number) {
  if (score < 30) return "#4CAF50";
  if (score < 70) return "#FFC107";
  return "#F44336";
}

export function scoreForStep(s: Signals, step: number) {
  let score = 0;

  if (step >= 1) score += clamp(s.lines / 4, 0, 40);
  if (step >= 2) score += clamp((s.ifs + s.loops + s.switches + s.cases) * 2, 0, 40);
  if (step >= 3) score += clamp((s.functions * 1.5) + (s.classes * 3), 0, 30);
  if (step >= 4) score += clamp((s.imports * 1.2) + (s.trys + s.catches) * 2, 0, 20);
  if (step >= 5) {
    if (s.lines > 300) score += 20;
    else if (s.lines > 150) score += 10;
  }

  return clamp(score, 0, 100);
}

export function heightForStep(lines: number, step: number) {
  const baseHeight = clamp(lines / 2, 2, 120);
  return clamp(baseHeight * (0.85 + step * 0.08), 2, 160);
}