---
name: performance-audit
description: Measure latency, throughput, concurrency, memory, query costs and capacity.
---

# Performance and capacity testing

## Procedure

1. Agree workload, dataset, latency/error/resource targets, budget and stop limits. Record build, infrastructure, warm-up and baseline.

2. Profile hot paths, query counts/plans and memory growth. Inspect N+1 behavior with representative workloads.

3. Run bounded load, spike, stress, concurrency and soak tests on an approved isolated target. Stop at agreed limits. Record p50/p95/p99, throughput, errors and resource use.

4. Optimize measured bottlenecks and repeat under equivalent conditions. Report observed capacity and uncertainty; do not extrapolate toy benchmarks.

## Evidence and decision

Record scope, revision, environment, commands, expected and actual outcomes, finding locations, severity, reproduction and unknowns. Separate confirmed, suspected and blocked checks. Report pass only with current evidence. Do not make changes or perform high-impact operations without authorization; stop if prerequisites or safe execution are missing.

Release gate: Defined budgets are met for representative measured workloads.

Suggested tools: k6, profiler, EXPLAIN, process metrics, query counters.

## Coverage

* Performance profiling: Identify slow execution paths using measurements.
* Load testing: Measure performance under expected traffic.
* Stress testing: Measure behavior beyond expected capacity in a controlled environment.
* Spike testing: Measure response to sudden traffic increases.
* Soak testing: Measure behavior under sustained traffic.
* Concurrency testing: Exercise simultaneous operations and users.
* Memory leak detection: Check memory usage over repeated workloads.
* Query performance audit: Inspect expensive queries and execution plans.
* N plus one detection: Find repeated queries caused by inefficient data access.
* Capacity planning: Estimate resources needed for a defined workload.
