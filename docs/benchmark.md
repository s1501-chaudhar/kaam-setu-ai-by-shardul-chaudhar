# Reproducible benchmark

Run `npm ci` then `npm run benchmark`. The suite emits a `KAAM_BENCHMARK_RESULT` JSON record with each case ID, input, expected output, observed output, pass/fail and a failure explanation for misses. [Measured baseline](benchmark-baseline.json) · [Measured final run](benchmark-results.json) · [Case source](../src/benchmark.test.ts)

Each case uses a hand-labeled expected field projection and a deterministic synthetic fixture. Ranking compares ordered IDs, fairness holds fit fields constant, and privacy checks the data and state produced by serialization and revocation. A case passes only on an exact match of its selected fields. Assertions fail the command on supported and functional holdout regressions. Exploratory cases are measured without making a known gap look like a regression failure.

The original 30-case cohort was run before changes. Fourteen additional scenarios were written after the revised rules and before their first validation run, including 12 functional holdouts and two exploratory cases. These are new examples rather than a blinded or independent external dataset.

## Actual results

6 December 2026, Node.js 25.9.0 and Vitest 4.1.12.

| Category | Baseline | Final cases passed / tested | Final rate |
| --- | ---: | ---: | ---: |
| Worker profile extraction | 4/6 | 10/11 | 90.9% |
| Job extraction | 5/6 | 10/11 | 90.9% |
| Worker matching | 4/4 | 5/5 | 100% |
| Newcomer fairness | 2/2 | 2/2 | 100% |
| Safety restrictions | 4/4 | 4/4 | 100% |
| Passport privacy | 8/8 | 9/9 | 100% |
| Storage and validation | — | 2/2 | 100% |
| **Overall** | **27/30 (90.0%)** | **42/44** | **95.5%** |

Original cohort after changes: **30/30**. Additional cohort: **12/14**. The benchmark command contains 39 case assertions plus one report test. The application suite has **63 tests** across both files.

| Case | Before or final observation | Explanation |
| --- | --- | --- |
| P05, five years | Baseline `null` → final `5` | Curated spelled-number handling. |
| P06, Thane | Baseline empty → final `Thane` | Expanded city aliases with collision handling. |
| J06, a fortnight | Baseline empty → final `2 weeks` | Explicit idiom normalization, also used for a couple of weeks. |
| H13, twenty-five years | Expected `25`, observed `null` | Compound spelled-out numbers remain unresolved for manual review. |
| H14, twelve thousand rupees | Expected `12000`, observed `null` | Budget parsing supports numeric amounts and recognized suffixes. Word amounts stay blank. |

These results measure exact rule behavior on curated text and fixtures. They do not measure speech recognition, text quality on a representative corpus, hiring conversion or real-world fairness.
