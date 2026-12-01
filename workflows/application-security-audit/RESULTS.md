# Evaluation status

2026-12-02. Evidence gate self-test: 42/42 expected decisions matched for this workflow. All 15 baseline scenarios are represented in the fixture plan. The gate tests do not execute the scenarios on an application or exercise an independent coding agent.

* clean evidence: eligible-for-review
* omitted scenario: blocked
* empty plan: blocked
* missing official reference: blocked
* invented unmapped source: blocked
* source without locator: blocked
* source checked after approval: blocked
* stale standards check: blocked
* missing expected behavior: blocked
* silent skip: blocked
* duplicate result: blocked
* duplicate planned check: blocked
* wrong revision: blocked
* wrong environment: blocked
* wrong target: blocked
* wrong plan: blocked
* stale log: blocked
* future log: blocked
* fabricated reference: blocked
* reused control as target: blocked
* cross-check evidence swap: blocked
* duplicate observation id: blocked
* missing artifact digest: blocked
* empty observed output: blocked
* negative control misses fault: failed
* clean control false positive: failed
* target fails but report claims pass: failed
* verification fails: failed
* same reviewer and investigator: blocked
* browser/tool blocked: blocked
* unapproved exclusion: blocked
* approved exclusion: eligible-for-review
* all excluded: blocked
* unplanned result: blocked
* open finding hidden by pass: failed
* suspected finding unresolved: blocked
* resolved without regression: blocked
* resolved with before and retest: eligible-for-review
* report declares failure: failed
* plan timestamp malformed: blocked
* missing tool evidence: blocked
* unverified source approval: blocked

Prior evaluation: [initial report](../../evaluations/application-security-audit.md). [Current gate results](../../evaluations/hardening.md). Individual real-agent trials remain pending.
