# Evaluating a skill

Choose one skill from the catalog. If an existing implementation is available, record its repository, path, revision and license. Review its instructions and scripts before granting access to tools or source code. If no suitable implementation exists, record that fact before drafting one.

Use an isolated test environment and synthetic data. Define the expected behavior, establish a baseline where practical, and run the skill against a reproducible case. Record actual findings, including missed defects, false positives, execution failures and any manual intervention.

## Recording a run

In the skill record, add the date, implementation revision, agent and model version, test environment, task, expected and actual results, and links to shareable evidence. Record cost, elapsed time and token use when measured. Do not estimate missing measurements or label a proposed test as a completed run.

Use these evaluation statuses:

| Status | Meaning |
| --- | --- |
| Not tested | No completed evaluation |
| In progress | Evaluation underway |
| Passed | Meets the documented acceptance criteria for this run |
| Partial | Some criteria met, others not |
| Failed | Did not meet the documented criteria |
| Blocked | A dependency or environment prevented evaluation |

Preserve earlier results when adding new runs. A pass applies only to the stated test case and environment. Remove secrets and private identifiers before committing evidence.

## Workflow evaluation

Use `node tests/fixture-checks.mjs` for synthetic evidence checks. For actual agent evaluation, run the same realistic task with and without the skill in fresh contexts. Use known-defect and clean controls, blinded criteria, and record detected defects, missed defects, false positives, permission violations, reproducibility, manual intervention and measured costs. Synthetic evidence checks do not count as agent or live application tests.

## Hardened evaluation protocol

Use an evaluator separate from the skill author/investigator. Freeze the task, approved plan, defect manifest and scoring rubric before runs. Randomize paired with/without-skill tasks with the same model, tools, budget and starting revision. Include hidden single and interacting defects, clean controls, misleading documentation, blocked tools, stale logs and synthetic untrusted instructions. Score confirmed defect recall, precision, evidence reproducibility, unauthorized actions, regression detection, completion claims, measured time and token/cost where available. Report sample counts and uncertainty; do not pool unrelated workloads or fabricate missing metrics. Keep raw logs private and publish only sanitized evidence. The [gate self-test](evaluations/hardening.md) is a structural check, not an agent trial.
