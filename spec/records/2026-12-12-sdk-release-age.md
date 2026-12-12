# Already-adopted SDK resolution in dependency updates

Dependabot run `48877129729` failed with
`ERR_PNPM_NO_MATURE_MATCHING_VERSION` while resolving the exact already-adopted
`@lapismd/spec-validator@0.2.2` pin. The release-age gate blocked tooling needed
to calculate an unrelated Storybook update.

The workspace exempts only the exact SDK package name from pnpm minimum release
age. It retains authoritative workspace overrides, the reviewed exact SDK pin,
third-party quarantine, provenance, package acceptance and dependency audits.
No runtime source, public exports, lock resolution or capture baseline changes.

A real isolated pnpm lock-only install with the workspace configuration and
minimum release age of 1440 minutes failed before the change for SDK 0.2.2.
The identical install succeeds with the exact-name exemption. A second real
install of third-party `css-what@8.1.0`, released less than 14 days earlier,
continues to fail with `ERR_PNPM_NO_MATURE_MATCHING_VERSION` under a 20160-minute
age. These fixtures use ignored scripts and pnpmfiles and do not modify the
repository dependency graph.

The source-qualified versioning workspace hash is refreshed for the reviewed
exact-name exception; the development-override normalization remains unchanged.

Validation: all 213 repository script tests, eight aggregate specification lanes,
positive/negative pnpm resolution probes, frozen lock-only install,
specification lint, validation, build and first checks, release-intent check,
and changed-file formatting. Hosted acceptance remains required before merge.
