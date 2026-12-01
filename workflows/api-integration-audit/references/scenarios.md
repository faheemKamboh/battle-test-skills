# Failure scenario matrix

These are starting hypotheses, not evidence of defects. For each applicable scenario choose an independent oracle, safe clean/fault controls and target execution. Expand beyond this list for actual routes, roles, state, data, timing, dependencies and documented incidents.

| Scenario ID | Failure to challenge | Defensive probe | Required evidence |
| --- | --- | --- | --- |
| api-testing | Success response hides failed effect | Assert response contract and durable result; compare allowed and forbidden roles | Request/response and state |
| api-contract-testing | Provider schema passes while consumer breaks | Run consumer contract and provider verification on real serialized messages | Consumer/provider contract results |
| api-schema-validation | Null, extra or incorrectly typed field accepted | Validate schema dialect, required fields, nullability, types and error response | Schema version and failing case |
| api-version-compatibility | Breaking change affects older client | Compare old/new contract and execute supported client versions | Compatibility matrix |
| api-error-testing | Misleading status or leaked error details | Check HTTP semantics and stable sanitized problem responses | Status, headers and body |
| webhook-testing | Webhook duplicate or out-of-order arrival corrupts state | Use signed synthetic events and sandbox; verify repeated delivery and event ordering behavior | Event IDs and durable state |
| third-party-integration-testing | External dependency returns partial or malformed response | Stub bounded timeout, invalid payload and unavailable service; verify fallback | Sandbox trace and final outcome |
| retry-behavior-testing | Retry storm amplifies failure | Simulate transient failure, then check limits, timing, jitter and cancellation | Attempt timestamps and count |
| idempotency-testing | Same operation executes twice after ambiguous timeout | Repeat request with approved idempotency strategy and verify one durable effect | Key, responses and state |
| rate-limit-testing | Quota limit inconsistent under concurrency | Exercise bounded permitted and throttled requests, recovery and actor isolation | Request counts, status and recovery |
