---
name: api-integration-audit
description: Check API contracts, schema, compatibility, webhooks, retries, idempotency and throttling.
---

# API and integration testing

## Procedure

1. Inventory endpoints, auth, schema, versions, consumers, side effects and dependencies. Identify authoritative contracts.

2. Test successes, invalid input, missing/incorrect authorization, pagination, status codes and persisted effects. Compare response fields and types with supported client contracts.

3. Test webhook authenticity, repeat and out-of-order delivery in a sandbox. Simulate dependency failure, timeout and rate limiting.

4. Verify bounded retries, backoff and idempotency with real state checks. Record sanitized requests, responses, side effects and compatibility failures; avoid live external charges.

## Evidence and decision

Record scope, revision, environment, commands, expected and actual outcomes, finding locations, severity, reproduction and unknowns. Separate confirmed, suspected and blocked checks. Report pass only with current evidence. Do not make changes or perform high-impact operations without authorization; stop if prerequisites or safe execution are missing.

Release gate: Supported contracts hold and repeated events cause no unintended effects.

Suggested tools: OpenAPI validator, Schemathesis, Pact, HTTP client, sandbox services.

## Coverage

* Api testing: Check endpoint behavior and responses.
* Api contract testing: Verify agreements between API providers and consumers.
* Api schema validation: Check payloads against documented schemas.
* Api version compatibility: Identify breaking changes for existing clients.
* Api error testing: Check status codes and error payloads.
* Webhook testing: Check delivery, verification and repeated events.
* Third party integration testing: Check integrations and their failure behavior.
* Retry behavior testing: Check retry limits, delays and side effects.
* Idempotency testing: Check that repeated requests do not duplicate effects.
* Rate limit testing: Check request limits and recovery after throttling.
