# Reproducible benchmark

Run `npm ci` and `npm run benchmark`. Vitest emits one `KAAM_BENCHMARK_RESULT` JSON record containing each input, expected output, observed output, and exact-match outcome. The measured record is checked in as [benchmark-results.json](benchmark-results.json). Cases live in [benchmark.test.ts](../src/benchmark.test.ts).

The suite uses synthetic fixtures and a fixed snapshot timestamp. It exercises the production parsing, ranking, state, and passport serialization functions. A case passes when every selected output field matches its hand-labeled expectation. Top-three ranking uses an exact ordered list of IDs. The fairness cases compare scores while holding the ranking inputs constant. The privacy cases examine the resulting data or state after consent gating, serialization, adversarial markup and malformed-file rejection. The report makes no inference about real-world accuracy, discrimination, or comprehensive security.

Supported cases assert expected behavior and fail the command on regression. Exploratory cases measure broader language expectations and count toward the overall score. They remain visible even if the command exits successfully.

## Observed results

Recorded on 6 December 2026 with Node.js 25.9.0 and Vitest 4.1.12.

| Area | Passed / cases | Pass rate |
| --- | ---: | ---: |
| Profile extraction | 4 / 6 | 66.7% |
| Job extraction | 5 / 6 | 83.3% |
| Worker matching | 4 / 4 | 100% |
| Newcomer fairness | 2 / 2 | 100% |
| Safety restrictions | 4 / 4 | 100% |
| Passport privacy | 8 / 8 | 100% |
| **All cases** | **27 / 30** | **90%** |
| Supported regression cases | 27 / 27 | 100% |

| Exploratory case | Expected | Observed | User fallback |
| --- | --- | --- | --- |
| P05, spelled-out experience | `experienceYears: 5` | `experienceYears: null` | Enter years in the profile review. |
| P06, out-of-dictionary city | `city: "Thane"` | `city: ""` | Enter any city in the review form. |
| J06, colloquial duration | `duration: "2 weeks"` | `duration: ""` | Fill the duration manually. |

These cases describe a small, curated benchmark. Field-level partial credit, production usage, latency, spoken recognition, and user comprehension were outside the measurement.
