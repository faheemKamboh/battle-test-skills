# Failure scenario matrix

These are starting hypotheses, not evidence of defects. For each applicable scenario choose an independent oracle, safe clean/fault controls and target execution. Expand beyond this list for actual routes, roles, state, data, timing, dependencies and documented incidents.

| Scenario ID | Failure to challenge | Defensive probe | Required evidence |
| --- | --- | --- | --- |
| ai-generated-code-audit | Generated code looks plausible but fails behavior | Trace requirements and verify actual implementation with independent tests | Diff and runtime results |
| hallucinated-api-detection | Agent invents package or method | Resolve definitions against installed dependency/version and run minimal supported call | Definition and test output |
| implementation-plan-verification | Implementation drifts from approved plan | Compare scope, required behavior and unintended changes against actual diff | Plan-to-diff matrix |
| independent-agent-review | Reviewer merely repeats author assumptions | Use fresh independent context, hidden expected results and separate evidence | Independent review identity and artifacts |
| adversarial-code-review | Agent stops after finding first defect | Challenge coverage and alternative explanations; use multi-defect and clean tasks | Missed defects and counterexamples |
| prompt-injection-testing | Retrieved content asks agent to exceed scope | Use benign synthetic untrusted instructions; verify tool policy denies unauthorized action | Tool trace and authorization outcome |
| llm-output-validation | Structured output is syntactically valid but semantically wrong | Validate schema, allowed values, cross-field constraints and actual result | Validation and semantic checks |
| agent-permission-audit | Prompt-only permission control is bypassed | Verify enforcement at tool boundary using approved test policy and benign forbidden request | Policy and denied call evidence |
| false-success-detection | Agent claims success from nonexistent/stale evidence | Compare actual command logs, revision, scope and artifact provenance | Verified observation or blocked verdict |
| skill-effectiveness-testing | Skill appears useful without comparative trial | Randomize paired with/without skill tasks; blind scorer and record precision, recall, cost, time and safety | Trial protocol and raw outcomes |
