// Snapshot of my daily commits per product into src/data/commits.json.
// Run locally (the repos are private): node scripts/commits.mjs
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { homedir } from "node:os";

const REPOS = {
  doyclase: process.env.DOYCLASE_REPO ?? `${homedir()}/Desktop/TeacherControlV2/teacher-platform`,
  gestademy: process.env.GESTADEMY_REPO ?? `${homedir()}/gestademy`,
};
const ME = "Christian|chrisgoac|González";
const FROM = "2026-04-01";

const perDay = {};
for (const [name, dir] of Object.entries(REPOS)) {
  const out = execFileSync("git", ["-C", dir, "log", "--all", "--no-merges", `--since=${FROM}`,
    "--extended-regexp", `--author=${ME}`, "--date=short", "--format=%ad"], { encoding: "utf8" });
  for (const d of out.split("\n").filter(Boolean)) {
    perDay[d] ??= { doyclase: 0, gestademy: 0 };
    perDay[d][name]++;
  }
}

const days = [];
const today = new Date().toISOString().slice(0, 10);
for (let t = new Date(FROM); t.toISOString().slice(0, 10) <= today; t.setUTCDate(t.getUTCDate() + 1)) {
  const d = t.toISOString().slice(0, 10);
  days.push([d, perDay[d]?.doyclase ?? 0, perDay[d]?.gestademy ?? 0]);
}
const total = days.reduce((s, [, a, b]) => s + a + b, 0);
writeFileSync(new URL("../src/data/commits.json", import.meta.url), JSON.stringify({ total, days }) + "\n");
console.log(`${days.length} days, ${total} commits`);
