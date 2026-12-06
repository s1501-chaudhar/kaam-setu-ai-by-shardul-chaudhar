# Prompt log

## User prompt used

> Read the complete KAAM_SETU_Codex_Master_Prompt.txt file (/Users/shardulchaudhar/learning/hackathon/KAAM_SETU_Codex_Master_Prompt.txt) in the current workspace. Understand every requirement and treat it as the master project specification.
>
> Act as a senior full-stack engineer, product designer and QA engineer. Start implementing the complete application directly in this workspace.
>
> Do not stop after creating an implementation plan. Create the actual files, implement the features, test the application and fix errors.
>
> Build a premium, responsive and interactive prototype without any external API keys, LLM credentials, backend services or external databases.
>
> Follow all implementation priorities, testing requirements and submission constraints mentioned in the master prompt.

The linked master prompt supplied the implementation scope, examples, weights, stack and acceptance criteria. The original file is excluded from source packaging so the owner can review which event materials are appropriate to publish.

## Observed outcomes and refinements

1. Standard npm install stalled with registry DNS unavailable in the sandbox. The local cache lacked the QR package. A permission-reviewed registry install supplied the dependencies.
2. npm initially reported one moderate and two critical advisories. The audit identified Vitest and its transitive dependencies. Updating Vitest to 4.1.12 produced a clean audit.
3. A type-check passed before the initial build reached a missing stylesheet import. Adding the application stylesheet resolved the build failure.
4. Chrome checks initially found that app startup focused the main landmark, bypassing the keyboard skip link. The shell now moves focus on client-side route changes while leaving the skip link reachable on first load.

No external model endpoint was prompted by the application. Text extraction and match explanations at runtime come from local rules.
5. The browser exposed an ambiguous accessible name on a wrapped select. Associating each form label with a unique input ID fixed the selection and clarified control names.
6. The clean install, unit tests, production build and Chrome walkthrough passed after these refinements.

## Repository improvement prompt

> Act as a senior product engineer, QA engineer, accessibility specialist and technical documentation expert.
>
> Review the entire existing KAAM-SETU AI repository. Do not rebuild the application from scratch or remove existing working functionality.
>
> Our objective is to improve the quality, innovation, practical applicability, usability and measurable validation of this hackathon prototype.
>
> Implement the following improvements:
>
> 1. Create a portable skill passport with print support, downloadable self-contained HTML, and consent-controlled JSON export/import. Clearly explain cross-device limitations.
> 2. Create a reproducible benchmark suite containing multilingual profile extraction, job extraction, worker matching, newcomer fairness, safety restrictions and privacy test cases.
> 3. Measure actual benchmark results and document the methodology, expected outputs, observed outputs, pass rates and failure cases. Never fabricate results.
> 4. Improve the README with a professional project introduction, core innovations, screenshots from app-screenshots, architecture diagram, quick-start instructions, demonstration workflow, test results and limitations.
> 5. Add a clear innovation comparison document explaining worker-controlled identity, evidence provenance, newcomer-friendly ranking, explainable matching and fair employment safeguards.
> 6. Improve mobile responsiveness, accessibility, empty states, error handling, loading feedback and navigation wherever necessary.
> 7. Add GitHub Pages deployment support if compatible with the existing Vite application. Preserve hash routing and relative assets.
> 8. Review all simulated AI capabilities and ensure they are accurately labeled. Never claim real LLM integration, image recognition or independent identity verification.
> 9. Preserve the credential-free architecture. Do not introduce paid APIs, external databases, cloud credentials or heavyweight runtime dependencies.
> 10. Run all existing and new tests, type checks, production builds and dependency audits. Fix any discovered issues.
> 11. Update the prompt log with this actual prompt, implementation decisions, observed outcomes and refinements.
> 12. Verify that the repository remains below 10 MB, contains no secrets or dependency directories, and is suitable for public GitHub submission.
>
> Prioritize meaningful improvements over unnecessary features. Keep the existing visual design consistent.
>
> Implement the changes directly in the repository and provide a final summary of modified files, executed tests, actual results, unresolved limitations and recommended next steps.

### Implementation decisions and outcomes

1. The existing QR route stays in place. A public-field allowlist and separate file consent produce portable copies. HTML includes embedded compatible photos and print CSS. JSON stays text-only. Recipients review fields before saving a copy in a library that is isolated from hiring.
2. Reviewing the matching rules revealed that safety-critical skills could be combined with a contradictory trade. A shared safety rule now blocks matches, applications and hiring for that posting until corrected.
3. The benchmark measured 27 exact passes out of 30 cases. The three explored gaps involve number words, a city outside the map, and a colloquial duration. Staff and workers can fill those fields during review. The raw expected and observed outputs are recorded.
4. Chrome found a header overflow at 320 px. Compact spacing and a bounded language control fixed it. Testing the HTML under a disconnected browser context confirmed that its seeded illustration was embedded.
5. Vite's dev server warned when the export imported the raw SVG from `public/`. The illustration moved into the Vite source asset pipeline. The stored sample reference still renders through the same sentinel value.
6. GitHub Pages support uses a manual workflow and a static artifact. The local production build was verified under a repository-shaped subpath. No runtime dependency or cloud credential was added.
