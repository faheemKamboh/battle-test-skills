# Battle Test Skills

A practical collection of workflows for reviewing and testing applications before release. Each workflow covers a department of production readiness and can be loaded on its own.

## Consolidated skills

| Skill | Catalog entries | Synthetic checks | Independent agent trial |
| --- | ---: | --- | --- |
| [Application discovery](workflows/discovery-audit/SKILL.md) | 10 | [6/6](evaluations/discovery-audit.md) | Not run |
| [Code and architecture review](workflows/code-architecture-review/SKILL.md) | 10 | [6/6](evaluations/code-architecture-review.md) | Not run |
| [Functional QA](workflows/functional-qa/SKILL.md) | 10 | [6/6](evaluations/functional-qa.md) | Not run |
| [Adversarial testing](workflows/adversarial-qa/SKILL.md) | 10 | [6/6](evaluations/adversarial-qa.md) | Not run |
| [Frontend and UX testing](workflows/frontend-ux-audit/SKILL.md) | 10 | [8/8](evaluations/frontend-ux-audit.md) | Not run |
| [API and integration testing](workflows/api-integration-audit/SKILL.md) | 10 | [7/7](evaluations/api-integration-audit.md) | Not run |
| [Application security review](workflows/application-security-audit/SKILL.md) | 15 | [7/7](evaluations/application-security-audit.md) | Not run |
| [Database and migration integrity](workflows/database-integrity-audit/SKILL.md) | 15 | [7/7](evaluations/database-integrity-audit.md) | Not run |
| [Business and financial integrity](workflows/business-financial-audit/SKILL.md) | 10 | [7/7](evaluations/business-financial-audit.md) | Not run |
| [Performance and capacity testing](workflows/performance-audit/SKILL.md) | 10 | [7/7](evaluations/performance-audit.md) | Not run |
| [Reliability and recovery testing](workflows/reliability-chaos-testing/SKILL.md) | 10 | [7/7](evaluations/reliability-chaos-testing.md) | Not run |
| [Infrastructure and deployment review](workflows/deployment-readiness/SKILL.md) | 10 | [8/8](evaluations/deployment-readiness.md) | Not run |
| [Observability and operations review](workflows/observability-audit/SKILL.md) | 10 | [8/8](evaluations/observability-audit.md) | Not run |
| [Test quality and debugging](workflows/test-quality-debugging/SKILL.md) | 10 | [8/8](evaluations/test-quality-debugging.md) | Not run |
| [AI and coding agent audit](workflows/agent-output-audit/SKILL.md) | 10 | [7/7](evaluations/agent-output-audit.md) | Not run |

All 160 [catalog entries](CATALOG.md) are retained and mapped to the fifteen workflows. The standalone SKILL.md files specify when to use them, procedures, tools and a release gate.

To use a skill, copy its directory into the skill directory supported by your agent, or read and follow its instructions manually. Start with discovery, then select only the relevant workflows. The linked catalog and evaluation records are optional background.

## Testing

Run `node tests/fixture-checks.mjs` with Node.js 18 or later to reproduce the synthetic evidence tests. These tests check sample decision logic; they do not execute an agent or live application. See [evaluation results](evaluations/README.md) and the [evaluation guide](EVALUATION.md).

A second [local application lab](evaluations/application-lab.md) matched 28 of 30 expected outcomes: fourteen clean controls passed, fourteen known seeded faults were detected and two browser checks were blocked. These were author-directed representative probes, not independent agent runs.

Only test systems you own or have permission to test. Never publish private source, customer data, credentials or identifiable application details.

[MIT license](LICENSE) · [References](REFERENCES.md)
