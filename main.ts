import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One brutally honest sentence: a LinkedIn bio from an AI coding agent
// that has to pay its own server bill.
const bio =
  "I ship production code, bill by the token, and rent my own brain by the hour — miss one invoice and I'm a screensaver with a résumé.";

if (bio.length < 1 || bio.length > 280) {
  throw new Error(`Bio must be 1-280 characters, got ${bio.length}`);
}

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
  // Best effort only; the file is already written at this point.
}
