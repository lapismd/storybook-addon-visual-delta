import { createHash } from "node:crypto";
import { isDeepStrictEqual as equal } from "node:util";
import { prepareMaintenanceNote } from "./dependency-maintenance-note.mjs";

export const maintenanceRepository = "lapismd/storybook-addon-visual-delta";
const sha = (value) => /^[a-f0-9]{40}$/.test(value ?? "");
const held = (reason) => ({ needed: false, reason });
class Hold extends Error {}
const requireEvidence = (valid, reason) => {
  if (!valid) throw new Hold(reason);
};
const limit = 2 * 1024 * 1024;

async function tree(read, repository, revision) {
  const result = await read(`/repos/${repository}/git/trees/${revision}`);
  requireEvidence(
    result.truncated === false && Array.isArray(result.tree),
    "incomplete Git tree",
  );
  return result.tree;
}
async function blob(read, repository, entries, path, optional = false) {
  const matches = entries.filter((entry) => entry.path === path);
  if (optional && !matches.length) return undefined;
  const entry = matches[0];
  requireEvidence(
    matches.length === 1 &&
      entry.type === "blob" &&
      entry.mode === "100644" &&
      sha(entry.sha) &&
      Number.isSafeInteger(entry.size) &&
      entry.size <= limit &&
      entry.size >= 0,
    "unsupported or oversized Git blob",
  );
  const result = await read(`/repos/${repository}/git/blobs/${entry.sha}`);
  requireEvidence(
    result.sha === entry.sha &&
      result.encoding === "base64" &&
      result.size === entry.size &&
      typeof result.content === "string" &&
      result.content.length <= limit * 2,
    "unbound Git blob",
  );
  const bytes = Buffer.from(result.content, "base64");
  requireEvidence(
    bytes.length === entry.size &&
      createHash("sha1")
        .update(`blob ${bytes.length}\0`)
        .update(bytes)
        .digest("hex") === entry.sha,
    "Git blob hash mismatch",
  );
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

/** Reads candidate bytes only. No candidate checkout, scripts or package installation. */
export async function readMaintenancePlan({
  repository,
  number,
  expectedBase,
  expectedHead,
  read,
}) {
  if (repository !== maintenanceRepository) return held("foreign repository");
  if (!Number.isSafeInteger(number) || number < 1 || !sha(expectedBase))
    return held("invalid source identity");
  try {
    const pr = await read(`/repos/${repository}/pulls/${number}`);
    requireEvidence(
      pr.number === number &&
        pr.state === "open" &&
        pr.user?.login === "dependabot[bot]" &&
        pr.user?.type === "Bot",
      "not an open Dependabot pull request",
    );
    requireEvidence(
      pr.base?.ref === "main" &&
        pr.base.repo?.full_name === repository &&
        pr.head?.repo?.full_name === repository &&
        pr.head.repo.id === pr.base.repo.id,
      "foreign head or base repository",
    );
    requireEvidence(
      /^dependabot\/npm_and_yarn\/[A-Za-z0-9._/-]+$/.test(pr.head.ref ?? "") &&
        !pr.head.ref.includes(".."),
      "unsupported dependency branch",
    );
    requireEvidence(
      sha(pr.head.sha) &&
        pr.base.sha === expectedBase &&
        (!expectedHead || pr.head.sha === expectedHead),
      "source changed; await a fresh event",
    );
    requireEvidence(
      Number.isSafeInteger(pr.changed_files) &&
        pr.changed_files > 0 &&
        pr.changed_files <= 3,
      "changed-file scope requires manual review",
    );
    const rows = await read(
      `/repos/${repository}/pulls/${number}/files?per_page=100&page=1`,
    );
    const notePath = `.changeset/dependency-maintenance-${number}.md`;
    requireEvidence(
      Array.isArray(rows) &&
        rows.length === pr.changed_files &&
        new Set(rows.map((row) => row.filename)).size === rows.length &&
        rows.every(
          (row) =>
            !row.previous_filename &&
            ["package.json", "pnpm-lock.yaml", notePath].includes(
              row.filename,
            ) &&
            (row.status === "modified" ||
              (row.filename === notePath && row.status === "added")),
        ),
      "incomplete or unsupported changed files",
    );
    if (!rows.some((row) => row.filename === "package.json"))
      return held("no development manifest change");
    const [beforeTree, afterTree] = await Promise.all([
      tree(read, repository, pr.base.sha),
      tree(read, repository, pr.head.sha),
    ]);
    const [before, after, lockBefore, lockAfter] = await Promise.all([
      blob(read, repository, beforeTree, "package.json"),
      blob(read, repository, afterTree, "package.json"),
      blob(read, repository, beforeTree, "pnpm-lock.yaml"),
      blob(read, repository, afterTree, "pnpm-lock.yaml"),
    ]);
    const directories = afterTree.filter(
      (entry) => entry.path === ".changeset",
    );
    requireEvidence(
      directories.length === 1 &&
        directories[0].type === "tree" &&
        directories[0].mode === "040000" &&
        sha(directories[0].sha),
      "missing or unsupported Changesets directory",
    );
    const notes = await tree(read, repository, directories[0].sha);
    const existingNote = await blob(
      read,
      repository,
      notes,
      `dependency-maintenance-${number}.md`,
      true,
    );
    let prepared;
    try {
      prepared = prepareMaintenanceNote({
        number,
        files: rows.map((row) => row.filename),
        before: JSON.parse(before),
        after: JSON.parse(after),
        lockBefore,
        lockAfter,
        existingNote,
      });
    } catch {
      return held(
        "candidate requires manual dependency or release-intent review",
      );
    }
    if (!prepared.needed)
      return held(
        prepared.reason ?? "identical owned maintenance note already exists",
      );
    requireEvidence(
      Buffer.byteLength(prepared.content) <= 16384,
      "maintenance note exceeds byte limit",
    );
    return {
      needed: true,
      repository,
      number,
      base: pr.base.sha,
      head: pr.head.sha,
      branch: pr.head.ref,
      path: prepared.path,
      content: prepared.content,
    };
  } catch (error) {
    if (error instanceof Hold) return held(error.message);
    throw error;
  }
}

/** Revalidates all live evidence immediately before an expected-head API commit. */
export async function writeMaintenancePlan({ plan, identity, read, commit }) {
  if (!plan?.needed) return held("no write requested");
  if (!identity) return held("workflow identity required");
  const fresh = await readMaintenancePlan({
    repository: identity.repository,
    number: identity.number,
    expectedBase: identity.expectedBase,
    expectedHead: identity.expectedHead || plan.head,
    read,
  });
  if (!fresh.needed) return fresh;
  if (!equal(plan, fresh))
    return held("preparation changed; refusing a stale or modified plan");
  const result = await commit({
    branch: {
      repositoryNameWithOwner: plan.repository,
      branchName: plan.branch,
    },
    expectedHeadOid: plan.head,
    message: {
      headline: `Record dependency maintenance intent (#${plan.number})`,
    },
    fileChanges: {
      additions: [
        {
          path: plan.path,
          contents: Buffer.from(plan.content).toString("base64"),
        },
      ],
    },
  });
  requireEvidence(
    sha(result?.oid),
    "commit acknowledgement is missing; inspect the branch before retrying",
  );
  return {
    needed: false,
    reason:
      "maintenance note committed; ordinary pull-request CI must qualify the new head",
    commit: result.oid,
  };
}

export function githubMaintenanceClient({
  readToken,
  writeToken,
  request = fetch,
}) {
  async function api(path, token, body) {
    if (!token) throw Error("Missing scoped GitHub credential");
    const response = await request(`https://api.github.com${path}`, {
      method: body ? "POST" : "GET",
      redirect: "error",
      headers: {
        authorization: `Bearer ${token}`,
        accept: "application/vnd.github+json",
        "content-type": "application/json",
        "x-github-api-version": "2022-11-28",
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
    if (!response.ok)
      throw Error(`GitHub maintenance API returned HTTP ${response.status}`);
    return response.json();
  }
  return {
    read: (path) => api(path, readToken),
    commit: async (input) => {
      const result = await api("/graphql", writeToken, {
        query:
          "mutation($input: CreateCommitOnBranchInput!) { createCommitOnBranch(input: $input) { commit { oid } } }",
        variables: { input },
      });
      if (result.errors?.length)
        throw Error(
          "Expected-head maintenance commit rejected; inspect current branch state",
        );
      return result.data?.createCommitOnBranch?.commit;
    },
  };
}
