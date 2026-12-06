# Impact and feasibility

A worker can turn an oral or typed description into a reusable work snapshot. A customer can review fit and missing terms before shortlisting. A contractor can reuse edited job specifications and ask candidates to share relevant projects. These are demonstrated affordances of the prototype. Claims about time saved, access to work, trust and conversion require pilot data.

Start with assisted onboarding at a training centre or local worker association. Use participants’ preferred languages, offer text and facilitator-led alternatives, and check comprehension of the visibility switch and file exports. Shared-device use needs sign-out or isolated profiles in production. Participants should be able to withdraw, correct records, and ask an operator to remove production data. Offline files remain under recipient control after sharing. Avoid collecting identity documents or realistic contact details in the demo.

Static hosting has no application database or inference costs. A pilot budget should account for research, facilitation, translation, support and data protection. Production would add hosting, authentication, media storage, moderation, verification, messaging and observability costs. Model unit costs per safely completed onboarding and per job interaction before scaling. Employers and workers must have practical alternatives if connection, device access or literacy makes self-service difficult.

| Proposed indicator | Definition for a pilot |
| --- | --- |
| Onboarding completion | Verified consented profile review completions divided by started sessions |
| Average onboarding time | Elapsed time from first prompt or manual entry to confirmed save, reporting assisted and unassisted separately |
| Extraction quality | Correct recommended fields against consented human annotations, stratified by language and input channel |
| Employment discovery | Consented active seekers viewing or saving a relevant role divided by active seekers |
| Recommendation relevance | Human-labeled relevant jobs in the top k and fraction of seekers with any relevant candidate |
| Hiring conversion | Confirmed hires divided by valid applications, with the measurement window stated |
| Repeat opportunities | Workers with a second completed job within the stated follow-up period |
| Worker and customer satisfaction | Separate post-task ratings and qualitative interviews, with response rate |
| Newcomer exposure | Impressions and shortlist rates for comparable-fit profiles with and without prior history |
| Passport sharing | Consented share actions per worker and successful recipient opens where measurable without covert tracking |

The baseline is the current referral or manual-entry workflow for the same tasks. Test comparability of skills, use measurements with consent, and report sample sizes and incomplete data. Benchmark results currently measure only synthetic rule behavior. [Benchmark](benchmark.md) · [Production roadmap](production-roadmap.md)
