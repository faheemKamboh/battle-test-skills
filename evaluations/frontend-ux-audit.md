# Frontend and UX testing: fixture evaluation

2026-12-02. Synthetic evidence self-test, not a real agent or application run.

| Case | Expected | Observed | Findings |
| --- | --- | --- | --- |
| clean control | pass | pass | None |
| missing-browser-run | fail | fail | missing-browser-run |
| overflow | fail | fail | overflow |
| state-mismatch | fail | fail | state-mismatch |
| broken-link | fail | fail | broken-link |
| inaccessible-control | fail | fail | inaccessible-control |
| combined faults | fail | fail | broken-link, inaccessible-control, missing-browser-run, overflow, state-mismatch |
| missing evidence | blocked | blocked | missing-evidence |

8/8 expected outcomes matched. This checks representative decision logic, not full workflow coverage or agent compliance.

[Workflow](../workflows/frontend-ux-audit/SKILL.md) · [Evaluation methodology](README.md)
