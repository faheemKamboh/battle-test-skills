# Deployment verification

Check application health and behavior after deployment.

Category: Infrastructure and deployment

## Consolidated implementation

[Infrastructure and deployment review](../workflows/deployment-readiness/SKILL.md) · [Standards](../workflows/deployment-readiness/references/standards.md) · [Scenario matrix](../workflows/deployment-readiness/references/scenarios.md)

Failure to challenge: Wrong artifact is deployed.

Defensive probe: Compare source/build digest with observed runtime revision and smoke behavior.

Evidence: Artifact provenance and deployment metadata.

## Evaluation

Individual execution: not yet independently tested. The baseline scenario is included in the workflow's gate test fixture; this establishes only that the gate expects the record, not that the technique detects real defects.

[Initial evaluation](../evaluations/deployment-readiness.md) · [Hardening results](../workflows/deployment-readiness/RESULTS.md)
