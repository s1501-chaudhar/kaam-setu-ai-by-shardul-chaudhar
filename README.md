# KAAM-SETU AI

**Har Hunar Ki Pehchaan. Har Worker Ko Kaam.**

From Hunar to Identity. From Identity to Opportunity.

KAAM-SETU helps fictional skilled workers turn a description of their trade into an editable professional profile. Workers choose what to share, add project evidence and create a QR skill passport. Customers find workers by skill and city, review explainable matches and run a complete hiring workflow.

## Chosen vertical and approach

**Social Impact | Workforce Technology | Employment & Skill Digitization.** The primary persona is a skilled informal worker who relies on referrals and wants a professional identity they control. The customer persona needs to find local workers with relevant skills and assess the provenance of their work examples.

The assistant uses the selected language and the worker or job description to suggest editable fields. Job suitability uses required-skill coverage (50%), trade (20%), city (15%), and availability (15%). Work evidence stays separate from the score so a newcomer can rank alongside an experienced worker. Customers review fair-work warnings and confirm hiring decisions.

### Assumptions

- The prototype uses fictional personas and one browser's storage. Newly created profiles stay local to the browser and origin.
- Trade, skill and city rules cover a curated set of examples in English, Hindi and Marathi. Workers and customers review the suggested fields before saving.
- Experience and availability are self-reported. Portfolio images illustrate projects, and all confirmations and verification examples are fictional.

## Run locally

### Windows double-click launcher

Install Node.js 22.12 or a newer supported release with npm. Extract or clone the full project, then double-click [Run-KAAM-SETU.bat](Run-KAAM-SETU.bat). It calls [setup.ps1](setup.ps1), installs dependencies from the lockfile when needed, starts the app locally, and opens your default browser. The first dependency install needs internet access. Keep the launcher window open while using the app and press **Ctrl+C** to stop it.

### Run from a terminal

Use Node.js 20.19+, 22.12+, or a newer supported version, and npm.

```sh
npm ci
npm run dev
npm run test
npm run build
npm run preview
```

Open the local URL printed by Vite. The demo guide is at `/#/demo` and the example passport is at `/#/passport/KS-001`. The production build in `dist/` is static and uses relative assets and hash routes.

## Demo walkthrough

1. Select **I am a worker**, use the sample, extract the profile, and give the new fictional worker a distinct name. Set availability to **Available** and enable public visibility.
2. Select **Add work evidence** from the overview. Enter a project title and description. Optionally attach JPEG, PNG or WebP files. Suggest, review and confirm the tags, then save.
3. Open **View skill passport**. Check the attached evidence label, QR code and copyable link.
4. Switch to **Customer**. Use **Discover workers** to find the new profile and compare up to three workers. Post the modular kitchen job from the sample. Review costs, duration and terms before publishing.
5. Check the ranked workers, their score breakdowns and the low-fit example. Switch to **Worker**, open **Find jobs**, and apply.
6. Switch to **Customer**. Open the new job, shortlist and hire the applicant, then optionally confirm completion. Switch back to **Worker**, verify the hiring status and reload. A consented passport can show the demo confirmation.
7. Use **Demo guide** to reset after the walkthrough.

| Area | Status |
| --- | --- |
| Profile, privacy, portfolio, search, comparison, QR and print | Functional in the current browser |
| Job publishing, matching, applying, shortlisting, hiring, completion | Functional with versioned browser storage |
| Text extraction, tag suggestions, fair-work checks | Deterministic rules with editable review |
| Accounts, customer confirmations and independent verification fixture | Explicitly fictional simulations |
| Speech | Optional browser integration, subject to permission and browser support |
| Cross-device sharing for new profiles and production verification | Future integration |

## Routes

| Route | Experience |
| --- | --- |
| `/` | Landing and role entry |
| `/worker/onboarding`, `/worker/profile` | Assisted registration and editing |
| `/worker/dashboard`, `/worker/portfolio`, `/worker/passport`, `/worker/jobs` | Worker workspace |
| `/customer/dashboard`, `/customer/discover` | Customer workspace and comparisons |
| `/customer/jobs/new`, `/customer/jobs/:id` | Job editor, matching and hiring |
| `/passport/:workerId` | Consent-filtered public demo view |
| `/demo`, `/about` | Demo guide and reset |

## Privacy and testing

Core features use local data, with no credentials or external runtime services. Optional speech may send audio to a browser vendor. Use fictional names and project assets. New profiles can be opened using their QR route in the same browser and origin. Seed profiles are available on devices that can reach the app and initialize its seed data. Uploaded images are capped and compressed. The seeded kitchen illustration was drawn for this project.

- [Problem analysis](docs/problem-analysis.md)
- [Solution and demo trade-offs](docs/solution.md)
- [Architecture](docs/architecture.md)
- [Prompt log](docs/prompt-log.md)
- [Testing and actual results](docs/testing.md)
- [Limitations and production roadmap](docs/limitations.md)
- [Submission checklist](docs/submission.md)

# kaam-setu-ai-by-shardul-chaudhar
