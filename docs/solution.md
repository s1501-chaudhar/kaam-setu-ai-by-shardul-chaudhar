# Solution

The identity flow uses worker-written text or optional dictation, then asks the worker to review every field. Visibility is opt-in for new profiles. The passport brings together claimed skills, portfolio images and local demo confirmations. Evidence derives from project attachments and completion records. The demo displays no independent verification status.

Customer job discovery weights normalized skill coverage at 50 points, exact trade at 20, city at 15 and available status at 15. Carpentry and furniture making are compatible related trades worth 10 points unless safety restrictions apply. Missing skills score zero in that component. Unknown availability receives no availability points and is labeled. Ties use skill coverage and stable ID. Matching does not use a portfolio, rating or name. Incompatible trade is excluded for potentially hazardous jobs. A posting with safety-critical skills that conflict with its trade blocks all applications and hiring until the posting is corrected. The score is an illustration of fit.

Job applications have one record per worker and job. A worker may withdraw and reapply while open. Customers shortlist before hiring. Hiring changes other pending applications to rejected. Completion creates a confirmation with job, worker, customer, date and note. Fair-work prompts expose incomplete budgets, payment, duration and safety terms and allow corrections before or after posting while the job remains open.

This prototype prioritizes local workflows over dashboard charts, PWA features and production infrastructure. A lightweight hand-drawn kitchen illustration is used as the fictional portfolio asset.

Ranking places candidates with a compatible trade or required-skill overlap before unrelated examples. Within each group it sorts by score, required-skill coverage and then stable worker ID. Missing data does not earn points. The job details display each scoring component and missing skills. The hazardous category checks only the current taxonomy and serves as a guardrail for this simulation.
