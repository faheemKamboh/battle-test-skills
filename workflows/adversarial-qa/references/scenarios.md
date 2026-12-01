# Failure scenario matrix

These are starting hypotheses, not evidence of defects. For each applicable scenario choose an independent oracle, safe clean/fault controls and target execution. Expand beyond this list for actual routes, roles, state, data, timing, dependencies and documented incidents.

| Scenario ID | Failure to challenge | Defensive probe | Required evidence |
| --- | --- | --- | --- |
| exploratory-testing | Exploration repeats scripted happy paths | Explore unexplored transitions, cancellation and re-entry with bounded session notes | Novel cases and state trace |
| monkey-testing | Random action sequence corrupts state | Run seeded bounded sequences and check invariants after each action | Seed, minimized sequence, state |
| fuzz-testing | Malformed values crash or hang parser | Generate bounded structured and malformed inputs; capture exception and resource behavior | Corpus, seed, minimized counterexample |
| property-based-testing | Property holds vacuously | Show generator reaches valid and invalid boundaries and predicate rejects seeded defect | Generator statistics and negative control |
| mutation-testing | Mutation suite reports success despite survivors | Introduce targeted reversible mutants; distinguish equivalent mutants and review survivors | Mutant report with denominator |
| differential-testing | Old/new implementation agree because both wrong | Use independent oracle as well as differential comparison | Reference outputs and discrepancies |
| metamorphic-testing | Metamorphic relationship is unjustified | Derive a legitimate transformation and predicted relationship; challenge with counterexamples | Property rationale and observed pair |
| state-machine-testing | Forbidden state reachable through sequence | Model transition guards and exercise repeated, reordered and interrupted actions | State trace and invariant |
| adversarial-user-simulation | Abusive but authorized use bypasses business limits | Use synthetic user roles and bounded misuse sequences; inspect durable effects | Role, sequence and actual state |
| combinatorial-testing | Pairwise misses higher-order interaction | Select risk-based three-way or higher combinations where justified | Combination coverage and reproduction |
