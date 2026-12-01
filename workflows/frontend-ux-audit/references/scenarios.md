# Failure scenario matrix

These are starting hypotheses, not evidence of defects. For each applicable scenario choose an independent oracle, safe clean/fault controls and target execution. Expand beyond this list for actual routes, roles, state, data, timing, dependencies and documented incidents.

| Scenario ID | Failure to challenge | Defensive probe | Required evidence |
| --- | --- | --- | --- |
| browser-testing | Browser unavailable or only DOM source inspected | Execute actual rendered user flow in supported browser; capture console and network | Browser/version and trace or explicit block |
| cross-browser-testing | Browser-specific API breaks a journey | Execute agreed browser matrix rather than claiming emulation is cross-browser testing | Per-browser results |
| responsive-design-testing | Small viewport hides controls | Check resize, zoom, long text and touch targets without horizontal clipping | Viewport screenshots and interaction evidence |
| visual-regression-testing | Visual diff approves broken baseline | Compare to approved baseline and inspect changed region plus behavior | Baseline revision and diff |
| accessibility-audit | Keyboard trap or unlabeled control | Check focus order, keyboard operation and accessible name; supplement automated scan with manual evaluation | WCAG criterion and manual/automated results |
| form-testing | Double submit or server error loses data | Submit invalid, repeated and interrupted forms; verify validation, state and retry | Form trace and persisted effects |
| navigation-audit | Deep link or back navigation loses context | Exercise direct URL, refresh, back, forward and permission-restricted links | Navigation trace |
| frontend-state-testing | Optimistic UI claims success after failure | Force safe server rejection and check UI rollback and authoritative state | UI and API state |
| usability-audit | Usability review relies on aesthetic preference | Evaluate representative task completion, errors and recovery against agreed usability criteria | Task observations and specific friction |
| localization-testing | Locale changes amount or date meaning | Exercise long translations, RTL if supported, locale number/date/time formats and timezone boundaries | Locale matrix and actual values |
