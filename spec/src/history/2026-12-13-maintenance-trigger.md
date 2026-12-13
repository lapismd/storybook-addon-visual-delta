# Compatible dependency intent trigger repair

GitHub run 49042160409 fails before creating jobs: public repositories restrict
`pull_request_target` by default. Source and hosted PR qualification of #109
could not expose this platform startup boundary. No candidate write occurred.

Use completed canonical Visual Delta CI PR runs instead. Trusted immutable main
code reads only candidate Git data, requires one same-repository associated PR
and exact head, and retains all Dependabot, scope, App-mint and compare-and-swap
guards. No Actions security policy changes, candidate artifact downloads or
merge bypasses are introduced. An initial missing-intent failure may initiate
preparation; the App-authored note still requires ordinary final-head CI.

The manual main pilot run 49043077429 was dispatched before this correction.
Local trigger and CI-image contracts pass all 74 cases. All eight specification
lanes, TypeScript checks and actionlint pass. The first specification attempt
correctly rejected the missing navigation entry; it is now mapped. Hosted
qualification and the live #106 pilot remain pending.
