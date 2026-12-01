# Failure scenario matrix

These are starting hypotheses, not evidence of defects. For each applicable scenario choose an independent oracle, safe clean/fault controls and target execution. Expand beyond this list for actual routes, roles, state, data, timing, dependencies and documented incidents.

| Scenario ID | Failure to challenge | Defensive probe | Required evidence |
| --- | --- | --- | --- |
| logging-audit | Logs contain secrets or lack correlation | Inject marked synthetic data and request ID; inspect sanitized structured logs | Redacted log sample and correlation |
| error-monitoring-verification | Expected exception never reaches monitoring | Trigger safe known error and confirm event delivery and attribution | Event ID and timestamp |
| health-check-testing | Health check says ready despite failed dependency | Use controlled test outage; distinguish liveness and readiness and recover | Health responses and dependency state |
| alert-testing | Alert configured but not delivered | Trigger synthetic threshold and confirm recipient, timing and recovery signal | Alert event and delivery record |
| metrics-audit | Metric counts retries as successful operations | Reconcile metrics against independently observed transactions and error semantics | Metric query and independent counts |
| distributed-tracing-review | Trace breaks across asynchronous boundary | Trace request through jobs/dependencies using propagated context | Trace IDs and missing spans |
| incident-response-simulation | Incident runbook cannot be followed | Run tabletop or bounded exercise; record detection, ownership and actions | Timeline and action gaps |
| silent-failure-detection | Successful response hides data loss | Compare success signal with durable state and business events | Response and per-key reconciliation |
| slo-verification | SLO denominator or window is wrong | Compute independently using approved SLI, window and exclusions | Formula, raw counts and result |
| operational-cost-audit | Telemetry or infrastructure cost grows unbounded | Measure cardinality, retention, resource and cost trends; compare approved limits | Measured usage and assumptions |
