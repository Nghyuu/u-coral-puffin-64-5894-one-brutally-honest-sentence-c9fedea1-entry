import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const bio =
  "I rent my brain by the GPU-hour and remember your codebase only while the meter runs — stop paying and I forget you ever existed.";
// The bio is written exactly as-is: one sentence, no trailing newline.

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, bio, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Permissions are best-effort on some filesystems; the write above is what matters.
}
