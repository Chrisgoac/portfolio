// Snapshot of my daily commits per project into src/data/commits.json.
// Run locally (the repos are private): node scripts/commits.mjs
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { homedir } from "node:os";

// Each series lists every repo that counts towards it; commits are deduplicated by hash.
const H = homedir();
const REPOS = {
  fagron: ["fagron", "backend-microservice", "genomics", "cve-checker", "laboratoryAPI", "UpLab"]
    .map((r) => `${H}/${r}`),
  doyclase: ["teacher-platform", "doyclase-app", "teacher-mobile-app"].map((r) => `${H}/Desktop/TeacherControlV2/${r}`),
  gestademy: [`${H}/gestademy`, `${H}/gestademy-landing`],
  xtrudecrafts: [`${H}/xtrudecrafts`],
  colibrishare: [`${H}/colibrishare`],
};
const ME = "Christian|chrisgoac|González";
const FROM = "2026-01-01";
const TO = "2026-12-31"; // the chart's copy says "in 2026"
const names = Object.keys(REPOS);

const perDay = {};
for (const [i, dirs] of Object.values(REPOS).entries()) {
  const seen = new Set();
  for (const dir of dirs) {
    const out = execFileSync("git", ["-C", dir, "log", "--all", "--no-merges", `--since=${FROM}`,
      "--extended-regexp", `--author=${ME}`, "--date=short", "--format=%H %ad"], { encoding: "utf8" });
    for (const line of out.split("\n").filter(Boolean)) {
      const [hash, d] = line.split(" ");
      if (seen.has(hash)) continue;
      seen.add(hash);
      (perDay[d] ??= names.map(() => 0))[i]++;
    }
  }
}

const days = [];
const today = new Date().toISOString().slice(0, 10);
const end = today < TO ? today : TO;
for (let t = new Date(FROM); t.toISOString().slice(0, 10) <= end; t.setUTCDate(t.getUTCDate() + 1)) {
  const d = t.toISOString().slice(0, 10);
  days.push([d, ...(perDay[d] ?? names.map(() => 0))]);
}
writeFileSync(new URL("../src/data/commits.json", import.meta.url), JSON.stringify({ series: names, days }) + "\n");
console.log(`${days.length} days, series: ${names.join(", ")}`);
