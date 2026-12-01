---
name: frontend-ux-audit
description: Verify actual browser journeys, accessibility, responsive layout, visual regressions and localization.
---

# Frontend and UX testing

## Procedure

1. Identify routes, roles, supported browsers, viewports and locales; record the running build and use a real browser.

2. Exercise navigation, forms, loading, empty, error and success states, refresh, back navigation, duplicate submission and UI/server synchronization.

3. Check supported viewport/browser combinations, keyboard focus, semantic labels, contrast, screen-reader behavior where available, overflow and approved visual baselines.

4. Test locale formatting and longer strings; capture screenshots, console errors and failed requests. Recheck affected journeys after fixes. Automated checks alone do not certify accessibility.

## Evidence and decision

Record scope, revision, environment, commands, expected and actual outcomes, finding locations, severity, reproduction and unknowns. Separate confirmed, suspected and blocked checks. Report pass only with current evidence. Do not make changes or perform high-impact operations without authorization; stop if prerequisites or safe execution are missing.

Release gate: Critical journeys pass in the agreed browser matrix with no blocking UX or accessibility findings.

Suggested tools: Playwright, axe-core, screenshots, browser console and network.

## Coverage

* Browser testing: Exercise the running application in a real browser.
* Cross browser testing: Compare behavior in supported browsers.
* Responsive design testing: Check layout at supported viewport sizes.
* Visual regression testing: Compare rendered screens against approved baselines.
* Accessibility audit: Check keyboard access, semantics and accessibility criteria.
* Form testing: Exercise forms, validation and submission behavior.
* Navigation audit: Check links and navigation paths.
* Frontend state testing: Check consistency between interface and server state.
* Usability audit: Identify confusing interactions and unnecessary steps.
* Localization testing: Check translations, formatting and locale-dependent behavior.
