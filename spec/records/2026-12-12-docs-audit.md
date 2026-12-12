# Documentation sanitizer and matcher audit

The installed main graph reports four findings: moderate and high DOMPurify
advisories at Mermaid's 3.4.17 resolution, and two low minimatch findings at
11.0.8/11.0.9. The published fixes are DOMPurify 3.5.0 and minimatch 11.0.10.

Workspace-owned, parent/version-qualified overrides consume those released
fixes. Mermaid is used by the package-owned specification Markdown renderer;
matcher resolutions belong to development Storybook/Markdown tooling. The
source-qualified versioning workspace hash follows the reviewed policy bytes.
No baseline, runtime export, advisory exception or publication gate changes.

Required qualification: repeat the exact full audit to zero findings, retain a
clean production audit, run the package and specification checks, build Node
output and static Storybook, and qualify the normal hosted browser lanes.

The exact full audit goes from four findings to zero; production remains zero.
All 619 unit tests, 213 repository script tests, eight aggregate specification
lanes, both TypeScript targets, Node output and publint pass. A first local VCS
fixture attempt hit the user's global 1Password signing hook; the exact four-case
fixture and complete check then pass with command-scoped Git signing disabled.
No persistent signing configuration or test assertion changes. The lock retains
pnpm's own canonical serialization, limiting the resolution diff to 39 lines.
Static documentation and hosted browser qualification remain pending.
