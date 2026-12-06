# Problem analysis

## Executive summary

For a skilled tradesperson whose work is discovered through referrals, it can be difficult to carry a usable record of prior projects to a new customer. Customers and small contractors have the corresponding problem of comparing capabilities and clarifying the terms of work. KAAM-SETU tests a simple flow for making self-reported skills legible, sharing only selected evidence, and showing why a job and worker match. [Research and references](research-and-references.md)

## Definitions and boundaries

**Informal employment** is a statistical concept about the job and its conditions. **Informal-sector employment** describes employment in a type of enterprise. **Unorganised worker** and **platform worker** are categories defined in India’s social-security framework. Platform work generally involves obtaining or providing work through an online platform outside a traditional employment relationship under the relevant statutory definition. The categories can overlap and cannot be used as interchangeable denominators. [ILO and IHD report, chapter 4](https://www.ilo.org/sites/default/files/2024-08/India%20Employment%20-%20web_8%20April.pdf#page=117) · [Code on Social Security, section 2](https://www.indiacode.nic.in/bitstream/123456789/16823/1/a2020-36.pdf)

**Design question:** Can a worker create an editable, presentable profile from language they already use, and can a new customer understand its claims and fit without relying solely on a past rating or introduction?

## Root causes and Five Whys

This is a product hypothesis tree informed by the sources, not a finding from interviews.

1. **Why is a new worker hard to discover?** A customer may start with a trusted contact rather than a searchable record.
2. **Why does that record often fail to travel?** The worker may have conversations, photos, and contact lists in separate places, each serving a different purpose.
3. **Why are those materials difficult to assess?** A photo lacks scope, date, role and provenance unless the worker adds context. A first-time customer cannot infer verification from it.
4. **Why might workers skip a conventional profile?** They may face unfamiliar terminology, language or typing barriers, and uncertainty about how personal details will be used.
5. **Why does access remain uneven?** Discovery often runs through existing networks or platform accounts. A newcomer may have relevant skills before they have a credible history of reviews or introductions. [Kolkata referral experiment](https://pubs.aeaweb.org/doi/abs/10.1257/aer.102.7.3574) · [MoSPI telecom survey](https://www.mospi.gov.in/sites/default/files/press_release/Final_press%20release_CMS_T.pdf#page=1)

## Stakeholders and synthetic personas

| Persona | Need | Friction to test |
| --- | --- | --- |
| Meera, newcomer carpenter | Surface skills even with few photos or previous reviews | Deciding which skills to list and building a first portfolio |
| Ramesh, experienced carpenter | Carry a short record to a new contractor | Limited typing comfort and uncertainty about what gets shared |
| Saira, household customer | Compare candidates for a specific task | Understanding fit, claim provenance and missing terms |
| Asha, small contractor | Shortlist across jobs and locations while managing risk | Unclear duration, staffing needs, payment and safety requirements |
| Community facilitator or training provider | Support enrollment and explain evidence | Shared devices, consent, local languages, and authorized credential recognition |

These personas are fictional and were not interviewed.

## Current journey and opportunities

| Stage | Illustrative current behaviour | Prototype response |
| --- | --- | --- |
| Describe capability | Explain past work orally or forward scattered photos | Typed or optional dictated account, editable structured fields |
| Establish trust | Ask a mutual contact or review informal photos | Show self-claims, unverified project evidence and clearly fictional completion separately |
| Discover and compare | Use a referral, platform or local intermediary | Search by relevant trade, skills, place and stated availability |
| Agree terms | Negotiate scope, pay and duration in calls or chat | Capture terms and show informational reminders for missing requirements |
| Carry work history forward | Re-explain the same work to a new customer | Print, share a standalone HTML file or review a consented JSON snapshot |

## Requirements and assumptions

- **Functional:** Editable profile and job extraction, explicit visibility, work evidence, QR/print and portable files, explainable ranking, fair-work prompts and locally demonstrable application-to-completion flow.
- **Non-functional:** Mobile-friendly keyboard interaction, local persistence, no new runtime credentials, clear data boundaries, deterministic and reproducible rules, and truthful provenance.
- **Assumptions:** Customer and worker roles share one browser in this demo. Cities and trade vocabulary are curated. A human reviews machine suggestions. Design for assisted use remains a pilot hypothesis.
- **Constraints:** No backend, public search across devices, payment rails, dispute resolution, real employer checks or formal credential issuance in the prototype.

Secondary research does not quantify how many workers have portable proof or whether this product reduces intermediary reliance, unfair work, or hiring friction. A consented pilot and a baseline comparison are needed. [Impact and feasibility](impact-and-feasibility.md)
