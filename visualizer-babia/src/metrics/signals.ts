export type Signals = {
  lines: number;
  ifs: number;
  loops: number;
  switches: number;
  cases: number;
  functions: number;
  classes: number;
  imports: number;
  trys: number;
  catches: number;
};

export function computeSignals(content: string): Signals {
  const lines = content.split(/\r?\n/).length;

  const ifs = (content.match(/\bif\b/g) || []).length;
  const loops = (content.match(/\b(for|while)\b/g) || []).length;
  const switches = (content.match(/\bswitch\b/g) || []).length;
  const cases = (content.match(/\bcase\b/g) || []).length;

  const functions =
    (content.match(/\bfunction\b/g) || []).length +
    (content.match(/=>/g) || []).length;

  const classes = (content.match(/\bclass\b/g) || []).length;
  const imports = (content.match(/\b(import|require)\b/g) || []).length;

  const trys = (content.match(/\btry\b/g) || []).length;
  const catches = (content.match(/\bcatch\b/g) || []).length;

  return { lines, ifs, loops, switches, cases, functions, classes, imports, trys, catches };
}