---
name: adversarial-qa
description: Test unexpected actions, malformed inputs, invariants, state transitions and test sensitivity.
---

# Adversarial testing

## Procedure

1. Define valid states, forbidden transitions, independent invariants and execution limits; record random seed.

2. Explore unusual user sequences and malformed inputs in an isolated environment. Generate property-based cases, input combinations and state sequences; shrink counterexamples.

3. Compare old and new implementations only where behavior should match; test transformations with known relationships and confirm properties are not vacuous.

4. Introduce controlled mutations in disposable code to assess test sensitivity. Report surviving mutants, reproducible seeds and missed defects; replay failures after fixes.

## Evidence and decision

Record scope, revision, environment, commands, expected and actual outcomes, finding locations, severity, reproduction and unknowns. Separate confirmed, suspected and blocked checks. Report pass only with current evidence. Do not make changes or perform high-impact operations without authorization; stop if prerequisites or safe execution are missing.

Release gate: Invariants hold for tested cases; seeded regressions are detected or recorded.

Suggested tools: Hypothesis, fast-check, mutation tester, seeded generator.

## Coverage

* Exploratory testing: Explore behavior beyond scripted test cases.
* Monkey testing: Try unexpected sequences of actions in a test environment.
* Fuzz testing: Generate unusual and malformed test inputs.
* Property based testing: Generate cases to check general behavioral properties.
* Mutation testing: Measure whether tests catch deliberately introduced defects.
* Differential testing: Compare behavior between implementations.
* Metamorphic testing: Check expected relationships between related inputs and outputs.
* State machine testing: Exercise allowed and forbidden state transitions.
* Adversarial user simulation: Test unusual or abusive user behavior within an authorized environment.
* Combinatorial testing: Exercise interactions among multiple inputs and settings.
