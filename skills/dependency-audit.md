# Dependency audit

Review dependency necessity, maintenance and compatibility.

Category: Code quality and architecture

## Consolidated implementation

[Code and architecture review](../workflows/code-architecture-review/SKILL.md) · [Standards](../workflows/code-architecture-review/references/standards.md) · [Scenario matrix](../workflows/code-architecture-review/references/scenarios.md)

Failure to challenge: Dependency API or version is assumed.

Defensive probe: Check installed definitions, lockfile, advisories and runtime usage.

Evidence: Version and verified symbol or behavior.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/code-architecture-review.md) · [Hardening results](../workflows/code-architecture-review/RESULTS.md)
