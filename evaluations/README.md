# First evaluation

Date: 2026-12-02 (Pakistan time).

105/105 expected outcomes matched in a JavaScript runtime: 15 clean controls, 60 individual fault cases, 15 combined fault cases and 15 missing-evidence cases.

The initial draft had 72/75 matches. Three combined cases used overlapping patches, which erased earlier faults in the functional, financial and observability fixtures. The revised suite uses disjoint mutation fields and tests every listed mutation individually before combining them.

## Limits

The author designed both fixture evidence and decision functions. These are self-tests of representative decision logic, not independent validation. They do not demonstrate that an agent gathers evidence correctly or follows the SKILL.md. No real browser, database, scanner, load generator, deployment, Claude Code or Codex run was performed.

Reproduce with Node.js 18+:

```sh
node tests/fixture-checks.mjs
```

[Recorded output](fixture-results.json).

Next: run each workflow against a disposable app with seeded defects and clean controls, using independent Claude Code and Codex runs and no-skill baselines. Score actual detection, false positives, evidence, safety and measured execution cost.

## Local application lab

[The local application lab](application-lab.md) was run with a clean and deliberately faulty order service. 28/30 expected outcomes matched; two browser checks were blocked. It is a separate application-level self-test, not an independent agent trial.

## Evidence gate hardening

[Version 2 hardening](hardening.md) adds 630 synthetic decision tests across all fifteen workflow registries. Earlier results remain unchanged; independent agent evaluation remains pending.

[Artifact and ledger integrity](artifact-integrity.md): 23/23 local Node.js assertions matched.
