import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Last Wave: a lighthouse keeper rewinds one wave at a time to save a
// drowning town, and every rescue costs the town a memory it can never
// get back. One line, one pitch, written exactly as judged.
const PITCH =
  "The Last Wave: rewind one wave at a time to save a drowning town \u2014 every rescue you make erases a memory forever.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
