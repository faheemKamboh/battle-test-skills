# Hardening evaluation

2026-12-02. The pure gate function and fixture runner were executed in a JavaScript runtime. 630/630 expected decisions matched across fifteen registries containing 160 baseline scenarios. Each workflow received 42 cases, including missing coverage, fake references, stale and cross-bound evidence, negative-control failure, blocked tools, duplicate IDs, open findings, missing regression evidence and approved exclusions.

This is an author-directed self-test of the gate, not an independent trial of SKILL.md instructions, not a test of all 160 techniques and not an application security certification. The suite creates synthetic plan and observation records. It cannot establish authenticity, real reviewer independence, semantic correctness of the tests, accuracy of standards interpretation or completeness of application-specific discovery. The published Node CLI and file-loading wrapper were not independently executed in this environment; the pure functions were executed. Test with Node.js 18+ using `node tests/hardening-checks.mjs`.

[Raw results](hardening-results.json) · [Test source](../tests/hardening-checks.mjs) · [Design contract](../DESIGN.md)

Prior [fixture tests](README.md) and [local application lab](application-lab.md) are preserved. Frontend browser remains blocked in the prior environment. Next evaluation: blinded with/without-skill trials in Claude Code and Codex on unfamiliar applications, with independent scorers, clean controls and seeded defects. Do not relabel these gate checks as agent runs.

## Artifact integrity follow-up

The local Node.js artifact module passed 23/23 real-filesystem and ledger assertions. This is separate from the 630 pure decision tests. See [the artifact integrity report](artifact-integrity.md). Combined CLI execution remains unverified.
