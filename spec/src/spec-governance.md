# Visual Delta specification governance

Existing dependency version updates and lockfile refreshes MAY omit canonical
edits for every author on PRs and main. Complete before/after content determines
the exemption; implementation, scripts, identities and dependency scope changes
retain mapped requirements. Functional, audit, packaging and release gates remain
required. Manifests and lockfiles own current versions.

<!-- dependency-automation-policy -->

Dependency update PRs from the trusted LapisMD App, Dependabot or Renovate MAY skip specification checks using the PR author rather than the rerun actor. Functional checks remain required. The shared `lapismd/dependency-automation` coordinator proposes published first-party npm updates with Changeset release intent where required; it does not merge, publish, sign or deploy. This CI policy changes no runtime or public contract in this chapter.

The user-authorized native staging follow-up consolidates the pending
dependency update PRs and generated 0.1.1 version PR. The combined candidate
MUST be generated through Changesets and retain ordinary package, browser,
native and consumer qualification. Superseded PRs may close after their exact
changes are incorporated and verified. This consolidation does not authorize
package publication, tagging, image changes or skipped release gates.

The cold Linux capture correction adds a native non-root ARM64 CI proof using
the existing immutable canonical image. It creates genuinely root-owned private
stage files, proves ordinary host deletion fails, and verifies bounded recovery
preserves external user data. The image, browser profile and release approval
policy remain unchanged; no new image is published.
This separate host-only ownership probe uses pinned Node 24.15.0/pnpm 10.32.1
because a root-owned job container cannot prove non-root host deletion. Existing
package and browser jobs retain their authenticated image-only toolchain policy.
Maintained Changesets 3 and its changelog adapter retain the single-package pnpm
reader contract. Patched same-major Vite/Markdown-it development resolutions do
not authorize publication or transfer the consumed 0.0.8 audit exception.

Markdown linting uses the maintained `markdownlint-cli` driver through an
explicit specification check lane. It MUST preserve the original AGENTS,
DEVELOPMENT, README and `spec/src` scope, default rules, MD013/MD060 disables and
sibling-only MD024 configuration. Generated books remain outside that scope.
Removing the vulnerable CLI2 glob graph MUST NOT remove Markdown lint from
`spec:check` or relax its rule failures; both direct and aggregate lanes remain
required, with passing/failing CLI fixtures checking the retained behavior.
The driver's YAML and TOML dependencies remain on patched major 5 and major 1
respectively. These development-only pins preserve parser APIs and require a
fresh full audit; no audit exception is enabled by this migration.

This reference defines how the specification leads implementation, which changes require a specification update, and how local and continuous-integration checks enforce that contract.

## Normative requirements

These requirements prevent implementation, tests, and generated documentation from silently redefining Visual Delta.

| ID         | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| VD-GOV-001 | Markdown under `spec/src/` MUST be the canonical Visual Delta contract for humans and agents. Repository-owned configuration MUST map Visual Delta policy and requirement identifiers onto reusable shared validators while excluding auxiliary `VD-GAP-*` labels from unknown-requirement checks; generated output, implementation, tests, and non-canonical documentation MUST NOT override it.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| VD-GOV-002 | Visual Delta implementation MUST never be ahead of the specification. A protected behavior or integration change MUST update the relevant canonical requirement before or in the same logical slice; a code-only behavior change is prohibited.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| VD-GOV-003 | An intentional contract change MUST update `verification.md` with focused evidence or a declared gap. Passing tests MUST NOT authorize behavior that the canonical specification does not define.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| VD-GOV-004 | The configured spec-first gate MUST cover portable production code and repository-owned Visual Delta host integration. Tests, fixture stories, ordinary catalog stories, visual baselines, derived artifacts, and generated output MUST NOT trigger or satisfy the gate.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| VD-GOV-005 | Local enforcement MUST inspect the current Jujutsu change, and pull-request enforcement MUST inspect the exact base-to-head change set. The pull-request workflow MUST fetch complete history and register the checked-out workspace as safe in the root-owned HOME used by its job container before invoking Git. Failure to determine the change set MUST fail closed and report the unresolved scope.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| VD-GOV-006 | A code-to-spec mismatch MUST be treated as an implementation defect unless an explicit specification change is accepted. Weakening a requirement requires rationale and MUST NOT be disguised by editing non-normative documentation.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| VD-GOV-007 | The configured repository-layout validator MUST require exactly `AGENTS.md`, `DEVELOPMENT.md`, `README.md`, and `CHANGELOG.md` as package-root Markdown. The obsolete `specs/` tree and package-root historical contract or plan files MUST NOT exist. Links to normative content MUST target `spec/src/`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| VD-GOV-016 | Public runtime and manifest changes MUST record Changesets release intent. Main pushes with pending Changesets MUST prepare a Version Packages PR without tagging or publishing. Tag creation MUST require explicit default-branch workflow dispatch approval bound to an exact 40-character source SHA. The checkout MUST equal that SHA, belong to canonical main history, represent a Version Packages commit or merge, and contain no pending Changesets. The exact stable version tag MUST retain existing immutable-tag checks and use a workflow-triggering credential. Ordinary pushes, forks and unapproved dispatches MUST NOT create tags. The versioning workflow MUST NOT publish npm packages.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| VD-GOV-008 | A dependency-audit remediation that changes the Visual Delta package manifest or resolved dependency graph MUST upgrade reported vulnerable packages to patched releases and verify a clean `pnpm audit`, except the explicitly approved single-release 0.1.5 development-tool exception below. That exception MUST fail closed outside its exact advisory, package, version, source, lock, artifact, expiry and no-fix identities, retain raw full/production audits and every other release gate, and MUST NOT be inherited by another release. Audit work MUST NOT create, replace, or delete visual baselines.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| VD-GOV-009 | A public npm release MUST originate only from an exact stable `vX.Y.Z` tag matching the package version, pass the release validation gates, verify that the packed artifact retains its executable CLI bin, and wait for protected GitHub Environment approval. Normal publication MUST use npm trusted publishing with GitHub OIDC and provenance, never a registry token. The release MUST install the published package on a clean runner and verify its Sigstore provenance with `npm audit signatures`; the verifier MUST bind the tarball SHA-512 through npm's canonical scoped-package PURL subject. Only after provenance verification succeeds MUST the workflow create or retain a non-draft, non-prerelease GitHub Release for the exact existing tag without moving or recreating it. Only `v0.0.1` MAY use a one-time bootstrap token, isolated to a separate protected Environment; that job MUST configure the public registry through an ephemeral user config containing only an environment-variable token reference, MUST still publish provenance, and the token MUST be revoked before the next release.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| VD-GOV-010 | The canonical panel-baseline capture workflow MUST run only through manual dispatch from the default branch on `ubuntu-24.04-arm`, use the immutable ARM64 capture-profile image, and capture only missing browser-qualified panel references. Its job MAY grant `packages: read` solely to pull the image, plus `contents: write` and `pull-requests: write` solely to commit the exact verified PNGs to a new automation branch and open a review pull request; it MUST NOT write directly to the selected revision. Playwright's expected non-zero result while recording a missing reference MAY continue only to exact-set and compare-only gates; a successful job MUST upload exact PNGs, profile metadata, and checksums as a review artifact before opening the pull request.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| VD-GOV-011 | Every repository-owned GitHub Actions job that executes package tooling MUST run Node.js `24.15.0` as supplied by the repository CI image. Every JavaScript action referenced by repository workflows MUST use a Node.js 24 runtime, and workflow validation MUST reject an action ref outside the audited Node.js 24 allowlist.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| VD-GOV-012 | The repository CI image MUST be published to `ghcr.io/lapismd/storybook-addon-visual-delta-ci` only by a manually dispatched default-branch workflow with explicit publication approval bound to a full 40-character source SHA and MUST remain publicly pullable without registry credentials so the built-in consumer runner needs no GHCR setup. A publication MUST build Linux AMD64 and ARM64 from the reviewed Dockerfile, pin Node.js `24.15.0`, npm `12.0.2`, pnpm `10.32.1`, mdBook `0.5.4`, and Chromium, Firefox, and WebKit from the exact paired Playwright version selected by the approved source, reject `latest` or an existing image tag as its audit tag, verify anonymous audit-tag inspection, and verify both native architectures. Only after both native smoke jobs pass, it MUST emit a versioned capture-profile manifest containing the multi-platform and ARM64 child digests, the actual browser and tool versions reported by the native ARM64 container, a content-derived manifest hash of that container's fonts, and the canonical locale, time-zone, viewport, scale, and rendering settings. Publication MAY update `latest` for generic tooling, but canonical visual consumers MUST use the immutable ARM64 digest. The workflow MUST verify the checkout equals the approved source, require identical exact Playwright runtime/test versions, preserve pnpm workspace overrides in the frozen image install, and use a protected image-publication environment. An explicitly approved unmerged source MAY bootstrap a candidate image, but MUST NOT promote the canonical capture profile before native smoke and ARM64 canary qualification. The publisher MAY grant only `contents: read` and `packages: write` and MUST NOT create or update a baseline. A separate manually dispatched verification-only workflow MAY recover native qualification of an already published image; it MUST grant only read permissions, bind the audit tag to an explicit immutable digest and exact source, verify both child source labels and the embedded lock hash, and MUST NOT build, republish, retag, or alter a baseline. |
| VD-GOV-013 | Repository-owned package-tooling jobs MUST use authenticated CI-image job containers, minimal permissions, Bash, and the root-owned `HOME=/root` required by Firefox, without reinstalling image-supplied toolchains or browsers. The container declaration MUST set `HOME=/root`, and each run step that launches Firefox MUST restore `HOME=/root` at step scope because GitHub Actions can replace the container value with its uid-1001-owned runner home. Root HOME MUST NOT be set at workflow or job scope so the host Docker client retains its runner-owned configuration path. A container job that reads checkout VCS history MUST register `$GITHUB_WORKSPACE` as safe under that root-owned HOME after checkout; this includes the npm release package gate because `spec:first` reads Git. Specification, package, npm publication, provenance, and image-build jobs MUST remain on stable x64 runners. Panel, manager, browser-matrix, release visual acceptance, and canonical baseline capture MUST run on `ubuntu-24.04-arm` with the immutable ARM64 capture-profile image. The npm release workflow MUST split x64 package gates from ARM64 visual gates and require both before publishing. A checked-out dependency graph still requires `pnpm install --frozen-lockfile`. ARM64 visual jobs MUST be canaried successfully before becoming required.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| VD-GOV-014 | The package Storybook MUST publish as a static, read-only GitHub Pages site at `https://lapismd.github.io/storybook-addon-visual-delta/` after a push to the default branch and on explicit manual dispatch. Its build job MUST use the authenticated x64 Node 24 CI image, Bash, root-owned container HOME, a frozen dependency install, and `pnpm build-storybook`; it MAY read Pages metadata but MUST NOT receive Pages write or OIDC permission, MUST force the package-owned baseline fixtures so an optional sibling host checkout cannot enter the public artifact, and MUST verify `storybook-static/index.html`, `iframe.html`, and `index.json` before uploading only `storybook-static` with the official Node 24 Pages artifact action. A separate `github-pages` deployment job MUST depend on that artifact, use a stable GitHub-hosted x64 runner, grant only `pages: write` and `id-token: write`, and deploy with the official Node 24 Pages action. The deployment MUST NOT execute visual comparisons or create, replace, delete, or approve a baseline. The package README MUST link to the stable Pages URL.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| VD-GOV-015 | The compare-only Visual Delta CI workflow MUST run the same package, panel, browser-matrix, and manager jobs for pull requests, pushes to the default `main` branch, and pushes to the retained compatibility branch `master`. None of those triggers MAY enable snapshot updates or baseline mutations.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| VD-GOV-017 | Repository agent guidance MUST resolve published LapisMD dependencies through npm semver ranges, keep external repositories outside this pnpm workspace, preserve portable published manifests, and route dependency defects to the owning repository before consuming a released version.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |

## Authority and timing

Edit the canonical requirement before editing behavior. The specification and implementation MAY land in one logical commit or pull request, but the implementation must not establish an undocumented interim contract.

When intent remains unchanged, preserve the requirement ID. Add a new ID for a distinct obligation. Removing or weakening a requirement requires an explicit rationale in the change description.

If the implementation already contradicts the specification, either:

- Fix the implementation to conform, or
- Propose and review an explicit specification change before relying on the new behavior

Tests reproduce or verify the contract. They do not create it.

## Protected boundary

The gate protects:

- Portable production source and package configuration
- Visual Delta Storybook registration, middleware, baseline integration, and project configuration
- Playwright configuration and Storybook process supervision used by Visual Delta
- Repository-owned visual writers and shared command surfaces when their changed lines concern Visual Delta
- Spec enforcement scripts, command wiring, and continuous-integration workflow

The gate ignores test-only changes, test fixtures, ordinary component stories, committed component baseline PNGs, build output, caches, reports, and the generated mdBook. An ignored change that reveals or introduces behavior still requires a deliberate specification update under `VD-GOV-002`.

Only a canonical content page under `spec/src/` satisfies the gate. `SUMMARY.md`, generated HTML, package-root Markdown, or a document under the obsolete `specs/` path does not.

## Enforcement

Run the complete local policy check from the repository root:

```bash
pnpm spec:check
```

The component commands are:

- `pnpm spec:lint`
- `pnpm spec:validate`
- `pnpm spec:build`
- `pnpm spec:serve`
- `pnpm spec:first`

The complete check also runs configured repository-specific script and CI-image lanes. Shared checker regression tests remain owned by `@lapismd/spec-validator`. It runs near the start of `pnpm checks`, before implementation typechecking and browser validation.

On a pull request, the required **Visual Delta Spec First / Validate Visual Delta specification** check compares the exact base and head revisions. Its checkout fetches complete history and writes the workspace safe-directory entry after checkout, under the same root-owned HOME used when the checker invokes Git. Repository settings MUST keep that check required before merge. The workflow obtains Node 24.15.0, pnpm 10.32.1, and the prebuilt mdBook 0.5.4 binary from the repository CI image; it does not compile mdBook during a workflow run.

**Visual Delta CI** (`.github/workflows/visual-delta-ci.yml`) MUST first run a named Dependency and tooling preflight: frozen installation, the reviewed version-runtime guard, independent dependency intake, CI-image alignment and exact-PR release intent. Package typechecking and unit tests MUST depend on successful preflight, and all browser acceptance jobs MUST depend on both. No failing guard may be replaced with a skipped or successful aggregate. Specification validation retains its required existing check name and scope. These lanes run on pull requests and pushes to `main` or retained compatibility branch `master`; release intent applies to PRs other than the generated version branch.

Dependabot MUST retain supported Storybook 10.x updates while holding Storybook majors for an intentional migration. Playwright runtime/test and all Changesets-family version updates MUST remain held in ordinary Dependabot configuration until their coupled source-owned image/browser or executable-byte qualification is complete. The resolved Changesets CLI MUST remain exactly 3.0.3 until requalification; these holds do not disable Dependabot security alerts or permit a guard bypass.

The gate reports every protected path when no canonical content page changed. If it cannot obtain or parse a trustworthy change set, it fails closed. Remediation is to update the relevant stable requirement and [verification evidence](./verification.md), not to add a token spec edit or weaken path protection.

Generated Version Packages pull requests apply release metadata that was already
authorized by merged Changesets. The pull-request Spec First workflow still
validates the generated branch, but a `package.json` version-only line change,
generated `CHANGELOG.md` entry, and deletion of consumed `.changeset/` files do
not require a fresh canonical chapter edit. Protected package-manifest behavior
remains guarded: scripts, Storybook and Visual Delta wiring, checks, repository
metadata, publish configuration, privacy, Playwright wiring, markdownlint/spec
tooling, and release commands still trigger Spec First when their lines change.
The generated release commit remains gated later by exact tag, package,
publication, provenance, audit, and clean-consumer checks.

Structural validation MUST reject a reintroduced `specs/` tree and any package-root Markdown set other than `AGENTS.md`, `DEVELOPMENT.md`, `README.md`, and `CHANGELOG.md`.

## CI image publication

The manually published CI image moves stable toolchain and browser downloads
out of ordinary package jobs. Its pnpm store is warmed from the reviewed
`package.json` and `pnpm-lock.yaml` with lifecycle scripts disabled, and mdBook
comes from checksum-verified upstream binaries rather than Cargo compilation.
A consumer still installs its checked-out lockfile before running package
commands. A stale image is therefore a cache miss rather than permission to
ignore the current dependency graph. Consumer jobs authenticate the image pull
with their repository `GITHUB_TOKEN`, receive only `packages: read` for that
purpose, and use Bash explicitly because container jobs otherwise default to
`sh`. They do not repeat toolchain, mdBook, Linux-library, or browser installs.

The required audit tag is an immutable operational record. `latest` is a
generic-tooling alias and MAY move only when the manual publication workflow
produces and verifies a new multi-platform manifest from the exact approved source. Dispatch remains restricted to the default branch; a separately approved candidate SHA can bootstrap a new browser image before its dependency PR merges.
The GHCR package is public, and publication verifies the audit tag through a
fresh Docker configuration without registry credentials before it can become a
reviewed profile. Repository workflows MAY continue authenticating pulls to
avoid anonymous registry limits, but consumers do not need a GitHub login.
Canonical visual jobs use the recorded ARM64 child digest, never `latest`.
The reviewed lock artifact is assembled only after the native AMD64 and ARM64
smoke jobs pass. Browser and tool versions and the content-derived font-manifest
hash come from the ARM64 job rather than the build host or declared dependency
metadata; the artifact also records the canonical capture context required by
`VisualCaptureProfile`.
The image's package-manager cache MUST use a fixed image-owned path so GitHub's
job-container `HOME` override cannot change the resolved pnpm version. Image
publication and native smoke commands use Bash explicitly.
Rebuild the image and update the reviewed capture-profile lock for a reviewed
dependency, Dockerfile, Node.js, npm, pnpm, mdBook, Playwright, browser, or font
change. Browser upgrades may bootstrap from an explicitly approved candidate SHA
before merge; the currently required profile remains unchanged until the new
image passes native smoke and ARM64 canary qualification. Publish the image before enabling jobs that reference its digest because
GitHub resolves a job container before any job step can run.

A failed post-publication smoke is a published-but-unverified outcome. Recovery
uses the existing immutable bytes through `verify-visual-delta-ci.yml`; both
native jobs and profile assembly retain the same acceptance as publication.
A runner-environment repair alone does not authorize replacing an audit tag.

## Package releases

The root manifest declares `packageManager: pnpm@10.32.1`, matching the existing
version command, workflow and CI-image toolchain. The Node-only specification
validator resolves0.2.1; its doctor discovery correction preserves configured
validation and intentional wrapper warnings. This development-tool declaration
changes neither public package version nor runtime exports. Existing audit,
Changeset, immutable tag, image and publication gates remain binding.

The portable package is publicly released to `https://registry.npmjs.org`.
Authors record release intent with Changesets on pull requests that change
public package surface. Merges to `main` with pending Changesets open or update
a Version Packages pull request. Merging that PR does not create a public tag.
Before publication approval, the operator dispatches the read-only candidate
qualification workflow from main with the exact Version Packages source. It
MUST require canonical main ancestry, an exact checkout and no pending
Changesets, run package/specification checks and clean full/production audits,
and retain the inspected archive, source/lock/archive/payload identities, license
and isolated packed-consumer evidence. This workflow MUST have only read
permissions, no publication environment, no release credential and no tag or npm
publication command. Qualification is not publication approval.

After reviewing the exact candidate, the operator dispatches the release
workflow from `main` with `source` set to its full SHA and `create_tag=true`.
The default is false. The approved checkout must belong to canonical main
history, consume every Changeset and represent either a Version Packages
commit or its GitHub merge. Only then may the existing immutable-tag guard
create the matching stable `vX.Y.Z` tag. npm publication retains its separate
protected environment and qualification gates.

The npm publish workflow accepts only pushed `v*` tags; its release guard
rejects a tag that does not exactly equal the stable package version, a private
package, an unexpected package identifier, or incorrect public-registry or
repository metadata. It runs the specification, build, typecheck, unit,
dependency-audit, package dry-run, and compare-only browser gates before
publication.

The package gate verifies that the packed artifact still exposes an executable
`visual-delta` command. The `npm` GitHub Environment MUST require reviewer
approval and be registered
with npm Trusted Publisher for
`lapismd/storybook-addon-visual-delta` and
`.github/workflows/npm-publish.yml`. The `npm-bootstrap` Environment is the
one-time `v0.0.1` exception and is the only environment permitted to expose
`NPM_BOOTSTRAP_TOKEN`. Its publish step writes an ephemeral npm user config
containing the literal `${NODE_AUTH_TOKEN}` reference and scopes that config to
the publish command; it never writes the secret value. After that release,
configure the trusted publisher,
revoke the token, and retain only the tokenless `npm` release path.

After a successful publish, a separate clean runner MUST install the exact
version from npm, run `npm audit signatures --json --include-attestations`, and
verify that its Sigstore-verified SLSA provenance binds the expected package,
tag, repository, and workflow. The JSON evidence is retained as a workflow
artifact. A missing or invalid attestation fails the release workflow; it never
updates a visual baseline.

## Dependency maintenance candidates

The native-profile release candidate MUST upgrade the coupled Storybook core,
React/Vite adapter, documentation addon and accessibility addon to 10.6.2.
This repairs GHSA-f2ph-cmg5-wxc8 and GHSA-px85-f4q5-jh77 discovered by the
2026-10-24 pre-release audit. VD-GOV-008 still requires clean full and production
audits and complete package/browser qualification; the repair does not authorize
baseline changes or alter the pinned Playwright capture profile.

Review dependency proposals against the current default branch before a release
source push. Consolidate compatible updates, upgrade tightly coupled Storybook
and Playwright packages together, and record proposals already covered by newer
locked versions. Do not replay stale bot lockfiles over security repairs.

Under VD-GOV-012 and VD-GOV-013, Playwright upgrades require their reviewed
image, native smoke, immutable capture-profile lock and compare-only ARM64
consumer qualification before merging. The approved 1.62.1 image passed both
native smokes in recovery run `39325220413`, preserving the bytes published by
run `39320101643`. The candidate locks its measured Chromium 151.0.7922.34,
Firefox 153.0 and WebKit 26.5 inventory. Pinning this candidate for the required
PR canary does not authorize a baseline update or public npm release.

VD-GOV-008 still requires a clean audit. Dependency consolidation does not apply
the separately proposed audit exception; changing the lock invalidates the old
proposal's candidate digest and requires fresh review.

## Agent workflow

The Wave 1 dependency repair retains the blocking release audit. Patched
development-tool resolutions and scoped Markdown-tool overrides must pass the
same frozen-install, package and hosted browser gates. The separately recorded
two-advisory exception proposal is non-normative, unapproved and inactive; it
cannot authorize an audit suppression or public release. VD-GOV-016 approval
and existing publication/provenance obligations remain unchanged.

For every protected change:

1. Inspect Jujutsu status and preserve unrelated work.
2. Read the relevant canonical pages and requirement IDs.
3. Update the requirement before changing behavior.
4. Update [Verification](./verification.md) with evidence or a declared gap.
5. Implement the smallest conforming change and focused regression coverage.
6. When the change touches portable public runtime source under `src/` or the
   package `package.json`, add a Changeset under `.changeset/` (or an explicit
   empty Changeset when no version bump is required) before opening or updating
   the pull request. Do not bump the published version or edit `CHANGELOG.md`
   by hand; do not publish.
7. Run the specification gate and boundary-appropriate validation.
8. Commit the verified slice with only its specification, implementation,
   evidence, and Changeset when required.

Generated `spec/book/` output is local and disposable. Commit `book.toml`, `SUMMARY.md`, and Markdown source, never rendered HTML.

Related contracts: [System specification](./index.md), [UI catalog host profile](./host-profile.md), and [Verification](./verification.md).

### Consumed 0.0.8 development-tool audit exception

This historical approval has ended and grants no current audit exception.

On 2026-10-19 the user approved only GHSA-vfj7-8cjw-p6xm in
`braces@3.0.3` and GHSA-hp3w-g68c-fv3c in `sprintf-js@1.0.3` for
0.0.8. This is risk acceptance, not remediation or a clean full audit.
The exception expires at 2026-11-02 00:00 UTC, an available upstream fix,
or publication of 0.0.8, whichever comes first. The LapisMD release operator
owns it. Production audit MUST remain clean.

The reviewed lock SHA-256 is
`7aef952f349b6fcc06b924d521d27cf9a6df1728d3d84c1e317032b99166d189`;
the canonical Linux Node 24.15.0 pnpm tarball SHA-256 is
`3d3c126cf7309e12ac1bc86adbad7ef97ffd67539cceb48f36a18b9068566bd5`.
Its decompressed tar SHA-256 MUST equal the original reviewed payload:
`6f3aa1c5af1bf61448c823e58be3bec866acbdcde4017fa10cad5cba94d65ff1`.
The original local gzip checksum `f445b1d...` differs only in compression;
complete decompressed tar bytes, file metadata and contents are identical.
Only repository-owned release maintenance may be added to qualified source
`9b52f76c723e9e836c27581f5e71a53482862c7a`; packed bytes remain identical.
After protected PR and Version Packages checks pass, the operator MUST pin
`VD_008_AUDIT_APPROVED_SOURCE` to the exact final reviewed source. Both explicit
tag approval and the audit guard MUST reject any other checkout.

The guard MUST retain complete raw audits and reject missing/malformed reports,
registry errors, additional or changed findings, production findings, muted
advisories, available fixes, expired approval, changed identity or an already
published version. The protected publisher MUST re-run the guard immediately
before publication and publish only that checksum-verified pnpm tarball. Normal
source, package, license, browser, protected review, provenance and clean registry
consumer gates remain mandatory. Future releases require a clean audit.

### Approved 0.1.5 development-tool audit exception

On 2026-11-14 the user separately approved only LOW
GHSA-gcqx-w48m-w2h4 in `deepmerge@4.3.1`, with vulnerable range
`>=4.2.0 <=4.3.1`, on exactly
`.>@sveltejs/vite-plugin-svelte>deepmerge` for release 0.1.5.
Production audit MUST remain clean. This approval does not transfer the
consumed 0.0.8 decision or the Community exception. All other findings,
including additional MODERATE findings, MUST fail.

The exception expires at 2026-11-21 00:00 UTC, publication of 0.1.5, or an
available upstream deepmerge fix, whichever comes first. It MUST retain the
complete raw full/production reports and reject muted, incomplete, malformed or
failed reports; changed advisory, severity, package, path or vulnerable range;
production findings; and a changed lock, archive, inflated payload or source.
The reviewed lock SHA-256 is
`87944d75784e634a35084f8d9e45389dcb9cec8f10d7069836976c57eef044f6`.
The reviewed tarball SHA-256 is
`4055f4f64705d3001422d93a3ba69772e5037f15d3c8fe2ac4e41e88704070b6`;
its inflated tar SHA-256 is
`408b3e72da1db8c7aa6be44641a9382e9fee1a785b20ba6f5bb6964a44292234`.
Repository-only release maintenance MUST preserve those package bytes.

The operator MUST set `VD_015_AUDIT_APPROVED_SOURCE` to the exact final reviewed
Version Packages source after protected checks pass. Candidate qualification,
explicit tag creation and publication MUST check the same source and archive;
the publisher MUST repeat the audit immediately before publishing that archive.
Candidate qualification grants no tag or publication authority. Every existing
source, package, browser, provenance and clean consumer gate remains required.
Visual baselines require separate approval. Future versions receive no exception.

### Verified GitHub release completion

VD-GOV-009 release completion MUST explicitly use `always()` with successful
package and provenance conditions so the deliberately skipped bootstrap branch
cannot suppress the downstream GitHub release. A default-branch manual recovery
MAY create or retain the missing GitHub release for an existing immutable tag.
It MUST require explicit approval, stable version, exact source SHA and original
publication run ID; verify the tag and canonical tag-push workflow/source; and
require successful package, ARM64, correct publisher and Sigstore jobs from that
run. Unknown, incomplete or failed evidence MUST reject. Recovery MUST NOT
create/move tags or invoke npm publication, and MUST preserve an existing public
release for the same tag. Network failures retain unknown-outcome semantics;
a retry MUST read the existing release before any creation.

## Native capture qualification

The verification-only native capture workflow MAY run directly on macOS and
Linux with Node 24.15.0, pnpm 10.32.1 and the exact project Playwright version.
It MUST use disposable fixture baselines and MUST NOT publish an image or
replace committed baseline PNGs. Existing canonical image and release jobs
retain their toolchain and publication requirements.

React development dependency updates MUST keep React and React DOM at the same
exact resolved version. Dependabot groups both runtimes and their type packages
so a compatible-looking lockfile update cannot leave an unusable rendering pair.
The ordinary package and browser acceptance lanes remain required.

Development documentation sanitization MUST resolve DOMPurify at least 3.5.0
under Mermaid; matcher 11 resolutions MUST be at least 11.0.10. These published
patches retain the ordinary full/production audit and browser gates.

Development-only transitive glob, minimatch, KaTeX, js-yaml and smol-toml
resolutions use patched
registry versions through version-qualified root overrides while their parent
ranges catch up. Ordinary documentation, package and browser qualification
remain required; these overrides do not change runtime exports.

Development dependency overrides MUST have one authoritative declaration in
`pnpm-workspace.yaml`, including the existing patched parser, math, glob and
Minimatch floors. Package manifests MUST NOT retain a competing overrides map.
Frozen installs generated by pnpm and dependency automation MUST use that same
configuration. The already-adopted `@lapismd/spec-validator` package MAY be
excluded by its exact name from pnpm minimum release age so dependency updates
can resolve the reviewed tooling pin. No scope-wide or third-party age exemption
is permitted by this exception; package, provenance and audit gates remain.
Playwright runtime/test packages and Storybook packages update
as compatible cohorts. Adopting a new Playwright pair retains the exact-image
gates: publish and natively qualify its candidate image before changing the
canonical capture profile. Consumer CI continues to use image-supplied browsers,
and baseline changes retain their separate approval.

The Playwright 1.65.0 candidate image was published from exact source
`011fbe152a884c3b6e5afd8842d557775c33b4f9` in run `43540534442`.
Both native smoke jobs and profile assembly passed. The candidate profile uses
the measured immutable manifests and browser inventory retained in
`spec/records/2026-11-14-playwright-165-candidate.md`. Required ARM64 PR browser
lanes must qualify these candidate pins before merge promotes the profile.
The audit gate and separate baseline-mutation approval remain required.

The follow-up tooling intake supersedes dependency proposals 68–72 with one
compatible current cohort, including paired Playwright 1.65.1. VD-GOV-012/013
still require immutable image publication and profile qualification before pin
promotion. VD-GOV-008's full and production audit gates remain unchanged; no
historical advisory exception is inherited by this candidate.

The Playwright 1.65.1 image was published from exact source
`631e82c3c6eb96f25c40a4a5d2fea47952c6dd96` in run `43560743507`.
Both native architecture smoke jobs and profile assembly passed. Its measured
manifest is `sha256:07accec7a558224cf39ab8ea0d8e65cbee53837be1122cc9d6420cb12d637161`;
the ARM64 child is `sha256:c45eaf81d375fcbf4fd275df6029d776c3bb452aba0e0be3188eaebf1b9201bd`.
Canonical pins, strict guards and negative mutation fixtures MUST advance
together to this verified inventory. Required PR browser qualification and the
unchanged audit gate precede merge/release; image success alone does not admit
an advisory or approve baseline mutation.

Manager CI MUST retain Playwright traces and error contexts on a failing
acceptance run so native ARM64 failures can be diagnosed from the actual DOM
and event sequence. Evidence retention MUST preserve the original assertions,
retry policy, timeouts and fatal gate; it does not establish a product repair.

Manager acceptance navigation MUST wait for the document and explicit visible
manager/tab state rather than global network quiescence. An unrelated pending
request or normal background runtime polling cannot define UI readiness.
Readiness-transition fixtures MUST keep story completion under explicit test
control so slow startup cannot skip the provisional state being asserted.
All provisional, completed-generation and missing-baseline assertions remain
required, and controls must release the real Storybook play lifecycle.

Ordinary manager acceptance MUST establish the exact selected story's finished
marker and resolved panel state before exercising completed-story controls.
Tests of provisional state MUST opt into that phase explicitly and release the
controlled play themselves. Geometry assertions MUST wait for the existing
ready marker before reading measured geometry; they retain their numeric bounds.

## Version pull request authority

| ID         | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| VD-GOV-018 | The version job MUST mint a disposable existing-App token only on canonical main pushes, scoped to this repository and contents/pull-request writes, and pass it as the sole Changesets credential. Its workflow token MUST be read-only, checkout MUST disable persisted credentials, and versioning MUST preserve the existing recipe and GitHub API commits without creating GitHub releases. A pinned shared guard MUST validate the qualified Node/Changesets source inputs and actual release plan before minting; changed inputs MUST fail closed and empty maintenance notes alone MUST mint no token. |

The source-owned version qualification retains Node 24.15.0, pnpm 10.32.1,
Changesets 3.0.3 and the existing Corepack lockfile-only command. The source has
no configured formatter: a new Prettier/EditorConfig declaration in its lookup
ancestry MUST require requalification. Actual hosted whole-recipe proof and its
immutable artifact receipt are recorded in
[the version-runtime adoption record](../records/2026-11-16-version-runtime-guard.md).
This workflow guard creates no runtime release intent and does not change tag,
audit, signing, publication or baseline approval gates.

## Shared dependency adoption

| ID         | Requirement                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| VD-GOV-019 | Compatible specification-validator development intake MUST preserve public dependencies, peers, exports, package version and release intent; independent offline checks MUST verify exact managed facts and reject changed policy, unrelated catalog/source changes or unsupported updates. Only a forward0.2 patch may change the selected registry coordinate and mechanical closure.                                                                                                                                                                                                                                                                           |
| VD-GOV-020 | Completion callbacks MUST use the exact reviewed coordinator source/policy and only existing CI, PR-specification, Pages and version workflow identities. Successful current source evidence MUST be verified before App minting; candidate code/artifacts/caches, inherited secrets and callback self-triggers MUST remain excluded.                                                                                                                                                                                                                                                                                                                             |
| VD-GOV-021 | Specification discovery MUST use the owned system QMD collection when available, retain doctor/search diagnostics and avoid model downloads in CI.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| VD-GOV-022 | Compatible existing development dependency updates MAY receive a deterministic empty Changeset from trusted base code. Preparation MUST treat candidate files as bounded immutable data, verify same-repository Dependabot identity and the complete changed-file scope, preserve runtime declarations and first-party resolution, and mint a repository-scoped App credential only when a note is needed. Immediately before writing, live source evidence MUST be revalidated; the sole note commit MUST compare the expected head. Candidate execution, authored-note replacement, controlled tooling, incompatible updates and bypassed CI remain prohibited. |

The first adoption pins the already-resolved Node-only validator0.2.1. It adds
no runtime release intent or audit authority. Current full audit reports one
unapproved HIGH Changesets/picomatch finding; production audit is clean. The
coordinator exception and historical LOW release exception cover no new path
or source/lock binding. Per-repository activation follows source merge and
passing acceptance under the operator's standing approval; all security and
compare-only browser gates remain required.

## Compatible dependency maintenance intent

The trusted-base maintenance-note workflow applies VD-GOV-022 to existing root
development manifest version changes only. It supports forward same-major stable
updates and same-minor 0.x patches using existing exact, tilde or caret syntax.
First-party packages, Playwright and every `@changesets/*` package require their
source-owned qualification path. Added or removed dependencies, runtime or script
changes, uncertain registry evidence, changed first-party snapshots and unrelated
files require manual review.

The readonly preparation step MUST inspect the complete live PR file list and
Git trees/blobs at the exact base and head. An existing identical generated note
is a no-op; different or authored notes MUST NOT be replaced. Trusted base code
and dependencies alone may execute. App minting MUST follow successful data-only
preparation, request only this repository's contents permission, and precede a
fresh live validation and an expected-head API commit adding only the note. The
normal preflight, package, specification, audit and browser checks remain
required on the resulting App-authored commit. This workflow MUST NOT merge,
publish, tag, change versions or approve visual baselines.

Automatic maintenance intent MUST follow completion of the same repository’s
canonical Visual Delta CI pull-request workflow with exactly one associated PR
and a matching immutable head. It MUST execute the current immutable main source
only, consume no candidate artifacts, and retain every live Dependabot and
expected-head check. Both successful and failed prerequisite runs MAY trigger
readonly preparation; completion never qualifies the candidate for merge.
Public-repository `pull_request_target` policy MUST NOT be relaxed for this flow.
The explicit main-only manual pilot remains available.
