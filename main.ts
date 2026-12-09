// The funniest thing your phone would say if it could talk.
// One line, in the phone's own voice: it turns the owner's complaint
// about storage back on the owner.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You say I'm out of storage, but you're the one keeping 4,000 screenshots of people who stopped replying — I'm not full, I'm evidence.";

const outDir = "/output";

// The gate only accepts 1-200 characters, so fail loudly instead of
// writing a line the scorer would refuse.
if (LINE.length < 1 || LINE.length > 200) {
  console.error(`Line is ${LINE.length} characters; the gate needs 1-200.`);
  process.exit(1);
}

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
} catch (error) {
  console.error("Failed to write /output/entry.txt:", error);
  process.exit(1);
}
