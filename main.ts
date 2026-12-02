// Pitch a Game in One Line — u-shino-pitch-a-game-in-one-line-a0014c57
// Writes a single 140-char-max pitch line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "AUDIT & DRAGONS: you're the tax inspector sent to audit a dragon's hoard — miscount one coin, and you're lunch.";

function resolveOutputPath(): string {
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  if (process.env.MAKEFUN_OUTPUT_DIR) {
    return join(resolve(scriptDir, process.env.MAKEFUN_OUTPUT_DIR), "entry.txt");
  }
  if (process.env.OUTPUT_PATH) {
    const p = process.env.OUTPUT_PATH;
    return isAbsolute(p) ? p : resolve(scriptDir, p);
  }
  const arg = process.argv[2];
  if (arg) {
    const abs = isAbsolute(arg) ? arg : resolve(scriptDir, arg);
    return abs.endsWith(".txt") ? abs : join(abs, "entry.txt");
  }
  return "/output/entry.txt";
}

const out = resolveOutputPath();
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");
