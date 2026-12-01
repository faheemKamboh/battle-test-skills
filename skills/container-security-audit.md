# Container security audit

Review container images and runtime settings.

Category: Infrastructure and deployment

## Consolidated implementation

[Infrastructure and deployment review](../workflows/deployment-readiness/SKILL.md) · [Standards](../workflows/deployment-readiness/references/standards.md) · [Scenario matrix](../workflows/deployment-readiness/references/scenarios.md)

Failure to challenge: Container has excessive runtime privilege.

Defensive probe: Review image digest, user, capabilities, dependencies and mounted data in authorized environment.

Evidence: Image and runtime configuration.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/deployment-readiness.md) · [Hardening results](../workflows/deployment-readiness/RESULTS.md)
