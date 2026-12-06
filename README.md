# KAAM-SETU AI

**Har Hunar Ki Pehchaan. Har Worker Ko Kaam.**

From Hunar to Identity. From Identity to Opportunity.

**[Open the live Vercel demo](https://kaam-setu-ai-by-shardul-chaudhar.vercel.app/)** (<https://kaam-setu-ai-by-shardul-chaudhar.vercel.app/>)
Built by **Shardul Chaudhar** for **PromptWars × HackAegis × DYPTC 2026**.

[![Live demo on Vercel](https://img.shields.io/badge/Demo-Vercel-172b32)](https://kaam-setu-ai-by-shardul-chaudhar.vercel.app/)
![React](https://img.shields.io/badge/React-19-126255)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-126255)
![Vite](https://img.shields.io/badge/Vite-7-126255)
![Credential-free prototype](https://img.shields.io/badge/Runtime-Credential--free-126255)

> KAAM-SETU AI is a functional interactive prototype. Core workflows operate locally, while LLM-based and computer-vision capabilities are simulated. Data remains browser-local unless explicitly exported. Optional browser dictation may use a speech service.

KAAM-SETU AI is a credential-free workforce prototype for skilled workers who rely on referrals and the households or contractors who hire them. A worker can describe their work in their own words, review a suggested profile, and decide what to share in a portable skill passport. A customer can post a job, see why candidates match, and complete a simulated hiring workflow.

**Vertical** Social Impact, Workforce Technology, Employment and Skill Digitization.

**Stack** React, TypeScript, Vite, React Router, Lucide, QRCode React, localStorage and Vitest.

[Research](docs/research-and-references.md) · [Ecosystem comparison](docs/competitor-analysis.md) · [Five-minute demo](docs/demo-script.md) · [Judge Q&A](docs/judge-qa.md)

![KAAM-SETU landing page with worker and customer entry points](app-screenshots/01-landing.png)

## Core innovations

| Feature | What the demo does |
| --- | --- |
| Worker-controlled identity | The worker edits suggested fields, controls public visibility and optional fields, and explicitly consents to each export. |
| Portable skill passport | Print the in-app passport, share an offline HTML copy, or transfer a text-only JSON copy to a read-only passport library on another device. |
| Evidence provenance | Profiles distinguish worker claims, unverified portfolio attachments and fictional demo confirmation. Exports exclude confirmation and verification states. |
| Explainable, newcomer-friendly matching | The score uses skills (50%), trade (20%), city (15%) and availability (15%). Relevant candidates rank first. Experience, name and evidence do not affect suitability. |
| Fair-work safeguards | Job forms flag missing budget, payment, duration and safety terms. Hazardous trade conflicts block applications and hiring. |

[Innovation comparison](docs/innovation-comparison.md)

| Portable passport | Explainable matching |
| --- | --- |
| [![Passport export section with separate consent](app-screenshots/21-portable-passport-export.png)](app-screenshots/21-portable-passport-export.png) | [![Customer job detail showing candidate suitability and reasons](app-screenshots/11-customer-job-details.png)](app-screenshots/11-customer-job-details.png) |

[Browse all screenshots, including the mobile passport library](app-screenshots/)

## Quick start

Use Node.js 20.19+, 22.12+, or a newer supported version, with npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Start at `/#/demo` for the guide or `/#/passport/KS-001` for a seeded passport.

**Windows** Install Node.js and npm, then extract or clone the full project. Double-click [Run-KAAM-SETU.bat](Run-KAAM-SETU.bat). It calls [setup.ps1](setup.ps1) to install dependencies from the lockfile when needed, start the app, and open your browser. The first installation requires internet access. Keep the launcher window open and press **Ctrl+C** to stop it.

## Demonstration workflow

1. Select **I am a worker**, use a sample, and review the extracted fields. Give the fictional worker a distinct name, mark them **Available**, and choose which fields to publish.
2. Add a project and optionally attach an image. Review the tags, then open **Skill passport**. Print it or consent to download HTML and JSON.
3. Open the HTML offline or visit **Import a JSON passport** in another browser. Review the fields and save the copy. Imported snapshots stay in the library outside discovery and hiring.
4. Switch to **Customer**, find the new profile, and post the modular-kitchen sample job. Review the fair-work prompts and compare the candidate scores and explanations.
5. Switch to **Worker**, apply, then shortlist and hire the applicant from the customer workspace. Complete the simulated job and reload to check local persistence.

## Architecture

```mermaid
flowchart LR
    UI["React · Vite · hash routes"] --> Rules["Text rules · matching · fair-work checks"]
    UI --> Store["Local application store"]
    Store --> Browser[("Browser storage")]
    UI --> Export["Consent and public-field allowlist"]
    Export --> Files["Offline HTML / portable JSON"]
    Files --> Import["Explicit preview and save"]
    Import --> Library["Read-only passport library"]
    Library --> Browser
```

[Architecture details](docs/architecture.md) · [Optional GitHub Pages deployment](docs/deployment.md)

## Tests and measured results

```sh
npm test
npm run benchmark
npm run typecheck
npm run build
npm audit
```

- **63 automated tests passed.** The final benchmark matched **42 of 44 cases (95.5%)**. The original cohort improved from 27/30 to 30/30. Remaining exploratory misses cover a compound number word in experience and a budget written in words.
- Local Chrome checks and a smoke test of the existing Vercel deployment exercised the worker-to-hiring workflow and the passport download, import, print, and offline flows. Type checking, production build and dependency audit passed.
- The benchmark is a small synthetic sample. Raw inputs, expected and observed results, methodology, and failure analysis are available in the [benchmark report](docs/benchmark.md) and [test notes](docs/testing.md).

## Privacy and limitations

- Core workflows run in the browser using fictional data. Text extraction, portfolio tags, and matching use deterministic rules. Tags come from filenames and text. No image recognition, LLM, or independent identity verification runs.
- The QR opens a URL on the current app origin. A newly created profile remains in the browser that created it. Offline HTML and JSON are independent copies. They do not sync or respect later changes to the original profile. JSON omits images, and HTML includes only the shared project images that can be embedded.
- Local storage may be blocked, cleared or full. Imported files are unverified and read-only. Use fictional information and images, including in free-text fields.
- Hindi and Marathi cover selected labels and curated extraction patterns. Optional speech depends on the browser and may use its vendor’s speech service.
- Hazard checks flag conflicts in the demo taxonomy. They do not establish qualifications, safety or legal compliance.

[Evaluation evidence](docs/evaluation-evidence.md) · [Impact and feasibility](docs/impact-and-feasibility.md) · [Production roadmap](docs/production-roadmap.md) · [Problem analysis](docs/problem-analysis.md) · [Solution decisions](docs/solution.md) · [Limitations and roadmap](docs/limitations.md) · [Prompt log](docs/prompt-log.md) · [Submission checklist](docs/submission.md)
