import {
  appendFileSync,
  lstatSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { isAbsolute, join } from "node:path";
import {
  githubMaintenanceClient,
  readMaintenancePlan,
  writeMaintenancePlan,
} from "./dependency-maintenance-github.mjs";

const directory = process.env.RUNNER_TEMP;
if (!directory || !isAbsolute(directory))
  throw Error("Runner temporary directory required");
const path = join(directory, "visual-delta-maintenance-note.json");
const client = githubMaintenanceClient({
  readToken: process.env.GITHUB_TOKEN,
  writeToken: process.env.LAPIS_NOTE_WRITE_TOKEN,
});
const number = process.env.MAINTENANCE_PR_NUMBER;
if (!/^[1-9]\d*$/.test(number ?? ""))
  throw Error("A numeric pull request is required");
const identity = {
  repository: process.env.GITHUB_REPOSITORY,
  number: Number(number),
  expectedBase: process.env.MAINTENANCE_BASE,
  expectedHead: process.env.MAINTENANCE_HEAD || undefined,
};
let result;
if (process.argv[2] === "prepare") {
  result = await readMaintenancePlan({
    ...identity,
    read: client.read,
  });
  writeFileSync(path, JSON.stringify(result), { flag: "wx", mode: 0o600 });
  if (!process.env.GITHUB_OUTPUT)
    throw Error("Workflow output destination required");
  appendFileSync(process.env.GITHUB_OUTPUT, `needed=${result.needed}\n`);
} else if (process.argv[2] === "write") {
  const stat = lstatSync(path);
  if (!stat.isFile() || stat.size > 32768)
    throw Error("Invalid preparation file");
  result = await writeMaintenancePlan({
    plan: JSON.parse(readFileSync(path, "utf8")),
    identity,
    ...client,
  });
} else throw Error("Expected prepare or write");
const message =
  result.reason ??
  "Compatible development update requires one empty maintenance note";
console.log(message);
if (process.env.GITHUB_STEP_SUMMARY)
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${message}\n`);
