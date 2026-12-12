import assert from "node:assert/strict";
import test from "node:test";
import YAML from "yaml";
import { prepareMaintenanceNote } from "./dependency-maintenance-note.mjs";
const integrity = "sha512-" + Buffer.alloc(64, 9).toString("base64");
function fixture() {
  const manifest = (v) => ({
    name: "addon",
    version: "0.1.5",
    scripts: { test: "vitest run" },
    devDependencies: { storybook: v },
  });
  const lock = (v) => ({
    lockfileVersion: "9.0",
    settings: { autoInstallPeers: true },
    importers: {
      ".": { devDependencies: { storybook: { specifier: v, version: v } } },
    },
    packages: { [`storybook@${v}`]: { resolution: { integrity } } },
    snapshots: { [`storybook@${v}`]: {} },
  });
  return {
    number: 106,
    files: ["package.json", "pnpm-lock.yaml"],
    before: manifest("10.6.9"),
    after: manifest("10.6.10"),
    lockBefore: YAML.stringify(lock("10.6.9")),
    lockAfter: YAML.stringify(lock("10.6.10")),
  };
}
test("a compatible pinned development patch gets deterministic empty release intent", () => {
  const f = fixture(),
    before = structuredClone(f),
    note = prepareMaintenanceNote(f);
  assert.equal(note.needed, true);
  assert.match(note.content, /^---\n---\n/);
  assert.equal(
    prepareMaintenanceNote({
      ...f,
      files: [...f.files, note.path],
      existingNote: note.content,
    }).needed,
    false,
  );
  assert.deepEqual(f, before);
});
for (const [name, mutate] of [
  ["major", (f) => (f.after.devDependencies.storybook = "11.0.3")],
  ["runtime", (f) => (f.after.dependencies = { runtime: "1.0.0" })],
  ["script", (f) => (f.after.scripts.test = "execute-candidate")],
  ["addition", (f) => (f.after.devDependencies.extra = "1.0.0")],
  ["source file", (f) => f.files.push("src/manager.tsx")],
  ["authored note", (f) => (f.existingNote = "---\naddon: major\n---\n")],
  [
    "first-party identity",
    (f) => {
      const l = YAML.parse(f.lockAfter);
      l.packages["@lapis-notes/api@0.12.0"] = { resolution: { integrity } };
      f.lockAfter = YAML.stringify(l);
    },
  ],
  [
    "first-party edge",
    (f) => {
      const l = YAML.parse(f.lockAfter);
      l.snapshots["storybook@10.6.10"].dependencies = {
        "@lapis-notes/api": "0.12.0",
      };
      f.lockAfter = YAML.stringify(l);
    },
  ],
  [
    "external resolution",
    (f) => {
      const l = YAML.parse(f.lockAfter);
      l.packages["storybook@10.6.10"].resolution = {
        tarball: "file:/unreviewed",
      };
      f.lockAfter = YAML.stringify(l);
    },
  ],
  [
    "lock settings",
    (f) => {
      const l = YAML.parse(f.lockAfter);
      l.settings.autoInstallPeers = false;
      f.lockAfter = YAML.stringify(l);
    },
  ],
])
  test(`rejects ${name} without changing candidate inputs`, () => {
    const f = fixture();
    mutate(f);
    const before = structuredClone(f);
    assert.throws(() => prepareMaintenanceNote(f));
    assert.deepEqual(f, before);
  });
for (const name of [
  "@changesets/cli",
  "@changesets/changelog-github",
  "playwright",
  "@playwright/test",
  "@lapismd/design-core",
])
  test(`never prepares a note for controlled ${name}`, () => {
    const f = fixture();
    f.before.devDependencies = { [name]: "1.0.0" };
    f.after.devDependencies = { [name]: "1.0.1" };
    assert.throws(() => prepareMaintenanceNote(f), /controlled tool/);
  });

test("caret zero-zero cannot select a later patch outside its declared range", () => {
  const f = fixture();
  f.before.devDependencies.storybook = "^0.0.1";
  f.after.devDependencies.storybook = "^0.0.2";
  for (const [key, spec, resolved] of [
    ["lockBefore", "^0.0.1", "0.0.1"],
    ["lockAfter", "^0.0.2", "0.0.3"],
  ]) {
    const l = YAML.parse(f[key]);
    l.importers["."].devDependencies.storybook = {
      specifier: spec,
      version: resolved,
    };
    l.packages = { [`storybook@${resolved}`]: { resolution: { integrity } } };
    l.snapshots = { [`storybook@${resolved}`]: {} };
    f[key] = YAML.stringify(l);
  }
  assert.throws(() => prepareMaintenanceNote(f), /registry identity/);
});
test("first-party snapshots retain external dependencies and complete peer contexts", () => {
  const f = fixture();
  for (const key of ["lockBefore", "lockAfter"]) {
    const l = YAML.parse(f[key]);
    l.packages["@lapismd/example@1.0.0"] = { resolution: { integrity } };
    l.snapshots["@lapismd/example@1.0.0"] = {
      dependencies: { external: key === "lockBefore" ? "1.0.0" : "1.0.1" },
    };
    f[key] = YAML.stringify(l);
  }
  assert.throws(() => prepareMaintenanceNote(f), /first-party resolved graph/);
});
test("runtime importer peer identities cannot change beside a development update", () => {
  const f = fixture();
  for (const key of ["lockBefore", "lockAfter"]) {
    const l = YAML.parse(f[key]);
    l.importers["."].dependencies = {
      runtime: {
        specifier: "1.0.0",
        version: `1.0.0(peer@${key === "lockBefore" ? "1.0.0" : "1.0.1"})`,
      },
    };
    f[key] = YAML.stringify(l);
  }
  assert.throws(() => prepareMaintenanceNote(f), /unrelated importer/);
});
