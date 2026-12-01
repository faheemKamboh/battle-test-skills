---
name: deployment-readiness
description: Audit CI/CD, environment parity, configuration, containers, backups and releases.
---

# Infrastructure and deployment review

## Procedure

1. Identify target environment, revision, artifact, CI gates, configuration and staging/production differences.

2. Review pipeline permissions, dependency pins, container privileges, secrets handling, migrations and startup with the intended artifact.

3. Deploy only to an approved environment. Verify actual revision, health and critical journeys; measure cold starts and availability during transitions.

4. Restore a backup in isolation and reconcile data. Exercise rollback or documented forward recovery with schema compatibility. Record CI run, build and recovery evidence.

## Evidence and decision

Record scope, revision, environment, commands, expected and actual outcomes, finding locations, severity, reproduction and unknowns. Separate confirmed, suspected and blocked checks. Report pass only with current evidence. Do not make changes or perform high-impact operations without authorization; stop if prerequisites or safe execution are missing.

Release gate: Intended artifact verified after deployment; recovery plan tested.

Suggested tools: CI logs, container scanner, deployment metadata, smoke tests, backup tooling.

## Coverage

* Ci cd audit: Review build, test and deployment pipeline controls.
* Deployment verification: Check application health and behavior after deployment.
* Environment parity testing: Identify relevant differences between environments.
* Configuration audit: Check application and infrastructure configuration.
* Container security audit: Review container images and runtime settings.
* Backup verification: Check backup creation and integrity.
* Restore verification: Restore a backup into an isolated environment and validate it.
* Deployment rollback testing: Verify recovery from a faulty deployment.
* Zero downtime deployment testing: Check availability during a release.
* Cold start testing: Measure startup and first-request behavior.
