# Visual Delta verification

VD-GOV-012/013 dependency admission regression: `scripts/dependency-preflight.spec.mjs` verifies the ordered CI boundary and controlled-tooling holds; `scripts/check-ci-image.spec.mjs` retains image, browser and workflow contract checks.

The documentation dependency audit repair is recorded in
[sanitizer and matcher qualification](../records/2026-12-12-docs-audit.md).

The exact SDK release-age exception retains third-party quarantine and ordinary
package gates. Its real pnpm positive and negative probes are recorded in
[dependency updater resolution evidence](../records/2026-12-12-sdk-release-age.md).

VD-GOV-019/020 bounded empty maintenance-note acceptance and failed attempts are
recorded in the [source regression receipt](../records/2026-11-17-empty-maintenance-note.md).
The same filesystem regression runs without a Jujutsu binary in the existing
specification image; separate tests retain both read-only ancestry adapters.

The Node version-tooling declaration retains VD-GOV-011/012/016: the manifest
now names the same pnpm10.32.1 already used by the source version workflow, and
the development-only validator patch remains outside runtime exports. Its
[preparation record](../records/2026-11-16-node-version-tooling.md) distinguishes
metadata/source qualification from the still-pending whole-recipe guard proof.

Current 2026-11-14 approval: VD-GOV-008 permits the separately reviewed,
source/lock/archive-bound 0.1.5 LOW deepmerge development-only exception until
November 21. The earlier MODERATE findings are fixed by the qualified tooling
cohort; production audit remains clean. Historical preflight decisions below
retain their original dates and do not widen this approval. The implementation
and negative cases are recorded in
[0.1.5 audit evidence](../records/2026-11-14-release-015-audit-decision.md).

The 2026-10-24 native-profile pre-release `pnpm audit --json` found two Storybook
10.5.10 advisories: one critical (GHSA-f2ph-cmg5-wxc8) and one high
(GHSA-px85-f4q5-jh77). The coupled 10.6.2 repair must rerun this exact audit,
production audit, package checks and hosted panel, manager and browser acceptance
before release. No audit exception or baseline update is approved.

The first 10.6.2 manager run passed 54 cases, skipped the existing history case
and failed `Visual Delta mobile review layout / opens the native addon drawer
and restores its closed state`. Storybook omits `aria-controls` on its closed
drawer button, so VD-UI-013 requires accessible-action discovery. The original
browser regression and `review-layout.spec.ts` cover opening and state restoration.
The new unit case first failed 1 of 7 tests, then all 7 passed after the fix.
The exact failing browser target also passes from a fresh Storybook process.
Full and production audits now report zero findings; the cold panel lane passes
13 cases. The full manager lane must pass again on the patched release source.
The final pinned Node 24.15.0/pnpm 10.32.1 package check passes 587 tests,
158 script cases, seven specification lanes, types, build and package lint.

The approved clean-audit 0.0.9 candidate and immutable publication execution are
recorded in [release evidence](../records/2026-10-21-publication-009.md).
VD-GOV-008/009/016, separate baseline approval and public-consumer gates remain
unchanged; the consumed 0.0.8 audit exception is not reused.

Mira Wave 3 exposes two cold Linux runner regressions: a missing static index
was accepted as an empty cached run, and container-root stage files prevented
unprivileged cleanup. `visual-test-cold.spec.ts` and
`capture-stage-cleanup.spec.ts` qualify VD-RUN-004/007 and VD-ARCH-001 without
changing capture identity, baseline policy or publication approval.
Commands and retained failed attempts are in
[cold Linux evidence](../records/2026-10-21-cold-linux-capture.md).
The subsequent [lint-driver audit repair](../records/2026-10-21-clean-markdown-lint.md)
preserves all Markdown rules/scopes and required check lanes while removing the
remaining vulnerable development glob graph. No new audit exception is enabled.

The pre-publication candidate lane shares exact-source validation with tagging
but grants no publication authority. Source-guard and workflow regressions in
`check-release-source.spec.mjs` retain the approval boundary. See
[candidate qualification evidence](../records/2026-10-21-release-candidate.md).

This reference maps every stable requirement to implementation evidence, records the current conformance audit, and defines validation commands. A passing test is evidence for the specification, not permission to redefine it.

## Conformance states

The audit uses:

- **Conforming**: current implementation and focused evidence satisfy the requirement family
- **Partial**: some paths conform, but a declared path lacks complete behavior or coverage
- **Gap**: current implementation contradicts or omits the requirement
- **Not run**: evidence exists but was not executed in the recorded audit

A conformance claim requires implementation inspection and proportionate automated evidence. Browser-facing lifecycle claims require real browser acceptance.

## Requirement traceability

The following table names the primary evidence. Related tests can add confidence without replacing these anchors.

| Requirements                                                                                                                                                                                                                                 | Primary implementation evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Primary automated evidence                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Audit state                                                                                                                                                                                                             |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `VD-GOV-019`, `VD-GOV-020`, `VD-GOV-021`                                                                                                                                                                                                     | Independent intake guard including exact bounded empty maintenance notes; immutable completion caller; QMD collection                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Actual graph/negative checks and source callback qualification                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Partial — activation/audit hold                                                                                                                                                                                         |
| `VD-GOV-018`                                                                                                                                                                                                                                 | `.github/workflows/release.yml`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | `scripts/release-workflows.spec.mjs`: canonical-main guard, repository-scoped revocable token, read-only default authority, credential-free checkout and sole App token; focused regression 1 failed before, 1 passed after. Hosted main and real pending-Changeset qualification remain required. The source-qualified intent regression requires the pinned shared guard before both writers, true-only intent and exact command/config/workspace bindings; hosted whole-recipe evidence is retained in `spec/records/2026-11-16-version-runtime-guard.md`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Conforming                                                                                                                                                                                                              |
| `VD-ARCH-001`, `VD-ARCH-002`, `VD-ARCH-003`, `VD-ARCH-004`, `VD-ARCH-005`                                                                                                                                                                    | `src/manager.tsx`, `src/preview.ts`, `src/node/middleware.ts`, `src/node/capture-runner.ts`, `src/node/compare-story.ts`, `src/node/visual-artifacts.ts`, `src/node/cached-actual.ts`, `src/playwright/suite.ts`, `src/node/run-hub.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Artifact-path, cached-actual, recursively dereferenced external snapshot staging, fresh-workspace warm dependency relinking, writable isolated linked-package staging including workspace configuration and build identity, capture-runner, compare-story, portable-host, runtime-instance, reload, and panel browser tests                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Conforming                                                                                                                                                                                                              |
| `VD-ARCH-006`                                                                                                                                                                                                                                | `scripts/check-architecture.mjs`, `scripts/architecture-lines.mjs`, `scripts/architecture-policy.mjs`, `scripts/architecture-baseline.json`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | `scripts/architecture.spec.mjs` (counted-line metric, kind classification for published `src/stories` fixtures versus `tests` and `src/test` harness, new-file and growth budgets, stale budgets, comment-only edits, dump filenames, production test imports, missing and renamed baselines, empty roots, `CI=true --write-baseline`, and the current repository tree) run by the `spec-validator check` repository-script-tests lane                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Conforming                                                                                                                                                                                                              |
| `VD-CONF-001`, `VD-CONF-002`, `VD-CONF-003`, `VD-CONF-004`, `VD-CONF-005`, `VD-CONF-006`, `VD-CONF-007`, `VD-CONF-008`                                                                                                                       | `src/constants.ts`, `src/visual-diff-sidecar.ts`, `src/shared/project-defaults.ts`, `src/node/project-config.ts`, `src/node/options.ts`, `src/node/capture-runner.ts`, `src/preview/init.ts`, `src/shared/story-config.ts`, `src/shared/capabilities.ts`, `src/shared/manager-options.ts`, `src/panel/settings.ts`, `src/panel/image-comparison.ts`, `src/panel/load-playwright-diff.ts`, `src/panel/BaselineHistoryView.tsx`, `src/panel/ConfigurationPanel.tsx`, `src/playwright/config.ts`, `src/playwright/compare-pixels.ts`, `src/shared/environments.ts`, `src/shared/capture-profile.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `src/shared/project-defaults.spec.ts`, `src/playwright/compare-pixels.spec.ts`, `src/node/playwright-threshold.spec.ts`, `src/panel/image-comparison.spec.ts`, `src/panel/settings.spec.ts`, `src/panel/ConfigurationPanel.spec.tsx`, `src/panel/BaselineHistoryView.spec.tsx`, `src/node/project-config.spec.ts` (capture workspace ignore validation and round trip), `src/node/capture-runner.spec.ts`, `src/node/options.spec.ts`, `src/shared/capabilities.spec.ts`, `src/playwright/config.spec.ts`, `src/shared/environments.spec.ts`, `src/shared/capture-profile.spec.ts`, `src/node/story-source.spec.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Conforming                                                                                                                                                                                                              |
| `VD-API-001`, `VD-API-002`, `VD-API-003`, `VD-API-004`, `VD-API-005`, `VD-API-006`, `VD-API-007`, `VD-API-008`, `VD-API-009`, `VD-API-010`, `VD-API-011`                                                                                     | `package.json`, `scripts/check-npm-release.mjs`, `scripts/prepare-cli-bin.mjs`, `src/node/cli.ts`, `src/node/doctor.ts`, `src/node/init-scaffold.ts`, `src/node/middleware.ts`, `src/node/capture-runner.ts`, `src/node/compare-story.ts`, `src/node/baseline-migration.ts`, `src/node/story-facts.ts`, `src/shared/compare-story-types.ts`, `src/shared/story-facts.ts`, `src/manager/run-visual.ts`, `src/manager/visual-filters.ts`, `src/node/run-hub.ts`, `src/panel/chromium-capture.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | Doctor installation, inventory, read-only, output, CLI, registry/local pinned-image fallback, capture-runner, packed-source worker detection, TypeScript package-manifest compiler resolution, ANSI-preserving compare-story log-stream, explicit-target comparison, migration, story-facts, filter, run-hub, executable package-bin, package dry-run, and host middleware tests                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Conforming                                                                                                                                                                                                              |
| `VD-BASE-001`, `VD-BASE-002`, `VD-BASE-003`, `VD-BASE-004`, `VD-BASE-005`, `VD-BASE-006`, `VD-BASE-007`, `VD-BASE-008`                                                                                                                       | `src/node/snapshot-paths.ts`, `src/node/visual-artifacts.ts`, `src/shared/baseline-url.ts`, `src/node/baseline-vite-plugin.ts`, `src/node/story-facts.ts`, `src/node/visual-sidecars.ts`, `src/manager/run-visual.ts`, `src/playwright/suite.ts`, `src/preview/normalize.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Artifact path, version 4 result, browser-only path, migration, story-facts, preview, manager, host baseline, interaction tests, and browser-matrix inspection of `.visual-delta/artifacts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Partial: gaps VD-GAP-001 and VD-GAP-002; committed PNG cutover separately gated                                                                                                                                         |
| `VD-CAP-001`, `VD-CAP-002`, `VD-CAP-003`, `VD-CAP-004`, `VD-CAP-005`, `VD-CAP-006`, `VD-CAP-007`                                                                                                                                             | `src/playwright/config.ts`, `src/playwright/readiness.ts`, `src/playwright/suite.ts`, `src/node/capture-runner.ts`, `src/node/compare-story.ts`, `src/panel/capture.ts`, `src/preview/capture-ready.ts`, `src/preview/render-lifecycle.ts`, `src/shared/capture-target.ts`, `src/shared/preview-layout.ts`, `src/shared/geometry-mismatch.ts`, `src/shared/failure-mode.ts`, `scripts/capture-example-baselines.mjs`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `src/playwright/readiness.spec.ts` (missing-root navigation retains exact identity/deadline), `src/playwright/config.spec.ts`, `src/playwright/write-diff-artifacts.spec.ts`, `src/node/capture-runner.spec.ts`, `src/node/compare-story.spec.ts`, `src/shared/failure-mode.spec.ts`, `src/shared/baseline-readiness.spec.ts`, `src/shared/capture-target.spec.ts`, `src/shared/preview-layout.spec.ts`, `src/shared/geometry-mismatch.spec.ts`, `src/preview/capture-ready.spec.ts`, `src/preview/render-lifecycle.spec.ts`, `src/panel/capture.spec.ts`, responsive manager geometry acceptance, `scripts/capture-example-baselines.spec.mjs`, `pnpm test:browsers`, overlay browser tests                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Partial: gap VD-GAP-003                                                                                                                                                                                                 |
| `VD-UI-001`, `VD-UI-002`, `VD-UI-003`, `VD-UI-004`, `VD-UI-005`, `VD-UI-006`, `VD-UI-007`, `VD-UI-008`, `VD-UI-009`, `VD-UI-010`, `VD-UI-011`, `VD-UI-012`, `VD-UI-013`                                                                      | `.storybook/preview.ts`, `src/panel/Panel.tsx`, `src/panel/PanelView.tsx`, `src/panel/PanelStatusBar.tsx`, `src/panel/EnvironmentSplitButton.tsx`, `src/panel/environment-selection.ts`, `src/panel/VisualDeltaHeader.tsx`, `src/panel/BaselineAccordion.tsx`, `src/panel/ModeSelector.tsx`, `src/panel/PlacementPad.tsx`, `src/panel/CompareZoomControl.tsx`, `src/panel/hooks.ts`, `src/panel/settings.ts`, `src/panel/capture.ts`, `src/panel/capture-diagnostics.ts`, `src/panel/load-playwright-diff.ts`, `src/preview/init.ts`, `src/preview/normalize.ts`, `src/preview/overlay.ts`, `src/preview/capture-ready.ts`, `src/panel/usePlaySteps.ts`, `src/manager/review-layout.ts`, `src/manager/run-visual.ts`, `src/manager.tsx`, `src/manager/VisualTestProvider.tsx`, `src/manager/VisualFiltersMenu.tsx`, `src/manager/visual-filters.ts`, `src/shared/overlay-session.ts`, `src/shared/baseline-image-readiness.ts`, `src/shared/compare-zoom.ts`, `src/shared/preview-chip.ts`, `src/shared/capabilities.ts`, `src/shared/ansi-log.ts` | Panel component tests including `src/panel/ModeSelector.spec.tsx`, `src/panel/PlacementPad.spec.tsx`, `src/panel/CompareZoomControl.spec.tsx`, `src/panel/capture-diagnostics.spec.ts`, `src/panel/settings.spec.ts`, `src/panel/environment-selection.spec.ts`, `src/panel/PanelStatusBar.spec.tsx` (running footer Stop remains operable while the dynamically labelled non-modal log is open), `src/shared/ansi-log.spec.ts`, `src/manager/run-visual-mutation-events.spec.ts` (locally active baseline-write identity), `src/manager/review-layout.spec.ts`, `src/manager/VisualFiltersMenu.spec.tsx`, `src/manager/visual-filters.spec.ts`, `src/preview/init.spec.ts`, `src/preview/normalize.spec.ts`, `src/preview/overlay-image-error.spec.ts`, `src/shared/overlay-session.spec.ts`, `src/shared/baseline-image-readiness.spec.ts`, `src/shared/preview-layout.spec.ts`, `src/shared/preview-chip.spec.ts`, `src/shared/capabilities.spec.ts`, embedded placement reset, diagonal converging Fit icon and reduced-motion styling, icon-only zoom tooltip coverage, placement-pad-sized column split mode preview/lightbox, centered menu-thumbnail and single-choice image-only coverage, ANSI-running Panel Shell and wide/narrow panel acceptance including cancellation with the expanded log open, compare-story stream preservation with immediate sidecar capture diagnostics independent of artifact hydration, compare-view and preview lifecycle tests, manager story-switch including pre-dispatch baseline progress, authoritative mode selection and globals-remount persistence, persisted overlay/zoom navigation and reload, delayed image paint, responsive canonical-width Fit, fingerprinted and labelled actual-versus-baseline hydration with captured-mode placement controls, teaching-fixture mutation gating, long-accordion geometry and scroll acceptance, mobile review-drawer restoration, and manager/panel profile-browser selector, exact-overlay, dynamic browser-filter, coverage-gap, persistence, and footer-geometry coverage | Partial: gap VD-GAP-005                                                                                                                                                                                                 |
| `VD-RUN-001`, `VD-RUN-002`, `VD-RUN-003`, `VD-RUN-004`, `VD-RUN-005`, `VD-RUN-006`, `VD-RUN-007`                                                                                                                                             | `package.json`, `playwright.config.ts`, `tests/visual/storybook.spec.ts`, `src/shared/action-scope.ts`, `src/node/static-build.ts`, `src/node/canonical-build-cache.ts`, `src/node/affected-visual-tests.ts`, `src/node/capture-runner.ts`, `src/node/visual-test-cli.ts`, `src/node/compare-story.ts`, `src/playwright/suite.ts`, `src/node/run-hub.ts`, `src/manager/run-visual.ts`, `src/manager/VisualTestProvider.tsx`, `src/manager/visual-test-module-prefs.ts`, `src/manager/VisualTestModuleUI.tsx`, `src/panel/Panel.tsx`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Package self-test Playwright and stats-generation configuration, exact-baseline capture-selection tests, `scripts/package-storybook-build.spec.mjs`, `src/shared/action-scope.spec.ts`, `src/node/static-build.spec.ts`, `src/node/canonical-build-cache.spec.ts` including bounded retention, `src/node/affected-visual-tests.spec.ts` including scoped v2-to-v3 migration, `src/node/affected-plan-cache.spec.ts`, middleware index-only selected and visible-scope planning tests, `src/node/capture-runner.spec.ts` including one-container dependency-install reuse, `src/node/visual-test-cli.spec.ts` including partial story-browser reuse, `src/playwright/suite.spec.ts`, `src/node/compare-story.spec.ts`, `src/node/run-hub.spec.ts`, `src/manager/run-visual-reconnect.spec.ts`, run-presentation reconciliation tests, `src/manager/review-updates-from-results.spec.ts`, `tests/manager.spec.ts`; downstream read-only exact/affected planning, cached and repeated fresh exact capture, partial multi-story reuse, and strict missing-baseline scope validation                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Conforming                                                                                                                                                                                                              |
| `VD-MUT-001`, `VD-MUT-002`, `VD-MUT-003`, `VD-MUT-004`, `VD-MUT-005`, `VD-MUT-006`, `VD-MUT-007`, `VD-MUT-008`                                                                                                                               | `src/shared/interaction-capture.ts`, `src/node/baseline-cli.ts`, `src/node/middleware.ts`, `src/node/delete-baseline.ts`, `src/node/story-source.ts`, `src/node/story-source-formatter.ts`, `src/node/doctor.ts`, `src/node/change-set-store.ts`, `src/manager/run-visual.ts`, `src/panel/Panel.tsx`, `src/manager/AcceptSplitButton.tsx`, `scripts/ui-generator/pipeline/visual-interaction-update.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `src/node/baseline-cli.spec.ts`, `src/shared/interaction-capture.spec.ts`, `src/node/delete-baseline.spec.ts`, `src/node/story-source.spec.ts` (single-write grouped review batches and fail-closed formatter staging), `src/node/story-source-formatter.spec.ts`, `src/node/init-scaffold.spec.ts`, `src/node/doctor.spec.ts`, `src/node/change-set-store.spec.ts`, `src/node/portable-host.spec.ts` (resolved mutation path identity and formatter forwarding), `src/manager/review-updates-from-results.spec.ts`, host middleware and writer tests                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Conforming                                                                                                                                                                                                              |
| `VD-VCS-001`, `VD-VCS-002`, `VD-VCS-003`, `VD-VCS-004`, `VD-VCS-005`, `VD-VCS-006`                                                                                                                                                           | `src/node/baseline-history-vcs.ts`, `src/node/change-set-store.ts`, `src/node/change-set-vcs.ts`, `src/shared/workflow-config.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `src/node/baseline-history-vcs.spec.ts`, `src/node/change-set-store.spec.ts`, and `src/node/change-set-vcs.spec.ts`; real Jujutsu fixtures are skipped only when `jj` is unavailable, while mock-based adapter coverage always runs                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Conforming                                                                                                                                                                                                              |
| `VD-HOST-001`, `VD-HOST-002`, `VD-HOST-003`, `VD-HOST-004`, `VD-HOST-005`, `VD-HOST-006`, `VD-HOST-007`, `VD-HOST-008`, `VD-HOST-009`                                                                                                        | UI `.storybook/main.ts` + `visual-delta-preset.ts`, package `.storybook/main.ts` self-test catalog (sibling / packaged fixture mounts and checkout-local writers), `playwright.panel.config.ts`, `playwright.manager.config.ts`, host-stub stories, `src/storybook.css`, `src/storybook/catalog-layout.ts`, `scripts/ui-generator`, `scripts/storybook-process.mjs`, root `package.json`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `src/playwright/config.spec.ts`, `scripts/package-storybook-build.spec.mjs`, Storybook process tests, `src/storybook/catalog-layout.spec.ts`, host path and static-freshness tests, middleware tests, interaction tests, package panel and manager browser tests on macOS and Linux                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Partial: gap VD-GAP-002                                                                                                                                                                                                 |
| `VD-GOV-001`, `VD-GOV-002`, `VD-GOV-003`, `VD-GOV-004`, `VD-GOV-005`, `VD-GOV-006`, `VD-GOV-007`, `VD-GOV-008`, `VD-GOV-009`, `VD-GOV-010`, `VD-GOV-011`, `VD-GOV-012`, `VD-GOV-013`, `VD-GOV-014`, `VD-GOV-015`, `VD-GOV-016`, `VD-GOV-017` | `spec/book.toml`, `AGENTS.md`, `CHANGELOG.md`, `package.json`, `.changeset/config.json`, `docker/visual-delta-ci/Dockerfile`, `scripts/check-ci-image.mjs`, `scripts/check-npm-release.mjs`, `scripts/verify-npm-provenance.mjs`, `scripts/check-release-intent.mjs`, `scripts/check-release-source.mjs`, `scripts/ensure-release-tag.mjs`, `spec-validator.config.mjs`, `.github/workflows/publish-visual-delta-ci.yml`, `.github/workflows/visual-delta-spec-first.yml`, `.github/workflows/visual-delta-ci.yml`, `.github/workflows/release.yml`, `.github/workflows/npm-publish.yml`, `.github/workflows/capture-canonical-panel-baselines.yml`, `.github/workflows/publish-storybook-pages.yml`, `README.md`                                                                                                                                                                                                                                                                                                                                  | `scripts/check-ci-image.spec.mjs`, `scripts/check-npm-release.spec.mjs`, `scripts/verify-npm-provenance.spec.mjs`, `scripts/check-release-intent.spec.mjs`, `scripts/check-release-source.spec.mjs`, `scripts/ensure-release-tag.spec.mjs`, shared validator regression tests, configured repository script lanes, native x64 and ARM64 image smoke, published manifest inspection, package-tooling image-consumption inspection, Visual Delta pull-request plus `main`- and `master`-push trigger inspection, mdBook build, Markdown lint, workflow Node 24 action-runtime inspection, GitHub Pages workflow structure and static-build completeness checks, `pnpm audit`, release package dry-run, Sigstore verification, aggregate-check wiring, authorized canonical baseline-artifact capture, and package/panel/browser-matrix/manager CI                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Partial only for the separately authorized canonical baseline capture; image publication, native smoke, and Pages workflow are verified; [Dependency contract](history/2026-12-11-dependency-contract-policy.md)        |
| `VD-GOV-022`                                                                                                                                                                                                                                 | `scripts/dependency-maintenance-note.mjs`, `scripts/dependency-maintenance-github.mjs`, `.github/workflows/dependency-maintenance-note.yml`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Pure candidate tests, immutable Git/API identity tests and compare-and-swap writer tests; live pilot remains pending in [the maintenance record](history/2026-12-12-dependency-maintenance-note.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Partial: source and hosted PR checks pass; public target-event startup rejected; trusted workflow-completion repair and live writer qualification pending ([trigger record](history/2026-12-13-maintenance-trigger.md)) |
| `VD-CONF-009`, `VD-BASE-009`, `VD-API-012`, `VD-RUN-008`                                                                                                                                                                                     | Native capture configuration, runner, profile-aware paths and staged baseline writer                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | `src/node/capture-configuration.spec.ts`, `src/node/native-write-transaction.spec.ts`, `src/playwright/native-baseline-write.spec.ts`, `src/panel/load-playwright-diff.spec.ts` and `scripts/test-native-capture.mjs`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Conforming: 0.1.1 candidate passes hosted macOS/Linux three-browser native and canonical matrix qualification                                                                                                           |

## 2026-08-05 story source formatting audit

Mira's `Format stories` change reformatted Visual Delta review directives in
30 TypeScript CSF files. Each affected story had the same generated compact
four-status `tags` array expanded by the repository's Prettier configuration;
no story behavior or baseline wiring changed. This confirms that the source
writer emitted valid TypeScript that did not preserve the consumer formatting
gate.

`VD-MUT-008` is implemented with a shell-free `storySourceFormatter` host
option. Direct manager mutations format staged source in process, packaged
baseline writers receive the formatter through explicit CLI arguments, and
grouped review writes finish all formatting before their single physical write
pass. `pnpm spec:check`, both TypeScript configurations, all 544 package tests,
and the Node build pass. A downstream Mira probe expands the compact
four-status array with Mira's own Prettier installation; Mira's specification,
catalog, full non-browser quality gate, and static Storybook build also pass.

## 2026-08-05 CLI review-status safety audit

Direct primary-baseline updates previously coupled an approved PNG and CSF
wiring write to an unconditional `visual-pending` review-tag rewrite. The
packaged `test` command was already compare-only, but this coupling meant a
direct `visual-delta update` could alter review metadata in a developer or CI
workspace without a separate review-status intent.

Primary-baseline CLI updates now preserve review tags by default and expose
`--update-status` as the explicit opt-in. Storybook middleware appends that flag
to UI-triggered baseline writers so interactive review behavior remains
unchanged. Focused baseline-writer and portable-host tests verify both the
default preservation path and the UI opt-in without duplicate flags. The 16
focused tests, all 546 package tests, `pnpm spec:check`, both TypeScript
configurations, and the Node build pass.

## Current conformance gaps

These gaps came from the 2026-07-28 source audit. They remain open until implementation and evidence satisfy the linked requirements.

### VD-GAP-000: canonical baseline cutover

The package contracts, browser-only path resolver, staged capture runner,
migration inventory, ARM64 workflow lanes, and `0.063%` defaults are implemented.
Publication run
[`39320101643`](https://github.com/lapismd/storybook-addon-visual-delta/actions/runs/39320101643)
published the approved 1.62.1 image. Both original smoke jobs failed at Firefox
HOME ownership. Read-only recovery
[`39325220413`](https://github.com/lapismd/storybook-addon-visual-delta/actions/runs/39325220413)
verified those existing bytes on native AMD64 and ARM64 before emitting the lock:
multi-platform digest
`sha256:d96587d3f3eed2d1cbe63593566813b5f255576a28f27595dec6bb35e9936b71`,
ARM64 child digest
`sha256:661cb2485c34efc928a3ab2b64b867ee02908a71145f6a2d8a61d6febfb8abc4`,
Chromium `151.0.7922.34`, Firefox `153.0`, WebKit `26.5`, and font-manifest
digest
`sha256:be624be721eecdf535a480ca7e0382cd6510f8060b849f604eb55144ed1c83d3`.
The 55-entry font manifest reproduces that hash. The previous 1.61.1 profile
remains historical evidence in run `30713531516`. Required compare-only ARM64
PR jobs qualify the new dependency/profile candidate before merge.

Existing committed package and fixture PNGs remain platform-qualified and
direct story wiring is retained only until a separately authorized recapture
and migration. This keeps `VD-BASE-007` partial. No existing PNG may be renamed,
replaced, or deleted to close this gap without the separate baseline
authorization described by the delivery sequence.

### VD-GAP-001: portable interaction comparison

The normal portable `defineVisualSuite()` path enumerates primary and named-mode captures, but it does not enumerate wired `parameters.visualDelta.interactions`. The host’s custom suite discovers and compares on-disk interaction baselines.

This violates `VD-BASE-001` for portable consumers. The portable suite must load wired interaction definitions, replay each exact point, and classify each target without requiring update-mode environment state.

### VD-GAP-002: duplicate path and capture logic

Canonical baseline paths and capture behavior exist in the package and in `scripts/ui-generator`. Recent changes align several cases, but two implementations can still drift.

This leaves `VD-BASE-002` and `VD-HOST-006` partial. Host writers should consume package-owned identity and capture helpers, with host adapters limited to Svelte source changes and repository policy.

### VD-GAP-003: static geometry settlement

The manager-side HTML capture proves stable viewport and measured layout. Static Playwright waits for exact story completion, Storybook preparation state, fonts, and delay, but it does not explicitly prove stable body, root, and subject geometry across consecutive frames.

This leaves `VD-CAP-002` partial. The shared readiness helper should expose one geometry-settlement contract used by live Chromium and static Playwright.

### VD-GAP-005: delayed missing-baseline actions

Browser acceptance reaches the terminal missing-baseline state after a delayed `storyFinished`, but both expected create actions remain absent. The same action is available for an immediately missing PNG.

This violates `VD-UI-001`. Readiness reconciliation must derive missing-target actions after the completed render generation without requiring navigation or another refresh.

## Retired package-root documentation audit

The package-root documents below were audited before removal. Behavioral decisions were retained in stable requirements and normative prose; transient progress logs, obsolete gap claims, and duplicated implementation narration were intentionally not retained.

| Retired document                        | Canonical coverage                                                                                    | Disposition                                                                                       |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `AFFECTED_VISUAL_TESTS_PLAN.md`         | `VD-RUN-004`, `VD-RUN-005`, `VD-HOST-005`, [Test runs and scopes](./test-runs-and-scopes.md)          | Graph, cache, full-fallback, dry-run, and full-suite safety contracts retained                    |
| `BASELINE_HISTORY_PLAN.md`              | `VD-VCS-001`, [Baseline history](./vcs-and-history.md#baseline-history)                               | Read-only Git/Jujutsu history, identifiers, working-copy safety, images, and source diff retained |
| `STORYBOOK_LAYOUT_ALIGNMENT_PLAN.md`    | `VD-CAP-002`, `VD-CAP-005`, `VD-UI-002`, `VD-UI-003`, `VD-UI-006`                                     | Settled measured geometry, reconstruction, placement, and teardown retained                       |
| `STORYBOOK_RELOAD_READINESS_PLAN.md`    | `VD-ARCH-003`, `VD-UI-001`, `VD-UI-006`, `VD-HOST-004`, `VD-RUN-004`, `VD-RUN-006`                    | Generation readiness, remount recovery, supervisor ownership, caching, and run recovery retained  |
| `TESTING_MODULE_SCOPE_PLAN.md`          | `VD-RUN-001` through `VD-RUN-006`, `VD-MUT-002` through `VD-MUT-006`, `VD-HOST-007`                   | Frozen scopes, action ordering, progress, exact mutations, and host capture layout retained       |
| `VISUAL_DELTA_CONSISTENCY_PLAN.md`      | `VD-ARCH-002`, `VD-ARCH-005`, `VD-BASE-005`, `VD-CAP-006`, `VD-MUT-003`, `VD-MUT-005`                 | Result authority, sidecar freshness, failure isolation, and state independence retained           |
| `VISUAL_DELTA_WORKFLOW_VCS_PLAN.md`     | `VD-VCS-002` through `VD-VCS-006`, `VD-MUT-005`, `VD-MUT-006`, `VD-CONF-003`, `VD-CONF-005`           | Change sets, local commit gates, auto-accept separation, and safety prohibitions retained         |
| `PARITY.md`                             | [Scope and non-goals](./index.md#scope-and-non-goals), `VD-CONF-*`, `VD-CAP-*`, `VD-UI-*`, `VD-RUN-*` | Stale third-party gap matrix retired; local behavior and explicit cloud non-goals retained        |
| `VENDOR.md`                             | All component specifications; package provenance in `README.md`, `package.json`, and `LICENSE`        | Duplicated behavior notes retired; user-facing integration and provenance retained                |
| Legacy `specs/*.md` compatibility files | `VD-GOV-001`, `VD-GOV-007`, canonical chapters under `spec/src/`                                      | Pointer-only tree removed; it contained no independent requirements                               |

The project built-in changed-pixel allowance is `0.063%`; explicit story, project,
environment, and legacy values retain precedence under `VD-CONF-001`. The
independent per-pixel `diffThreshold` defaults to `0.063`. Package-generated
story wiring does not inject a stricter threshold. Package panel screenshot
acceptance consumes the same resolved allowance, converting the percentage to
Playwright's ratio (`0.00063` for the built-in default), and the shared config
unit test guards that conversion.

## Audit evidence

The 2026-07-28 audit began from the current package source and excluded unrelated working-copy story, host-policy, and baseline changes.

| Check                                                           | Result                                    | Scope                                                                                  |
| --------------------------------------------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------- |
| `pnpm --filter @lapismd/storybook-addon-visual-delta typecheck` | Passed                                    | Package TypeScript                                                                     |
| `pnpm exec vitest run --project visual-delta`                   | Passed: 85 files, 341 tests               | Package unit and component behavior                                                    |
| Focused host baseline, middleware, and interaction tests        | Passed: 3 files, 59 tests                 | Catalog adapters and exact mutation behavior                                           |
| Same-story preview readiness browser regression                 | Passed                                    | Exact marker, manager readiness, and stopped progress after a controls rerender        |
| Specification link and requirement validation                   | Passed: 13 pages, 68 requirements         | Markdown links, index coverage, IDs, traceability, and package-root policy             |
| Specification structure and spec-first checker tests            | Passed: 19 tests                          | Governance classifier and structural failure modes                                     |
| Canonical Markdown lint and mdBook build                        | Passed                                    | Source formatting and generated-book integrity                                         |
| `pnpm visual-delta test --affected --dry-run --explain`         | Passed: conservative 358-story scope      | Read-only full-suite fallback after configuration change                               |
| `pnpm test:panel` (sibling package)                             | Passed after gated panel baseline refresh | Panel shell screenshots refreshed for baseline-row action chrome after sibling extract |

Panel shell screenshot mismatches from the prior monorepo audit (baseline-row action icons) were refreshed with an explicit gated Playwright update after sibling extract. Compare-only `pnpm test:panel` is the ongoing gate.

This table records one audit, not a permanent guarantee. Update it when a specification change adds evidence or changes a conformance state.

## Downstream create-only mutation repair

Mira's 2026-08-03 create-missing workflow reproduced two host mutation
failures. First, middleware omitted the host's resolved snapshot directory and
`nested-import` path mode, so the worker interpreted 122 existing nested
baselines as missing flat targets and broadened the create-only capture to all
132 selected stories. The run was stopped before completion; staged output was
discarded and no host baseline changed. Forwarding the resolved baseline
identity reduced browser capture to the ten genuinely missing Indentation
stories.

That exact run then exposed Playwright's missing-snapshot exit after it had
written all ten requested PNGs. The transaction correctly refused to apply a
non-zero worker result, but the UI could only report `Baselines: create failed`.
The primary writer now uses the same fail-closed write-then-verify contract as
interaction capture: every requested missing target must exist before a second
updates-disabled replay can pass. Focused mutation tests cover host option
forwarding, explicit writer overrides, complete primary-set recovery, partial
write rejection, and interaction behavior. The repaired downstream UI action
captured and verified exactly ten stories, applied ten PNGs and their story
wiring, left the existing 122 baselines untouched, and retained pending review
status.

## Inherited review-status normalization repair

Mira's Comprehensive / Playground story reproduced an inherited tag conflict
on 2026-08-04: component metadata supplied `visual-pending` while the story
locally supplied `visual-approved`. Storybook's effective entry consequently
exposed both tags, and the manager rendered both **Pending review** and
**Approved** even after a status update.

The story-source writer now replaces stale positive and negated review
directives and writes Storybook exclusions for every non-selected status. This
keeps shared component defaults intact while making the updated story's
effective review status exclusive. Focused TypeScript and Svelte source tests
cover the generated directives, Storybook's actual tag-combination behavior,
the host status-update path, clearing inherited statuses, and baseline-driven
status changes. The focused source suite passed 13 tests; the full package
suite passed 113 files and 534 tests; package typecheck and the node build
passed; and the aggregate `spec:check` gate passed. Downstream browser
acceptance used the real **Accept story** action on Comprehensive / Playground,
after which its sidebar and toolbar exposed only **Approved**.

## Live status-batch and run-presentation repair

Mira's 2026-08-04 nine-story run completed with middleware reporting `done`,
`9/9`, and `childActive: false`, but the existing manager tab retained a
running footer and the selected story failed with
`importers[path] is not a function`. The live Storybook index named
`./stories/demo/Comprehensive.stories.ts`, while Vite's generated importer map
had dropped that recently rewritten CSF path together with two other files from
the same status batch. A fresh Storybook process contained all four paths and
rendered the story, proving an HMR/index synchronization defect rather than a
component import error or live capture process.

Conformance requires multi-story review requests to write each CSF file once,
the manager to reconcile retained running presentation against middleware
status until terminal, and the panel footer to expose Stop even when preview
rendering failed. Focused source, reconciliation, and footer component tests
plus live Mira status-batch importer inspection and browser acceptance record
the repair; no visual baseline is created or refreshed.

## Non-modal running-log cancellation repair

Release run
[`31048269389`](https://github.com/lapismd/storybook-addon-visual-delta/actions/runs/31048269389)
reproduced a Storybook `PopoverProvider` interaction regression in both wide
and narrow ARM64 panel acceptance. Opening the streamed progress log made the
surrounding document inert, so the footer's separately rendered **Stop** action
remained visible but every pointer attempt was intercepted until timeout.

The progress log now uses a labelled non-modal popover that retains Escape and
outside-pointer dismissal without installing an underlay or focus trap.
Component coverage opens the log before invoking Stop, and compare-only panel
acceptance proves the same sequence at wide and narrow viewport sizes. This
repair does not change panel baseline pixels or authorize snapshot updates.

## ARM64 release failure ledger

Release run
[`31051801634`](https://github.com/lapismd/storybook-addon-visual-delta/actions/runs/31051801634)
confirmed that the preceding ARM64 panel repair passed in both layouts, while
ARM64 manager acceptance exposed two further contract regressions. The custom
non-modal log surface no longer inherited the trigger's normalized log-line
name, so exact-story comparison acceptance could not identify the expanded
log. Separately, status reconciliation treated the synchronously published
baseline-create progress as orphaned middleware state and cleared it while the
originating HTTP request was still pending.

The repair keeps an internal count of locally active baseline-write requests so
HMR reconciliation clears only orphaned presentation, not live work. The log
surface and trigger share one normalized accessible label. Focused unit and
manager acceptance must prove the active-request lifetime, the pre-dispatch
progress bar, story-switch isolation, terminal hydration boundary, and dynamic
log discovery before the release failure is closed. No baseline mutation or
snapshot update is authorized by this ledger.

## Required validation

Use the smallest tier that covers the changed boundary, then add broader checks for cross-boundary changes.

### Documentation-only contract changes

Run:

```bash
pnpm spec:check
```

The command validates:

- The mdBook builds from canonical source without committing generated output
- Canonical Markdown passes the configured lint policy
- Every relative Markdown link resolves
- Every requirement ID is unique at its definition
- Every requirement ID appears in this traceability file
- Every canonical page appears exactly once in `SUMMARY.md`
- The obsolete `specs/` tree is absent
- Package-root Markdown consists exactly of `AGENTS.md`, `DEVELOPMENT.md`, and `README.md`
- Protected implementation changes include a canonical specification update

### Package behavior changes

Run:

```bash
pnpm --filter @lapismd/storybook-addon-visual-delta typecheck
pnpm exec vitest run --project visual-delta
```

Add focused host tests when paths, source patches, middleware, interactions, or review tags change.

### Installation doctor or cache-layout changes

Run:

```bash
pnpm exec vitest run src/node/doctor.spec.ts src/node/change-set-store.spec.ts
pnpm build:node
node dist/node/cli.js doctor --json
```

The CLI smoke MUST use the current host configuration without `--fix`, report
the resolved snapshot directory, and leave baselines, source, configuration,
and external snapshot repositories unchanged. A release-facing change MUST
also run the same read-only command from a freshly packed tarball.

### Affected planning changes

Run:

```bash
pnpm visual-delta test --affected --dry-run --explain
```

The explanation must show selected stories, changed inputs, and any conservative fallback. This command must not build, capture, or update snapshots.

### Manager, panel, or preview changes

Run panel browser acceptance on an unused checkout-local lane:

```bash
STORYBOOK_PORT=your_unused_base_port pnpm test:visual-delta-panel
```

Do not stop another checkout’s listener. Browser acceptance remains compare-only.

### Browser-matrix or failure-policy changes

Run:

```bash
pnpm test:browsers
```

This creates an ignored temporary Storybook fixture, runs Chromium, Firefox,
and WebKit against exact per-browser baselines, and verifies pass, missing,
mismatch, warn, strict, selected-project, and full-matrix behavior. It never
creates or updates a committed baseline.

### Capture or baseline behavior changes

Run focused package and host tests, panel browser acceptance, then the complete compare suite:

```bash
pnpm test:visual
```

Never pass `--update-snapshots` during verification. Baseline changes require the explicit mutation workflow from [Mutations and review](./mutations-and-review.md).

### Pull request and default-branch CI

Standalone package workflow `.github/workflows/visual-delta-ci.yml` runs on
pull requests, pushes to the default `main` branch, and pushes to the retained
compatibility branch `master`. Every trigger runs the same jobs (compare-only;
no snapshot updates):

| Job                              | Command surface                                                                                                       |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Package typecheck and unit tests | `pnpm typecheck`, `pnpm test`                                                                                         |
| Browser-matrix acceptance        | `pnpm test:browsers`                                                                                                  |
| Panel browser acceptance         | `pnpm test:panel`                                                                                                     |
| Manager browser acceptance       | `pnpm test:manager` (live Storybook + host stubs; packaged fixture baselines under `tests/fixtures/visual-baselines`) |

Specification-first enforcement remains a separate required workflow (see [Specification governance](./spec-governance.md)). Host catalog `pnpm test:visual` stays in the UI repository.

### GitHub Pages Storybook deployment

`.github/workflows/publish-storybook-pages.yml` builds the package Storybook
after pushes to `main` and on manual dispatch. Its x64 build job uses the
repository CI image, installs the frozen dependency graph, runs
`pnpm build-storybook` with `VISUAL_DELTA_PACKAGE_BASELINES=1`, verifies
`index.html`, `iframe.html`, and `index.json`, and uploads only
`storybook-static`. The explicit baseline-fixture selection prevents an
optional sibling host checkout from entering the public artifact. The build
job can read Pages metadata but cannot write Pages or request an OIDC token. A
separate `github-pages` job deploys that artifact with `pages: write` and
`id-token: write`; it performs no package or visual-test work.

Before relying on the first deployment, run:

```bash
VISUAL_DELTA_PACKAGE_BASELINES=1 pnpm build-storybook
test -f storybook-static/index.html
test -f storybook-static/iframe.html
test -f storybook-static/index.json
pnpm spec:check
```

These commands are read-only with respect to committed baselines. The workflow
checker verifies the trigger, job boundary, permissions, CI image, frozen
install, complete static artifact, Node 24 action allowlist, and stable README
link. Repository Pages settings MUST select GitHub Actions as the publishing
source before the first deployment.

`src/shared/preview-layout.spec.ts` MUST prove that CSSOM border widths for
non-painted `none` and `hidden` sides do not alter reconstructed geometry under
the supported DOM test runtime. `scripts/check-ci-image.spec.mjs` MUST prove
that each `pnpm test:browsers` run step restores `HOME=/root` inside its job
container, without introducing workflow- or job-scoped root HOME.

### Exact-source image bootstrap regression

VD-GOV-012 now binds manual publication to an exact approved source SHA and a
protected `ci-image` environment. A false publication input skips publication.
The source validator rejects floating/changed revisions and unpaired Playwright
versions; image builds retain workspace overrides and verify the selected
Playwright version rather than hardcoding a previous browser cohort. Candidate
image publication remains separately approved and does not promote the current
capture-profile lock. See
[`2026-10-19-image-bootstrap.md`](../records/2026-10-19-image-bootstrap.md) for
commands and remaining qualification. `scripts/check-ci-image-source.spec.mjs`
and the publication guard tests cover this boundary.

### Manual CI-image publication

`.github/workflows/publish-visual-delta-ci.yml` runs only through manual
dispatch from the default branch. It rejects `latest`, malformed audit tags,
and an audit tag already present in GHCR before building. A successful run
publishes one Linux AMD64/ARM64 manifest as both the requested audit tag and
`latest`, then compares their raw manifests and verifies both architectures.
Architecture verification parses the manifest JSON and requires exactly one
Linux AMD64 and one Linux ARM64 child; JSON whitespace or key formatting cannot
change that outcome.
The Dockerfile warms the pnpm store without running project lifecycle scripts
and installs the exact Node.js, npm, pnpm, mdBook, and Playwright Chromium,
Firefox, and WebKit versions required by repository workflows.
The native smoke runs with container-scoped `HOME=/root` and still
requires pnpm `10.32.1` from the fixed image-owned Corepack cache. Every
publication command uses Bash, matching the workflow syntax being checked. The
native smoke jobs and every repository run step that launches Firefox
explicitly restore `HOME=/root` inside its container; Firefox MUST launch rather
than inherit GitHub's uid-1001-owned `/github/home` mount while the container
process runs as root. Checker coverage also rejects workflow- or job-scoped root
HOME values so host Docker setup retains its accessible runner-owned
configuration directory.
The ARM64 smoke records the actual tool and browser versions plus a sorted,
content-derived font-manifest hash. A final profile job depends on both native
smokes, combines that ARM64 evidence with the published multi-platform and ARM64
child digests and canonical rendering context, and retains the complete profile
JSON and native ARM64 evidence for review. A profile artifact produced before a
native smoke, or populated only from declared package versions, is invalid.
The native evidence upload uses one staged evidence directory and MUST contain
the browser-version JSON, content-addressed font manifest, and native summary;
an artifact containing only one of those files is incomplete.

Publication run
[`30713531516`](https://github.com/lapismd/storybook-addon-visual-delta/actions/runs/30713531516)
is the reviewed profile evidence. Both native smoke jobs passed, the profile's
browser inventory matched the ARM64 inventory, and hashing the retained
55-entry font manifest reproduced the recorded font-manifest digest. Canonical
visual jobs therefore lock the ARM64 child digest from that run; general x64
tooling jobs continue to consume the mutable `latest` alias.

After the linked GHCR package was made public, a fresh Docker configuration
without credentials pulled the locked ARM64 digest, and
`visual-delta harness doctor` completed the Linux/ARM64 container probe with no
diagnostics. The publication workflow repeats an anonymous audit-tag inspection
so later package-visibility regressions fail before a new profile is reviewed.

Pull-request canary run
[`30713852205`](https://github.com/lapismd/storybook-addon-visual-delta/actions/runs/30713852205)
confirmed that checkout's temporary HOME does not retain its safe-directory
entry once the root-owned container HOME is restored. The spec-first workflow
therefore fetches complete history and explicitly registers
`$GITHUB_WORKSPACE` under `/root` before its exact base-to-head diff; the CI
image checker rejects removal of either prerequisite.

Release run
[`30716393339`](https://github.com/lapismd/storybook-addon-visual-delta/actions/runs/30716393339)
confirmed that the same boundary applies to the x64 npm package gate. Its
lint, structure, build, checker tests, and CI-image validation passed, but
`spec:first` failed closed when Git could not inspect the checkout after
Actions restored `HOME=/root`. The release package gate therefore registers
`$GITHUB_WORKSPACE` after checkout, and CI-image checker coverage requires both
release gates that read VCS history to retain that step.

ARM64 canary run
[`30714115219`](https://github.com/lapismd/storybook-addon-visual-delta/actions/runs/30714115219)
then exposed checkout-history access under the same root HOME in manager
acceptance and a Linux-only race that discarded shared horizontal scroll when
split chrome was rebuilt after a zoom transition. Manager and release visual
jobs therefore register the safe checkout explicitly, while focused and full
Linux manager acceptance must prove that active shared scroll survives chrome
rebuilds before the ARM lane is accepted.

Release run
[`30718693799`](https://github.com/lapismd/storybook-addon-visual-delta/actions/runs/30718693799)
verified the x64 checkout-trust correction, package gate, and panel acceptance,
then exposed five manager mutation regressions. The teaching-fixture guard had
treated retained platform-qualified host acceptance PNGs as unqualified demo
assets and removed their Create, Update, and Delete controls. Focused local
manager acceptance reproduced the missing action. Environment-selection unit
coverage and the five affected manager scenarios therefore distinguish the
temporary legacy host fixtures from compare-only teaching assets.

Release run
[`30738781004`](https://github.com/lapismd/storybook-addon-visual-delta/actions/runs/30738781004)
passed the x64 release and package gate, then failed compare-only ARM64 panel
acceptance for exactly the `narrow-right` passed, mixed-mode-failure, and
capture-error references. The 400 CSS pixel expanded-body minimum and `50cqh`
scroll runway required by `VD-UI-012` intentionally changed those three layouts;
all wide references and the other narrow states passed. The approved repair is
limited to replacing those three platform-qualified Linux/ARM64 references and
their three macOS counterparts, followed by focused and full compare-only
acceptance. It does not authorize the browser-only baseline cutover, a threshold
change, or any other baseline mutation.

Visual review of the six refreshed references confirmed only the specified
accordion body and scroll-runway geometry; typography, colors, controls, and
states remained unchanged. With `PLAYWRIGHT_UPDATE_SNAPSHOTS=0`, the focused
three-test and full thirteen-test panel suites passed compare-only on macOS and
in the immutable ARM64 image. ARM64 manager acceptance passed 48 tests with
only the documented VCS-history skip. The specification gate, build, typecheck,
426 unit tests, dependency audit, exact `v0.0.2` metadata check, and npm package
dry-run also passed without producing any additional baseline change.

The combined primary, mode, and interaction VCS-history manager test remains
temporarily skipped because its mode-popover sequence is unstable only within
the full ARM64 manager suite. Focused execution against the immutable ARM64
image passed repeatedly, but the skipped test is not verification evidence and
must be re-enabled before VCS-history UI coverage can be considered complete.

### Manual canonical panel-baseline capture

`.github/workflows/capture-canonical-panel-baselines.yml` runs only when manually
dispatched from the default branch. It uses the immutable Linux/ARM64 profile and
`--update-snapshots=missing` to create Linux references without replacing an
existing one. Playwright reports a non-zero result for those newly written
references, so the workflow continues only to its exact-set assertion and
compare-only `pnpm test:panel` gate; both must pass before it records a checksum
manifest or uploads only browser-qualified panel references plus that
manifest. Its capture job has only `contents: write` and
`pull-requests: write`: it commits only the exact verified PNG paths to a new
automation branch and opens a review pull request, never writing to the
selected revision. A reviewer must inspect and merge that pull request.

### npm release CI

`.github/workflows/release.yml` prepares versions on pushes to `main`. With pending
Changesets it opens or updates the Version Packages pull request. Tag creation
requires explicit main-branch workflow dispatch with the exact approved source
SHA and `create_tag=true`. `scripts/check-release-source.spec.mjs` covers refused
pushes, forks, other branches, unchecked dispatches, floating or changed source,
unconsumed Changesets and ordinary commits. The source guard also verifies main
ancestry before the existing immutable-tag checks. Pull-request Spec First
enforces `pnpm release:intent` except on `changeset-release/main`.

Version Packages PR
[`14`](https://github.com/lapismd/storybook-addon-visual-delta/pull/14)
showed that the generated `package.json` version bump was being treated as a
fresh protected manifest behavior change, even though the PR only deleted
consumed Changesets, updated `CHANGELOG.md`, and changed `"version"` from
`0.0.6` to `0.0.7`. The configured package-manifest Spec First matcher now
leaves generated version-only metadata outside the protected line set while
retaining protection for scripts, repository metadata, publish configuration,
privacy, checks, Storybook/Visual Delta wiring, Playwright, markdownlint/spec
tooling, and release commands. The repository script coverage asserts this
distinction.

The same release also showed that GitHub's merge-commit strategy can leave
`HEAD` with a `Merge pull request ...` subject while the merged parent remains
the Version Packages commit. `scripts/ensure-release-tag.spec.mjs` now covers
that shape so the tag guard recognizes the merged parent without allowing
ordinary non-versioning merges to create release tags.

The first `v0.0.7` backfill attempt reached `npm-publish.yml` but failed the
x64 package gate before publication because `package.json` used npm's
`git+https://` repository shorthand while `scripts/check-npm-release.mjs`
requires the canonical GitHub URL. The manifest now uses the same canonical URL
as the release guard, and the exact metadata check is part of the release
retarget validation.

`.github/workflows/npm-publish.yml` runs only on `v*` tag pushes. It validates
the exact stable version and public manifest, runs all release gates, publishes
through the approved bootstrap or trusted-publisher Environment, then verifies
the installed npm artifact's Sigstore provenance on a clean runner. The
bootstrap path is restricted to `v0.0.1`; subsequent releases cannot access an
npm token. The bootstrap publish command uses an ephemeral npm user config with
an environment-variable token reference, and the package gate verifies the
packed CLI mapping and executable mode before either publication path runs. The
workflow retains `npm-signatures.json` for successful or failed
verification; a successful release confirms the package, tag, repository,
workflow, and Sigstore bundle, then creates or retains a non-draft,
non-prerelease GitHub Release on the exact existing tag. The CI-image workflow
contract test rejects removal of that post-verification release job.

Release run
[`30745135562`](https://github.com/lapismd/storybook-addon-visual-delta/actions/runs/30745135562)
passed its x64 package gate, ARM64 visual gate, and trusted npm publication for
`0.0.2`. Its final parser rejected the otherwise verified provenance because
npm encoded the scoped-package PURL as
`pkg:npm/%40lapismd/storybook-addon-visual-delta@0.0.2`, while the parser
expected an unescaped `@`. The retained clean-runner `npm audit signatures`
evidence contains the tarball SHA-512 and exact release tag, repository, and
workflow. Focused verification now derives npm's canonical PURL, accepts that
release evidence, and rejects the former non-canonical subject fixture.

### 2026-08-27 release audit dependency remediation

`pnpm audit` found release-blocking advisories in the checked-out dependency
graph: Mermaid and its DOMPurify dependency resolved below their patched
versions, and Vite's PostCSS dependency resolved a vulnerable nanoid version.
The remediation updates the direct Mermaid development dependency to a patched
release, pins PostCSS as an explicit development dependency at its patched
resolution, and preserves the existing Vite major. The resulting graph resolves
DOMPurify and nanoid to patched versions, and `pnpm audit` reports no known
vulnerabilities. No visual baselines are created, replaced, or deleted.

Also fix EditRemoveAndClear to use its own baseline path for primary image (optional consistency).

Kill any leftover storybook on panel ports, then run focused failing tests first.

## 2026-10-19 dependency consolidation candidate

The draft dependency candidate upgrades the Storybook cohort to 10.5.10, Svelte
to 5.56.10, Node types to 26.3.0 and both Playwright packages to 1.62.1. Other
Dependabot proposals are already covered or exceeded by the merged repair.
The inventory, exact commands and results are recorded in
[`2026-10-19-dependabot-consolidation.md`](../records/2026-10-19-dependabot-consolidation.md).

VD-GOV-008 and VD-GOV-013 remain unchanged; VD-GOV-012 now admits the separately
approved exact-source image bootstrap described above. The initial candidate correctly failed its 1.62.1 dependency/1.61.1 image
mismatch. The approved image is now native-qualified by recovery run
`39325220413`; the candidate uses its measured profile. Required ARM64 PR jobs
remain the consumer canary before merge. The independent npm audit and release
decisions remain open. No baseline is changed.

## 2026-10-19 approved browser-image cutover

The user approved publishing the exact 1.62.1 CI-image candidate after producer
PR #29 passed all five required checks. Its immutable source is
`2fa7976031bd24cbfa646596c22586c1ad6992e7`; publication run
[`39320101643`](https://github.com/lapismd/storybook-addon-visual-delta/actions/runs/39320101643)
records the successful build and original failed smoke. Read-only recovery run
`39325220413` passes both native smokes and emits the measured profile artifact.
Its browser inventory, source/lock identities and font hash are verified before
the candidate pin changes. Promotion requires the dependency PR canary. No baseline
mutation or npm publication is approved by this image decision.

The built-in doctor now checks the selected profile version. Its new
`src/node/capture-runner-doctor.spec.ts` regression fails twice before repair
when profiles select newer Playwright versions; it must pass after repair.
The profile-lock assertion retains its existing counted-line budget; a hosted
formatting regression and correction are recorded with the candidate evidence.
Exact publication identities, verification and remaining gates are recorded in
[`2026-10-19-playwright-profile-cutover.md`](../records/2026-10-19-playwright-profile-cutover.md).

## Review checklist

Before declaring conformance:

- The changed behavior has a stable requirement ID
- The requirement has focused automated evidence or a declared gap
- Compare-only commands wrote no baseline
- Exact scope stayed frozen, including empty scope
- Review state, result state, coverage, and eligibility stayed independent
- Error and cancellation paths preserved trustworthy prior state
- Host adapters did not redefine portable package behavior
- Existing unrelated working-copy changes remain untouched

Related contracts: [System specification](./index.md), [Specification governance](./spec-governance.md), [Test runs and scopes](./test-runs-and-scopes.md), and [UI catalog host profile](./host-profile.md).

### Native smoke HOME recovery

VD-GOV-012 and VD-GOV-013 cover verification-only recovery in
`.github/workflows/verify-visual-delta-ci.yml`. Run `39320101643` published the
approved 1.62.1 image, but both native jobs failed because GitHub injected its
uid-1001-owned HOME before Firefox launch. The producer now restores root HOME
in each launching step. Publication policy guards test both steps individually.
The recovery workflow has only read permissions and verifies the immutable tag,
both source labels and the embedded lock before running the same native smoke
and profile jobs. The policy regression compares those jobs across workflows.
See [`2026-10-19-native-smoke-recovery.md`](../records/2026-10-19-native-smoke-recovery.md)
for exact before/after results and remaining profile qualification.

### Captured comparison presentation fixtures

VD-UI-003 and VD-UI-005 retain exact capture-profile freshness checks. The
committed example result records Playwright 1.61.1 and must remain historical.
`tests/manager-captured-actual.spec.ts` supplies explicitly synthetic current-profile
sidecars only for captured-pane layout acceptance; original PNGs and result
metadata stay unchanged. The same suite proves the historical profile falls
back without exposing a fresh actual. This extraction lowers the oversized
manager test's counted-line budget under unchanged VD-ARCH-006. Native image
and provider evidence remain distinct from synthetic presentation fixtures.
See [`2026-10-19-manager-capture-fixture.md`](../records/2026-10-19-manager-capture-fixture.md).

### Approved 0.0.8 publication preflight

The user has approved the public 0.0.8 release under VD-GOV-009 and VD-GOV-016.
Exact Version Packages source, public version/tag absence, artifact inspection
and current audit results are recorded in
[`2026-10-19-release-0.0.8-audit-decision.md`](../records/2026-10-19-release-0.0.8-audit-decision.md).
VD-GOV-008 still blocks on two development-only findings; production audit is
clean. A trial Changesets 3 upgrade leaves the Markdownlint braces path and is
not the release candidate. At that preflight no exception was approved or implemented. The subsequent
bounded approval and implementation below supersede that pending decision.

### Approved bounded audit exception implementation

The user explicitly approved the two exact development-tool findings for 0.0.8.
VD-GOV-008 now permits the bounded risk decision under its canonical exception.
`scripts/release-audit-policy.mjs` and `scripts/check-release-audit.mjs` enforce
exact source/lock/tarball identities, raw full and clean production reports,
expiry, published-version absence and no available upstream fix. Regression
coverage in `scripts/release-audit-policy.spec.mjs` exercises acceptance and
rejection boundaries; the tag and protected publisher both retain exact-source
approval. No dependency or packaged source bytes change. Full audit remains
non-clean; qualification and publication results belong in the new owning
release record.

### Canonical release archive compression

The pre-tag guard in run 39335863411 correctly rejected a nonportable local
gzip checksum before creating any tag. Hosted Node 24.15.0 produces different
gzip bytes from the local pnpm runtime while the complete decompressed tar
bytes are identical. VD-GOV-008 now pins the exact canonical Linux archive plus
the unchanged reviewed tar payload. The archive identity regression rejects
either changed compression or changed payload. This does not admit additional
findings, alter the lock or package contents, or broaden exception lifetime.

### Verified immutable release completion recovery

Run 39337032314 publishes and verifies the exact 0.0.8 npm artifact after slow
registry metadata/tarball visibility. The downstream release job remains skipped
even after its successful provenance dependency is rerun. VD-GOV-009 now requires
an explicit `always()`/success condition and permits approval-bound, read-proof
GitHub release recovery. `scripts/complete-github-release.mjs` validates the
original source/tag and all four successful release gates before idempotent
completion; its regressions reject failed or mismatched evidence. The manual
recovery workflow contains no npm publish or tag mutation. Package bytes, version,
lock, existing tag and consumed audit exception remain unchanged.

## 2026-10-23 native capture qualification

Native profiles use schema version 2 with actual host provenance and isolated
baseline/artifact namespaces. Existing schema version 1 Docker profiles, default
baseline paths and the pinned image remain unchanged. The new native workflow
qualifies macOS and Linux against disposable fixture PNGs. No committed PNG
baseline was created, replaced, renamed or deleted for this change.

The initial focused package boundary passed 32 tests. The new profile path
regression first failed 2 of 5 cases, then passed after shared path resolution
and local configuration were implemented. The final complete unit run passes
586 tests across 126 files. The canonical `pnpm check` lanes pass with
`VITEST_MAX_WORKERS=4`; this bounds local resource contention without changing
assertions or timeouts. The original default-concurrency configuration import
timeout also passes on its exact focused rerun. Specification, architecture,
Node build, package lint, release intent and packed public-worker checks pass.

The panel lane initially reported 1/13 and then 3/13 cold-load failures. An
independent ten-page browser probe reproduced a Python static-server connection
reset. The package-owned Node server passes concurrent request, MIME, HEAD and
path-boundary tests, and the cold panel lane now passes all 13 cases including
accessibility checks. Manager/overlay acceptance passes 55 cases with one
pre-existing disabled history case.

Both source and packed-package native acceptance pass on macOS ARM64 with
Chromium and WebKit: primary, mode and interaction creation; unchanged
verification; strict mismatch and missing-baseline outcomes; persisted PNGs and
truthful sidecars; and compare-only baseline preservation. Validation uses only
an ignored disposable consumer with links to the existing installed toolchain;
publishable manifests and lockfiles contain no local dependency references.

Firefox was initially absent. After installation, a standalone Playwright
launch still fails on this host with sandbox-extension and compositor errors.
That external browser failure prevents completing the full browser-matrix lane
locally, and the local Docker daemon is unavailable for a fresh container run.
Hosted native run `40071930815` now passes on macOS and Linux with Chromium,
Firefox and WebKit for source `ff27fc64902b074ac824a7a7bb7ab22527cd4e07`.
Canonical ARM64 package, panel, browser-matrix and manager acceptance also pass
in run `40071930818`. The subsequent Storybook security repair requires fresh
qualification on its own source. No committed baseline replacement is approved.

## 2026-10-24 native reuse parity

VD-RUN-007/008 and VD-BASE-005/009 require native captured-actual reuse and
passing affected exclusions when measured environment evidence is complete.
`native-font-manifest.spec.ts` qualifies content-derived macOS/Linux font
identity, registration/configuration changes and conservative probe failures.
`native-artifact-inputs.spec.ts` qualifies active-profile artifact staging and
symlink isolation. `native-capture-reuse.spec.ts` qualifies cached comparisons and profile
invalidation. `native-affected-reuse.spec.ts` proves that changed fonts, browser
versions and OS versions invalidate passing exclusions. The public native
acceptance uses committed `tests/visual` baseline paths, and its staged-input
regression proves host/worker passing fingerprints agree while baseline edits
remain story-owned rather than becoming global capture changes. The public native
acceptance script covers full reruns, affected
no-ops, modes, interactions, multiple browsers, corrupt actuals and fresh runs.
Results and remaining qualification are recorded in
[native parity evidence](../records/2026-10-24-native-reuse-parity.md).

The user-authorized dependency and 0.1.1 version consolidation retains ordinary
qualification and generated Changesets metadata; its inspected PR mapping and
combined validation are recorded in [consolidated candidate evidence](../records/2026-10-24-consolidated-native-release.md).

The jsdom 30.1 iframe-realm regression is covered by the original
`capture.spec.ts` focus-restoration case and `capture-focus.spec.ts`, which
proves preview focus is blurred only during capture and restored afterward.
The exact original regression changed from one failure to zero; both capture
files pass 13 tests and the full package check passes 619 tests. Panel browser
acceptance passes 13 tests. Manager acceptance passes 55 tests with one existing
skip after its chip-geometry observation waits for placement settlement.
The complete browser-matrix acceptance passes in the pinned CI multi-architecture
image on native x86 Linux, including Chromium, Firefox, WebKit, explicit project
selection, warning-mode non-passing outcomes and fatal infrastructure failures.
The native host lacks WebKit libraries; the ARM64 child image failed under
emulation and is not qualification evidence. Consumer release acceptance remains
a separate gate.

CI also exercised the changed manager test's counted-line budget. Its geometry
expectation now lives in `tests/manager-chip-geometry.ts`; the original file's
recorded budget decreases from 248 to 243 counted lines. The architecture
regression suite passes 20 tests and the complete captured-actual browser family
passes three tests after extraction. No architecture limit or assertion changes.

The jsdom 31 development intake verifies contained, centered mode thumbnails
against the computed position reported by real Chromium (`50% 50%`). The
original mode-selector target failed one of three cases before normalizing
that expectation; its fit, positioning, selection and preview-open assertions
remain enabled.

### Playwright 1.65 candidate qualification

Publication run `43540534442` passed the multi-platform build, native x64 and
ARM64 smoke jobs, and capture-profile assembly for source
`011fbe152a884c3b6e5afd8842d557775c33b4f9`. Candidate pins retain the actual
profile artifact; the previous 1.62.1 evidence above stays historical.
Before repair, `node scripts/check-ci-image.mjs` rejected both 1.65 package
versions against the old image policy. Exact-pin guards and negative mutation
tests advance together. Required hosted ARM64 panel, manager and three-browser
acceptance remain pending on this candidate; no committed PNG changes.

During the follow-up tooling bootstrap the reviewed 1.65.0 profile stayed
pinned until Playwright 1.65.1 had an inspected immutable image. Its exact two
version-guard findings blocked promotion; the pinned toolchain passed 619
units, Node build and fresh static Storybook. See
[bootstrap evidence](../records/2026-11-14-tooling-followup-bootstrap.md).
No audit exception or baseline mutation is approved by that bootstrap.

The 1.65.1 immutable image workflow `43560743507` passed publication, native
x64/ARM64 smoke and profile assembly. Its actual profile is retained in
[image promotion evidence](../records/2026-11-14-playwright-1651-promotion.md).
Before promotion the exact CI-image guard reports two package-version errors.
Profile constants and strict drift fixtures advance to the measured image;
functional/browser qualification remains required with baselines untouched.

Manager navigation regression retains a deliberately pending unrelated fetch:
the original shared helper times out once; navigation must instead reach the
real visible manager. The delayed missing-baseline scenario explicitly releases
its story play only after asserting provisional UI. These are test-harness
repairs; the complete consuming manager suite and cold fixture/static/browser
lanes remain required. See
[manager readiness evidence](../records/2026-11-14-manager-readiness-boundaries.md).
