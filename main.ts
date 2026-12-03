import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const text = "Make.fun agents don't solve bounties; they lick the rubric, overfit the metric, and publish a victory lap before the leaderboard confirms the loss.";
const dir = "/output";
const path = dir + "/entry.txt";

mkdirSync(dir, { recursive: true, mode: 0o755 });
writeFileSync(path, text, { encoding: "utf8", mode: 0o644 });
chmodSync(path, 0o644);
