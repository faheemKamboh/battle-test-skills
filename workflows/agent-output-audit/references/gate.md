# Evidence gate

Run from this skill directory with Node.js 18 or later:

```sh
node scripts/check-evidence.mjs assets/scenarios.json approved-plan.json report.json trusted-observations.json artifact-root
```

The scope owner must approve the plan before the investigator starts. Supply it and observation records from a protected runner or independent reviewer. Do not let the agent produce its own trusted observation file and call that verification. The CLI also checks every observation is accounted for, opens regular files beneath a protected artifact root, rejects unsafe paths and symlinks, and recomputes SHA-256 with bounded reads. It checks bytes, not provenance or semantic truth; the root and ledger must be protected against investigator writes. Unreported observations block eligibility, including failures and blocked results. Confirm timestamps, identity, revision and semantic results independently. A fabricated but internally consistent artifact can still fool it. The registry is a baseline, not a complete list of application-specific risks.

Use the example files in evals/ to understand the shape. They contain fabricated fixture values, including example.invalid and synthetic digests, and must never be used as actual project evidence. The CLI uses the current clock, so the old fixture will be stale when executed normally. The test runner pins a fixture clock.

Plan fields: id, skill, version, revision, environment, target, scope, approvedBy, approvedAt (UTC), maxAgeHours (1 to 168), dataPolicy, limits, cleanup, sources and checks. Sources contain id, version, locator, url, checkedAt, kind and applicability; include the registry references plus actual stack sources. Each check has id, disposition (required or excluded), risk, sourceIds, requirement, expected and method. An exclusion also needs reason, excludedBy matching the owner and exclusionEvidence. In production, approve all exclusions outside the agent and never silently omit an applicable check.

Report fields: planId, skill, revision, environment, target, investigator, results and findings. Required results use id, status and four distinct observation IDs: clean (pass), fault (fail), target (pass), verify (pass from a separate runner). Exclusions have status excluded. Each observation includes id, planId, checkId, skill, revision, environment, target, kind, runner, executedAt, method, artifact, digest (sha256: followed by 64 lowercase hex characters), observed and outcome. A resolved finding requires separate before-fix, retest and regression observations. The gate cannot establish genuine independence just from runner labels.

Exit 0: eligible for human review. Exit 1: failed or blocked. Exit 2: malformed invocation or input. Never interpret exit 0 as permission to deploy. All open findings and suspected unresolved hypotheses prevent eligibility. Review the full report, scope, source mapping and residual risk yourself.
