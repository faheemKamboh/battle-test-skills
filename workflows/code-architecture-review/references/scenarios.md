# Failure scenario matrix

These are starting hypotheses, not evidence of defects. For each applicable scenario choose an independent oracle, safe clean/fault controls and target execution. Expand beyond this list for actual routes, roles, state, data, timing, dependencies and documented incidents.

| Scenario ID | Failure to challenge | Defensive probe | Required evidence |
| --- | --- | --- | --- |
| deep-code-review | Diff appears correct but caller violates an assumption | Trace inputs, nulls, failures, callers and external contracts; reproduce a counterexample | File lines, actual input and outcome |
| architecture-audit | Dependency direction creates cyclic coupling | Trace boundaries and runtime call graph; test unavailable dependency and ownership ambiguity | Graph and reproduction |
| design-pattern-review | Abstraction obscures a domain invariant | Compare design against domain constraints; identify concrete maintenance or correctness consequence | Specific alternative and trade-off |
| code-complexity-analysis | Complex branch hides untested state | Enumerate branches and meaningful conditions; target high-risk combinations rather than raw complexity alone | Branch and case evidence |
| duplication-detection | Duplicated rules diverge across worker and request | Run same independent expected inputs through both paths | Observed output differences |
| technical-debt-audit | Temporary shortcut becomes durable operational risk | Trace debt to failure or maintenance cost; separate actionable issue from preference | Risk, owner and consequence |
| dependency-audit | Dependency API or version is assumed | Check installed definitions, lockfile, advisories and runtime usage | Version and verified symbol or behavior |
| error-handling-review | Failure gets swallowed or resource leaked | Inject bounded exception and inspect result, cleanup, transaction and logging | Error path and cleanup evidence |
| refactoring-safety | Refactor silently changes behavior | Capture golden or property baseline, then compare old/new behavior including errors | Before and after results |
| maintainability-review | Maintainability claim is subjective | Identify repeated change cost, ownership gaps and tests; quantify when possible | Concrete examples and limitations |
