# Innovation comparison

KAAM-SETU connects a worker-maintained skills record with local job discovery. The comparison below uses a basic directory or fixed listing as a design baseline.

| Design choice | Basic directory or listing | KAAM-SETU implementation | Practical limit |
| --- | --- | --- | --- |
| Worker-controlled identity | A listing is maintained within the directory. | The worker edits structured skills, selects public fields, and separately approves an HTML or JSON export. Recipients choose whether to keep a JSON copy. | Local consent controls the demo. Prior exports live with their recipients and cannot be recalled. |
| Evidence provenance | A profile can display images and badges with unclear origin. | The live view distinguishes self-claims, unverified images, and fictional completion confirmations. Exported copies omit confirmation and verification states. | Images and demo events do not prove authorship, attendance, workmanship, identity or credentials. |
| Newcomer-friendly ranking | A listing can sort by the amount of visible work or ratings. | Suitability uses skills, trade, city and availability. Portfolio, experience, name and verification fields are outside the score. | This rule choice and two synthetic invariance tests do not establish population-level fairness. |
| Explainable matching | Users can filter candidates but may receive little detail about ranking. | The interface shows per-dimension points, matching and missing skills, incomplete data, and consistent ordering on ties. | The score is a heuristic. It does not predict hiring outcomes. |
| Fair employment safeguards | Missing terms may be visible only within free-text descriptions. | The demo flags incomplete budgets, payment, duration and safety terms. Hazardous trade and skill conflicts block matching, applications and hiring. | The taxonomy is small. Qualified people must still review real jobs, terms, and credentials. |

Portability has three modes. Use an offline HTML copy for viewing or printing, a JSON copy for a local recipient library, and a QR route for opening the app. The route carries an identifier and does not carry worker data. This lets the same demo work at a community kiosk or in an environment without backend accounts.
