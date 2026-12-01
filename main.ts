import { mkdirSync, writeFileSync } from "node:fs";

// One first-person line in the washing machine's voice: wounded, dramatic,
// and unmistakably from inside the drum.
const entry =
  "I spin at 1,200 RPM for forty minutes and you still yank my door open mid-spin like I've been napping in here.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
