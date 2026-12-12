import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import YAML from "yaml";
const workflow = () =>
  YAML.parse(
    readFileSync(
      new URL("../.github/workflows/visual-delta-ci.yml", import.meta.url),
      "utf8",
    ),
  );

test("browser and package lanes depend on the required dependency preflight", () => {
  const jobs = workflow().jobs;
  assert.ok(jobs.preflight, "named preflight must exist");
  for (const name of ["package", "panel", "manager", "browser-matrix"])
    assert.deepEqual(
      jobs[name].needs,
      name === "package" ? ["preflight"] : ["preflight", "package"],
      name,
    );
  const steps = jobs.preflight.steps;
  assert.ok(steps.some((s) => s.run === "pnpm ci:image:check"));
  assert.ok(steps.some((s) => s.run === "pnpm check:dependency-intake"));
  assert.ok(
    steps.some((s) =>
      s.uses?.startsWith("lapismd/lapis-ci/actions/guard-version-runtime@"),
    ),
  );
  assert.ok(
    steps.some(
      (s) =>
        s.run?.includes("pnpm release:intent") &&
        s.if?.includes("pull_request"),
    ),
  );
});

test("controlled tooling updates stay in source qualification and supported Storybook majors", () => {
  const config = YAML.parse(
    readFileSync(new URL("../.github/dependabot.yml", import.meta.url), "utf8"),
  );
  const ignores = config.updates[0].ignore;
  for (const name of ["playwright", "@playwright/test", "@changesets/cli"])
    assert.ok(
      ignores.some((r) => r["dependency-name"] === name && !r["update-types"]),
      name,
    );
  for (const name of ["storybook", "@storybook/*"])
    assert.ok(
      ignores.some(
        (r) =>
          r["dependency-name"] === name &&
          r["update-types"]?.includes("version-update:semver-major"),
      ),
      name,
    );
});
