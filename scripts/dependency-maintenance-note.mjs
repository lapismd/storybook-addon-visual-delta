import { isDeepStrictEqual as equal } from "node:util";
import YAML from "yaml";

const firstParty = (name) => /^@(?:lapismd|lapis-notes)\//.test(name);
const controlled = (name) =>
  firstParty(name) ||
  /^(?:playwright|@playwright\/test|@changesets\/)/.test(name);
const fail = (reason) => {
  throw Error(`Dependency maintenance note: ${reason}`);
};
const version = (s) => {
  const m = /^(\^|~)?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.exec(s ?? "");
  return m ? { prefix: m[1] ?? "", parts: m.slice(2).map(Number) } : null;
};
const peers = (s) =>
  [...s.matchAll(/\((@(?:lapismd|lapis-notes)\/[^()]+)/g)]
    .map((m) => m[1])
    .sort();
const identity = (s) =>
  typeof s === "string" ? [s.split("(")[0], peers(s)] : s;
const clone = (v) => JSON.parse(JSON.stringify(v));
function firstPartyGraph(lock) {
  const packages = Object.fromEntries(
    Object.entries(lock.packages ?? {}).filter(([k]) => firstParty(k)),
  );
  const edges = new Set();
  for (const [key, row] of Object.entries(lock.snapshots ?? {})) {
    const primary = key.split("(")[0];
    const refs = ["dependencies", "optionalDependencies"].flatMap((type) =>
      Object.entries(row[type] ?? {})
        .filter(([name]) => firstParty(name))
        .map(([name, v]) => [type, name, identity(v)]),
    );
    if (firstParty(primary) || peers(key).length || refs.length)
      edges.add(
        JSON.stringify([
          firstParty(primary)
            ? primary
            : primary.slice(0, primary.lastIndexOf("@")),
          peers(key),
          refs.sort(),
        ]),
      );
  }
  const snapshots = Object.fromEntries(
    Object.entries(lock.snapshots ?? {}).filter(([k]) => firstParty(k)),
  );
  return { packages, snapshots, edges: [...edges].sort() };
}
function lockSettings(lock, manifest, names) {
  const { packages, snapshots, ...copy } = clone(lock);
  if (!equal(Object.keys(copy.importers ?? {}), ["."]))
    fail("only one root importer is supported");
  const root = copy.importers["."];
  for (const [type, entries] of Object.entries(root))
    for (const [name, row] of Object.entries(entries ?? {})) {
      if (!row || typeof row !== "object" || typeof row.version !== "string")
        fail("unknown importer evidence");
      if (type === "devDependencies" && names.includes(name)) {
        const spec = manifest.devDependencies[name],
          declared = version(spec),
          resolved = version(row.version.split("(")[0]);
        if (row.specifier !== spec || !declared || !resolved)
          fail("inconsistent selected importer");
        const [a, b, c] = declared.parts,
          [x, y, z] = resolved.parts;
        const supports =
          declared.prefix === "^"
            ? x === a &&
              (a > 0
                ? y > b || (y === b && z >= c)
                : y === b && (b > 0 ? z >= c : z === c))
            : declared.prefix === "~"
              ? x === a && y === b && z >= c
              : x === a && y === b && z === c;
        const pkg = lock.packages?.[`${name}@${resolved.parts.join(".")}`];
        if (
          !supports ||
          !/^sha512-[A-Za-z0-9+/]{86}==$/.test(pkg?.resolution?.integrity ?? "")
        )
          fail("selected registry identity is unverified");
        row.specifier = "<maintenance-range>";
        row.version = ["<maintenance-version>", peers(row.version)];
      } else if (type === "devDependencies")
        row.version = identity(row.version);
    }
  return copy;
}
/** Generates empty release intent only; it never qualifies product compatibility. */
export function prepareMaintenanceNote({
  number,
  files,
  before,
  after,
  lockBefore,
  lockAfter,
  existingNote,
}) {
  if (!Number.isSafeInteger(number) || number < 1) fail("invalid PR number");
  const path = `.changeset/dependency-maintenance-${number}.md`;
  if (files.some((p) => !["package.json", "pnpm-lock.yaml", path].includes(p)))
    fail("source or authored release intent requires manual review");
  const a = clone(before),
    b = clone(after),
    updates = [];
  if (
    !equal(
      Object.keys(a.devDependencies ?? {}).sort(),
      Object.keys(b.devDependencies ?? {}).sort(),
    )
  )
    fail("dependency addition or removal requires review");
  for (const name of Object.keys(a.devDependencies ?? {}).sort()) {
    const old = a.devDependencies[name],
      next = b.devDependencies[name];
    if (old === next) continue;
    if (
      controlled(name) ||
      !/^(?:@[a-z0-9._-]+\/)?[a-z0-9][a-z0-9._-]*$/.test(name)
    )
      fail("controlled tool requires source qualification");
    const from = version(old),
      to = version(next);
    if (!from || !to || from.prefix !== to.prefix)
      fail("unsupported dependency range transition");
    const [x, y, z] = from.parts,
      [u, v, w] = to.parts;
    if (u !== x || (x === 0 && v !== y) || v < y || (v === y && w <= z))
      fail("manual compatibility upgrade required");
    updates.push({ name, before: old, after: next });
    a.devDependencies[name] = b.devDependencies[name] = "<maintenance-range>";
  }
  if (!equal(a, b)) fail("public runtime, script or package metadata changed");
  if (!updates.length)
    return { needed: false, reason: "no development manifest change" };
  const previous = YAML.parse(lockBefore),
    candidate = YAML.parse(lockAfter);
  if (!equal(firstPartyGraph(previous), firstPartyGraph(candidate)))
    fail("first-party resolved graph changed");
  if (
    !equal(
      lockSettings(
        previous,
        before,
        updates.map((u) => u.name),
      ),
      lockSettings(
        candidate,
        after,
        updates.map((u) => u.name),
      ),
    )
  )
    fail("unrelated importer or lock settings changed");
  for (const [key, row] of Object.entries(candidate.packages ?? {}))
    if (
      !equal(previous.packages?.[key], row) &&
      (Object.keys(row.resolution ?? {}).length !== 1 ||
        !/^sha512-[A-Za-z0-9+/]{86}==$/.test(row.resolution.integrity ?? ""))
    )
      fail("changed package lacks registry-only integrity");
  const content = `---\n---\n\nMaintain compatible development dependencies; no public runtime release is required.\n\n${updates.map((u) => `- ${u.name}: ${u.before} to ${u.after}.`).join("\n")}\n`;
  if (existingNote !== undefined && existingNote !== content)
    fail("existing maintenance note is not owned output");
  return { needed: existingNote === undefined, path, content, updates };
}
