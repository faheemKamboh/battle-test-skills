# Failure scenario matrix

These are starting hypotheses, not evidence of defects. For each applicable scenario choose an independent oracle, safe clean/fault controls and target execution. Expand beyond this list for actual routes, roles, state, data, timing, dependencies and documented incidents.

| Scenario ID | Failure to challenge | Defensive probe | Required evidence |
| --- | --- | --- | --- |
| performance-profiling | Profiler reports hot code but misses wait time | Profile representative end-to-end request and distinguish CPU, I/O, locks and queue wait | Profile and workload |
| load-testing | Load test uses unrealistic traffic | Run agreed workload mix with realistic distributions, duration and data size | Load configuration and latency/error/throughput |
| stress-testing | Stress test damages shared environment | Use isolated target, gradual bounded ramp and stop conditions; capture saturation and recovery | Ramp, limits and outcome |
| spike-testing | Spike creates queue backlog long after traffic drops | Apply controlled step-up/down and measure tail latency, backlog and drain time | Time series and recovery |
| soak-testing | Short test misses slow degradation | Run bounded soak with warm-up and trend resource use and errors | Duration and trends |
| concurrency-testing | Concurrent requests serialize or corrupt state | Exercise agreed concurrency and check throughput plus business invariants | Concurrency matrix and state |
| memory-leak-detection | Memory growth confused with normal caching | Repeat workload and distinguish retained memory from warm-up and GC | Memory time series and baseline |
| query-performance-audit | Query plan changes with realistic data skew | Measure actual representative query plans, rows and timing | Plans and distributions |
| n-plus-one-detection | N+1 hidden by tiny dataset | Measure query count against increasing cardinality | Count vs size evidence |
| capacity-planning | Capacity claim exceeds measurements | Calculate only observed throughput at agreed SLO with headroom and limits | Measured capacity and assumptions |
