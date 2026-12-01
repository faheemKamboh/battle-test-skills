# Execution contract

## Nine design principles, in order

1. Follow applicable community standards and learned failure modes.
2. Try to disprove correctness, not demonstrate it.
3. Repeat discovery, test, challenge, remediation (only if authorized) and verification within an agreed budget.
4. Do not skip, weaken or fabricate evidence.
5. Generate cases from the actual application, not just generic examples.
6. Separate investigation, challenge and verification; use independent contexts where available.
7. Require evidence gates, not a self-reported pass.
8. Challenge the skill itself using clean and defective controls.
9. Keep the core short; load deeper references when needed.

## Scope and sources

Start by recording target, source revision or artifact digest, environment, authorized operations, data policy, time/resource limits and cleanup. Read the official standards in the skill's reference list; check edition, applicability, authority and exact requirement or section. Record date, version, URL, locator, interpretation and reason for use. Distinguish formal requirements, guidance, research and incident lessons. Do not claim compliance from a title, abstract or scanner. If a needed source is inaccessible, record the gap. Do not invent clause IDs. Research relevant vendor advisories and postmortems for the actual stack; translate failure mechanisms into bounded defensive checks, not attack instructions.

## Plan before execution

Review every scenario in the skill registry. Expand each applicable one to actor, input class, state, entry point, dependency, expected behavior and independent oracle. Add application-specific checks for uncovered risk and interactions. Explicitly document exclusions and have the scope owner approve them; absence of a feature is not proof that related risks are absent. Freeze the approved plan outside the investigator's write access before execution. Give each check a unique ID; record standards mapping, exact expected observation, risk and method. Keep test artifacts private unless sanitized and explicitly shareable.

## Investigator, challenger, verifier

Investigator: execute the plan with real tools; preserve commands, environment, input, actual outputs and side effects. For every applicable scenario use a clean control, a known-fault negative control (safe fixture or documented equivalent), and the target test. The clean and faulty controls establish whether the probe can distinguish correctness. Do not introduce mutants into production or release branches.

Challenger: independently question expected behavior, test design, coverage, false positives, stale output, mocks, alternate paths and interactions. Seek new counterexamples; add checks to a newly approved plan, not a silently altered one.

Verifier: reproduce decisive checks in fresh contexts and inspect actual evidence; require before-fix failure and after-fix success plus affected regressions when remediation is authorized. Record separate reviewer identity and outcome. If only one agent is available, do staged self-review but do not call it independent.

## Stop conditions

Stop at exhausted time or resource budget, unsafe target, missing tool/source, unapproved action, failed recovery, unresolved defect, or completed required checks. Record failure, blocked, not applicable and unknown explicitly. Never delete failing tests, soften assertions, substitute mock behavior, suppress failures, alter approved requirements, falsify logs, or claim skipped work as passed. Re-run affected evidence after revision/configuration changes.

## Evidence gate

Use the bundled gate only with a scope-owner-approved plan and trusted evidence records obtained independently of the investigator. The gate checks structure, completeness, binding, control outcomes and declared review separation. The CLI also checks every observation is accounted for, opens regular files beneath a protected artifact root, rejects unsafe paths and symlinks, and recomputes SHA-256 with bounded reads. It checks bytes, not provenance or semantic truth; the root and ledger must be protected against investigator writes. Unreported observations block eligibility, including failures and blocked results. It cannot authenticate identities, determine source authority or prove correctness. A complete result is eligible for human review, not a production release authorization. A failed or blocked result must not be promoted to complete.

## Maintenance

The canonical evidence gate and artifact module are `scripts/gate.mjs` and `scripts/artifact-integrity.mjs`; every skill bundles identical copies so it is installable without the rest of the repository. Run the hardening suite after changes. Keep earlier evaluation records and preserve limitations. No mandatory network calls at install time; standards research occurs at execution time when authorized and available.
