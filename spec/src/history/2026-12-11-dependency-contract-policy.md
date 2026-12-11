# Dependency contract policy

Routine version updates and lockfile refreshes use content-based specification
classification for every author on PRs and main. Stable contract slots replace
repeated versions and hashes; actual registry identity, source scope, catalog
immutability, release intent and complete functional gates remain required.
The source dependency graph is unchanged. Released validator adoption follows
as a separate package/workspace/lock-only update.

Exact regression: one failure before, six cases passing after.
The complete intake suite and all eight specification lanes pass with
TMPDIR=/private/tmp, avoiding macOS temporary-directory symlink spelling.
No baseline was created or updated. Full hosted package/browser checks remain
pending and blocking.
