// The Lost Sock Status Update.
// A status update from a lost sock: it has ended up as a child's
// hand puppet, and it has something to say about it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a status update in the voice of a lost sock.
const ENTRY =
  "Somehow I'm a puppet now. The kid gave me googly eyes and a voice. My pair is still in the drawer, living a lie.";

// The gate: 1 to 120 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
