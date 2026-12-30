// 1 thermos lid, 156 characters, 2 shirts claimed: the bus explains itself.
// Writes the single excuse sentence to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I saw you waving, but the man in the third row was balancing tomato soup in his thermos lid, and my brakes have already claimed two of his shirts this week.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n");
