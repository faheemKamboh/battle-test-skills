# Battle Test Skills

Practical, standards-led workflows for testing applications before release. Load the relevant skill, not the entire catalog.

## Workflows

| Skill | Baseline scenarios | Evidence gate self-test |
| --- | ---: | ---: |
| [Application discovery](workflows/discovery-audit/SKILL.md) | 10 | [42/42](workflows/discovery-audit/RESULTS.md) |
| [Code and architecture review](workflows/code-architecture-review/SKILL.md) | 10 | [42/42](workflows/code-architecture-review/RESULTS.md) |
| [Functional QA](workflows/functional-qa/SKILL.md) | 10 | [42/42](workflows/functional-qa/RESULTS.md) |
| [Adversarial testing](workflows/adversarial-qa/SKILL.md) | 10 | [42/42](workflows/adversarial-qa/RESULTS.md) |
| [Frontend and UX testing](workflows/frontend-ux-audit/SKILL.md) | 10 | [42/42](workflows/frontend-ux-audit/RESULTS.md) |
| [API and integration testing](workflows/api-integration-audit/SKILL.md) | 10 | [42/42](workflows/api-integration-audit/RESULTS.md) |
| [Application security review](workflows/application-security-audit/SKILL.md) | 15 | [42/42](workflows/application-security-audit/RESULTS.md) |
| [Database and migration integrity](workflows/database-integrity-audit/SKILL.md) | 15 | [42/42](workflows/database-integrity-audit/RESULTS.md) |
| [Business and financial integrity](workflows/business-financial-audit/SKILL.md) | 10 | [42/42](workflows/business-financial-audit/RESULTS.md) |
| [Performance and capacity testing](workflows/performance-audit/SKILL.md) | 10 | [42/42](workflows/performance-audit/RESULTS.md) |
| [Reliability and recovery testing](workflows/reliability-chaos-testing/SKILL.md) | 10 | [42/42](workflows/reliability-chaos-testing/RESULTS.md) |
| [Infrastructure and deployment review](workflows/deployment-readiness/SKILL.md) | 10 | [42/42](workflows/deployment-readiness/RESULTS.md) |
| [Observability and operations review](workflows/observability-audit/SKILL.md) | 10 | [42/42](workflows/observability-audit/RESULTS.md) |
| [Test quality and debugging](workflows/test-quality-debugging/SKILL.md) | 10 | [42/42](workflows/test-quality-debugging/RESULTS.md) |
| [AI and coding agent audit](workflows/agent-output-audit/SKILL.md) | 10 | [42/42](workflows/agent-output-audit/RESULTS.md) |

All 160 [catalog entries](CATALOG.md) map to fifteen standalone skills. Each contains a compact procedure, primary-source references, scenario matrix, evidence registry and optional executable gate. The [design contract](DESIGN.md) establishes nine principles, with applicable community standards and documented failures first.

## Use

Copy one workflow directory into the skill directory supported by your agent. Read its SKILL.md. Establish authorized scope, verify applicable standards, prepare an approved test plan and gather real evidence. Use the included gate with independently trusted observations. Do not let the investigator control the approved plan or trusted evidence. An eligible gate result is not authorization to deploy.

## Evaluation

The evidence-gate self-test matched 630/630 expected decisions. A separate [artifact and ledger integrity test](evaluations/artifact-integrity.md) matched 23/23 real-filesystem assertions. The earlier synthetic decision checks matched 105/105; the earlier local application lab reported 28/30, with two browser checks blocked. These results do not establish independent agent effectiveness. Individual technique trials and blinded Claude Code/Codex trials remain pending.

* [Hardening results](evaluations/hardening.md)
* [Prior results](evaluations/README.md)
* [Application lab](evaluations/application-lab.md)
* [Evaluation guide](EVALUATION.md)

Run `node tests/hardening-checks.mjs` with Node.js 18+. The fixture data is synthetic, never evidence of actual project readiness. Only test authorized systems; never publish private code, credentials or customer data.

[MIT license](LICENSE) · [References](REFERENCES.md)
