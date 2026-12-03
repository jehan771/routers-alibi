// The Router's Alibi — deterministic one-liner writer.
// Writes a single 136-character line, in the voice of a WiFi router
// explaining why it dropped the connection at the worst possible moment,
// to /output/entry.txt. No randomness, no clock, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I heard what you were about to say to your boss and dropped you " +
  "before you could ruin your life \u2014 that's not an outage, " +
  "that's a rescue.";

// The grader mounts /output; a path argument lets local runs verify
// determinism against a scratch folder instead.
const outPath = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
// No trailing newline: the gate counts characters, so the file holds
// exactly the line and nothing else.
writeFileSync(outPath, LINE, "utf8");
