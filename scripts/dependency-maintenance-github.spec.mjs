import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import YAML from "yaml";
import {
  githubMaintenanceClient,
  maintenanceRepository as repository,
  readMaintenancePlan,
  writeMaintenancePlan,
} from "./dependency-maintenance-github.mjs";

const base = "a".repeat(40),
  head = "b".repeat(40),
  directory = "c".repeat(40);
const integrity = "sha512-" + Buffer.alloc(64, 7).toString("base64");
function fixture() {
  const objects = new Map(),
    calls = [];
  const add = (path, content) => {
    const bytes = Buffer.from(content),
      sha = createHash("sha1")
        .update(`blob ${bytes.length}\0`)
        .update(bytes)
        .digest("hex");
    objects.set(sha, {
      sha,
      size: bytes.length,
      encoding: "base64",
      content: bytes.toString("base64"),
    });
    return { path, sha, size: bytes.length, mode: "100644", type: "blob" };
  };
  const manifest = (version) =>
    JSON.stringify({
      name: "addon",
      version: "0.1.5",
      devDependencies: { storybook: version },
    });
  const lock = (version) =>
    YAML.stringify({
      lockfileVersion: "9.0",
      importers: {
        ".": {
          devDependencies: { storybook: { specifier: version, version } },
        },
      },
      packages: { [`storybook@${version}`]: { resolution: { integrity } } },
      snapshots: { [`storybook@${version}`]: {} },
    });
  const before = [
    add("package.json", manifest("10.6.9")),
    add("pnpm-lock.yaml", lock("10.6.9")),
  ];
  const after = [
    add("package.json", manifest("10.6.10")),
    add("pnpm-lock.yaml", lock("10.6.10")),
    { path: ".changeset", type: "tree", mode: "040000", sha: directory },
  ];
  const notes = [],
    files = ["package.json", "pnpm-lock.yaml"].map((filename) => ({
      filename,
      status: "modified",
    }));
  const pr = {
    number: 106,
    state: "open",
    user: { login: "dependabot[bot]", type: "Bot" },
    changed_files: 2,
    base: { sha: base, ref: "main", repo: { full_name: repository, id: 123 } },
    head: {
      sha: head,
      ref: "dependabot/npm_and_yarn/storybook-10.6.10",
      repo: { full_name: repository, id: 123 },
    },
  };
  let truncate = false;
  const read = async (path) => {
    calls.push(path);
    if (path.endsWith("/pulls/106")) return structuredClone(pr);
    if (path.includes("/files?")) return structuredClone(files);
    for (const [sha, entries] of [
      [base, before],
      [head, after],
      [directory, notes],
    ])
      if (path.endsWith(`/git/trees/${sha}`))
        return { truncated: truncate, tree: structuredClone(entries) };
    const sha = path.split("/").at(-1);
    if (objects.has(sha)) return structuredClone(objects.get(sha));
    throw Error("Unexpected API path");
  };
  return {
    repository,
    number: 106,
    expectedBase: base,
    expectedHead: head,
    read,
    pr,
    files,
    before,
    after,
    calls,
    objects,
    truncate: () => {
      truncate = true;
    },
    note: (content) => {
      notes.push(add("dependency-maintenance-106.md", content));
      files.push({
        filename: ".changeset/dependency-maintenance-106.md",
        status: "added",
      });
      pr.changed_files = 3;
    },
  };
}
test("trusted read treats exact Git blobs as data; writer adds only one expected-head note", async () => {
  const f = fixture(),
    plan = await readMaintenancePlan(f),
    commits = [];
  assert.equal(plan.needed, true);
  const result = await writeMaintenancePlan({
    plan,
    read: f.read,
    identity: f,
    commit: async (input) => {
      commits.push(input);
      return { oid: "d".repeat(40) };
    },
  });
  assert.equal(commits.length, 1);
  assert.equal(commits[0].expectedHeadOid, head);
  assert.equal(commits[0].branch.repositoryNameWithOwner, repository);
  assert.deepEqual(Object.keys(commits[0].fileChanges), ["additions"]);
  assert.deepEqual(commits[0].fileChanges.additions, [
    { path: plan.path, contents: Buffer.from(plan.content).toString("base64") },
  ]);
  assert.match(result.reason, /ordinary pull-request CI/);
  assert.ok(f.calls.every((path) => path.startsWith(`/repos/${repository}/`)));
  f.note(plan.content);
  assert.equal((await readMaintenancePlan(f)).needed, false);
});
for (const [name, mutate] of [
  [
    "foreign repository",
    (f) => {
      f.repository = "other/repo";
    },
  ],
  [
    "human author",
    (f) => {
      f.pr.user.login = "maintainer";
    },
  ],
  [
    "non-bot identity",
    (f) => {
      f.pr.user.type = "User";
    },
  ],
  [
    "closed PR",
    (f) => {
      f.pr.state = "closed";
    },
  ],
  [
    "fork",
    (f) => {
      f.pr.head.repo.full_name = "fork/addon";
    },
  ],
  [
    "different repository ID",
    (f) => {
      f.pr.head.repo.id = 999;
    },
  ],
  [
    "wrong base",
    (f) => {
      f.pr.base.ref = "release";
    },
  ],
  [
    "wrong branch",
    (f) => {
      f.pr.head.ref = "feature/source";
    },
  ],
  [
    "stale base",
    (f) => {
      f.pr.base.sha = "e".repeat(40);
    },
  ],
  [
    "stale head",
    (f) => {
      f.pr.head.sha = "e".repeat(40);
    },
  ],
  [
    "too many files",
    (f) => {
      f.pr.changed_files = 4;
    },
  ],
  [
    "incomplete file list",
    (f) => {
      f.files.pop();
    },
  ],
  [
    "source path",
    (f) => {
      f.files[0].filename = "src/manager.tsx";
    },
  ],
  [
    "rename",
    (f) => {
      f.files[0].previous_filename = "source.json";
    },
  ],
  [
    "symlink blob",
    (f) => {
      f.after[0].mode = "120000";
    },
  ],
  [
    "oversized blob",
    (f) => {
      f.after[0].size = 3 * 1024 * 1024;
    },
  ],
  [
    "truncated tree",
    (f) => {
      f.truncate();
    },
  ],
  [
    "forged blob bytes",
    (f) => {
      f.objects.get(f.after[0].sha).content =
        Buffer.from("tampered").toString("base64");
    },
  ],
  [
    "authored maintenance note",
    (f) => {
      f.note("Authored release intent");
    },
  ],
])
  test(`holds ${name} without an API write`, async () => {
    const f = fixture();
    mutate(f);
    assert.equal((await readMaintenancePlan(f)).needed, false);
  });
test("an API outage remains actionable instead of being reported as a safe candidate", async () => {
  await assert.rejects(
    readMaintenancePlan({
      ...fixture(),
      read: async () => {
        throw Error("HTTP 503");
      },
    }),
    /503/,
  );
});
for (const name of ["content", "path", "branch", "number", "repository"])
  test(`writer refuses a modified ${name}`, async () => {
    const f = fixture(),
      plan = await readMaintenancePlan(f);
    plan[name] += "tampered";
    const result = await writeMaintenancePlan({
      plan,
      read: f.read,
      identity: f,
      commit: () => {
        assert.fail("must not write");
      },
    });
    assert.equal(result.needed, false);
    assert.match(result.reason, /modified plan/);
  });
test("writer re-reads the live head and never retries a rejected compare-and-swap", async () => {
  const f = fixture(),
    plan = await readMaintenancePlan(f);
  f.pr.head.sha = "e".repeat(40);
  assert.equal(
    (
      await writeMaintenancePlan({
        plan,
        read: f.read,
        identity: f,
        commit: () => assert.fail("stale head"),
      })
    ).needed,
    false,
  );
  f.pr.head.sha = head;
  let attempts = 0;
  await assert.rejects(
    writeMaintenancePlan({
      plan,
      read: f.read,
      identity: f,
      commit: async () => {
        attempts++;
        throw Error("expected head rejected");
      },
    }),
    /expected head/,
  );
  assert.equal(attempts, 1);
});
test("GitHub client separates readonly and writer tokens and prohibits redirects", async () => {
  const calls = [];
  const client = githubMaintenanceClient({
    readToken: "readonly-test",
    writeToken: "writer-test",
    request: async (url, options) => {
      calls.push({ url, options });
      return {
        ok: true,
        json: async () => ({
          data: { createCommitOnBranch: { commit: { oid: head } } },
        }),
      };
    },
  });
  await client.read(`/repos/${repository}/pulls/106`);
  await client.commit({ expectedHeadOid: head });
  assert.equal(calls[0].options.headers.authorization, "Bearer readonly-test");
  assert.equal(calls[1].options.headers.authorization, "Bearer writer-test");
  assert.ok(calls.every(({ options }) => options.redirect === "error"));
  assert.equal(
    JSON.parse(calls[1].options.body).variables.input.expectedHeadOid,
    head,
  );
});
test("workflow executes immutable trusted base only and mints after readonly preparation", () => {
  const workflow = YAML.parse(
    readFileSync(
      new URL(
        "../.github/workflows/dependency-maintenance-note.yml",
        import.meta.url,
      ),
      "utf8",
    ),
  );
  assert.equal(workflow.on.pull_request_target, undefined);
  assert.deepEqual(workflow.on.workflow_run, {
    workflows: ["Visual Delta CI"],
    types: ["completed"],
  });
  const gate = workflow.jobs.prepare.if;
  for (const guard of [
    "github.ref == 'refs/heads/main'",
    "github.event_name == 'workflow_run'",
    "github.event.action == 'completed'",
    "github.event.workflow_run.event == 'pull_request'",
    "github.event.workflow_run.name == 'Visual Delta CI'",
    "github.event.workflow_run.path == '.github/workflows/visual-delta-ci.yml'",
    "github.event.workflow_run.head_repository.full_name == github.repository",
    "github.event.workflow_run.pull_requests[0].number",
    "!github.event.workflow_run.pull_requests[1]",
    "github.event.workflow_run.pull_requests[0].head.sha == github.event.workflow_run.head_sha",
  ])
    assert.ok(gate.includes(guard), `missing trigger boundary: ${guard}`);
  assert.equal(workflow.jobs.prepare.env.MAINTENANCE_BASE, "${{ github.sha }}");
  assert.equal(
    workflow.jobs.prepare.env.MAINTENANCE_HEAD,
    "${{ github.event.workflow_run.head_sha }}",
  );
  assert.equal(workflow.on.pull_request, undefined);
  assert.deepEqual(workflow.permissions, {
    contents: "read",
    "pull-requests": "read",
    packages: "read",
  });
  const steps = workflow.jobs.prepare.steps;
  assert.equal(steps[0].with.ref, "${{ github.sha }}");
  assert.equal(steps[0].with["persist-credentials"], false);
  const prepare = steps.findIndex((step) => step.id === "preparation");
  const mint = steps.findIndex((step) => step.id === "note-app");
  assert.ok(mint > prepare);
  assert.equal(steps[mint].if, "steps.preparation.outputs.needed == 'true'");
  assert.equal(steps[mint].with.repositories, "storybook-addon-visual-delta");
  assert.equal(steps[mint].with["permission-contents"], "write");
  assert.equal(steps[mint].with["permission-pull-requests"], undefined);
  for (const step of steps)
    assert.doesNotMatch(
      step.run ?? "",
      /checkout|git (?:push|commit)|\bnpm (?:ci|install)|eval|head\.repo/,
    );
});
