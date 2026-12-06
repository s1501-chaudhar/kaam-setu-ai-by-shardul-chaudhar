# Judge questions

| Question | Answer |
| --- | --- |
| What problem are you solving? | Skilled workers can have relevant work experience without a record that travels easily beyond their referral network. Customers need usable evidence and clear scope. |
| How is this different from a job portal? | The job workflow starts from a worker-maintained work identity, provenance-labelled evidence and a portable snapshot. Existing portals can remain discovery channels. |
| How is the identity portable? | Print or offline HTML can be viewed independently. A recipient can import text-only JSON into a separate local library. |
| How does this complement government initiatives? | e-Shram is official registration, SIDH provides genuine credentials and skilling, and NCS offers discovery and career services. KAAM-SETU is an unaffiliated prototype for worker-described project history. |
| What is the innovation? | The combination of language-assisted editing, worker-controlled project snapshots, transparent evidence and inspectable matching. |
| Where was AI used? | An assistant helped research, design, implement, test and refine the project. The runtime profile/job extraction and tags use deterministic local rules. |
| Are the voice and image features real? | Optional browser speech converts audio where supported, and can use the browser vendor's service. Images can be attached, and suggested tags use filenames and text. Images are not analyzed or verified. |
| Why frontend-only? | It keeps the demo easy to run, reproducible and credential-free. It cannot coordinate users across devices. |
| How does matching work? | Skills 50, trade 20, city 15 and availability 15. Relevant workers precede irrelevant examples. Safety conflicts are excluded, and ties are deterministic. |
| How can newcomers compete? | Portfolio volume, experience, a name and ratings are outside the score. Synthetic comparisons validate that rule, not real-world fairness. |
| Can users claim false experience? | Yes. Experience is self-reported, attachments are unverified and completion in this demo is fictional. Production would need verified sources, review, and appeals. |
| Can a photo prove skill? | No. A photo illustrates a claimed project and does not prove who did the work, the quality or safety. |
| What is your privacy model? | Explicit visibility, consent for each export, public-field allowlists, and no mandatory phone or identity document. Free text still needs care. Use synthetic data. |
| What if browser storage is cleared? | The local state resets to the seed. Existing downloaded files remain usable as copies and do not restore the hiring workspace. |
| What happens on a second device? | A QR to a newly created record will not supply that record. HTML and JSON can be carried independently. |
| How would a shared backend work? | Role-authorized accounts, PostgreSQL, private object storage, auditable consent, and secure APIs, with human review before verified assertions. |
| What did you actually measure? | 42/44 synthetic cases matched the labeled outputs. All 63 automated tests passed. See the case-level report for misses. |
| Which research informed it? | ILO/IHD labour analysis, MoSPI PLFS and telecom survey, a Kolkata referral study, and official or vendor ecosystem documentation. |
| How would you scale responsibly? | Start with an assisted pilot, validate languages and provenance, then expand storage, moderation and monitoring after measuring harms and costs. |
| What are the current limitations and next step? | Local state, rule vocabulary limits, no shared backend or genuine identity validation. The next step is an assisted and consented pilot. |
| How did prompting improve the project? | It led to explicit consent boundaries, a baseline-versus-new benchmark, and separating observed results from pilot hypotheses. See the prompt log for actual iterations. |
[Research](research-and-references.md) · [Benchmarks](benchmark.md) · [Prompt log](prompt-log.md)
