# Compatible development dependency maintenance notes

Storybook patch PR #106 passes compatibility guard inputs but is blocked solely
by absent Changesets intent after the earlier preflight repair. PR #108 changes
the controlled Changesets changelog adapter across a major and must remain held.

VD-GOV-022 introduces source-owned note preparation for narrowly compatible
existing development declarations. A readonly trusted-base step interprets
SHA-bound candidate data, then the existing repository App may commit one empty
Changeset through an expected-head API write. Authored notes, unsafe inputs and
stale source evidence cannot be overwritten. Preparation does not qualify
functional compatibility and retains every ordinary final-head CI gate.

The initial pure helper has 16 passing cases. Review identified caret-zero
resolution semantics and full first-party snapshot preservation to strengthen
before deployment. API, workflow and final-head acceptance remain pending. No
package/image publication or visual-baseline change is included.

The final pure/API/workflow boundary has 48 passing cases. A readonly live probe
of PR #106 validates its complete scope, Git blobs and first-party graph and
prepares `.changeset/dependency-maintenance-106.md`; no credential was minted
and no candidate write occurred. The workflow writer is additionally bound to
its event identity, revalidates all data, commits only one note through an
expected-head mutation and leaves normal candidate qualification required.

All 619 product unit cases pass on the unchanged product source with two workers
and a canonical temporary directory. An initial install lacked the locked
Darwin Rolldown optional binding; a frozen optional-dependency install restored
it without changing manifests or lockfiles. Earlier native runs reported four
timeouts plus one interaction failure; the exact four-file rerun cleared 34/35,
and its remaining file-heavy cache case passed alone with its original deadline.
The subsequent full 619-case run passes with assertions and deadlines unchanged.
All eight specification lanes (including the complete script cohort), typechecks,
Node build, package lint, architecture, CI-image policy and actionlint pass.

The source-reader fixture had one macOS temporary-directory alias failure; only
its scratch root is canonicalized, preserving all symlink/directory rejection
assertions. A CI-contract extraction lowers its existing budget from 74 to 63
counted lines. Initial missing SUMMARY/build prerequisites and the first workflow
image declaration finding were corrected. Hosted and live writer/idempotence
qualification remain pending. No package, image or baseline is published.
