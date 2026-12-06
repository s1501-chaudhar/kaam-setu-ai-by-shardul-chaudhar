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

## Final optimization round

The actual user request is preserved below. The work used one comprehensive prompt. The following refinements record the observed development and QA loop without attributing additional prompts to the user.

| Prompt workstream | Initial direction and observed weakness | Refinement and evidence | Remaining limitation |
| --- | --- | --- | --- |
| Problem decomposition, research planning and alternative comparison | Inspect the prototype and substantiate the workforce problem. The prior docs did not have a sourced ecosystem comparison. | Compared public services and private platforms and distinguished vendor documentation from independent labour research. [Research](research-and-references.md) · [Comparison](competitor-analysis.md) | Desk research only. |
| Architecture, UX and constraint-based development | Preserve React/Vite and browser-local state. Existing customer shortlist could still display a revoked name. | Retained static architecture and added a consent check to the shortlist. Local Chrome checked the renamed view. Review-stage focus now follows the user after extraction. [Testing](testing.md) | No shared backend or real verification. |
| Creative ideation and structured outputs | Keep voice-to-identity and portable evidence, then improve structured fields. The measured baseline missed word-based experience, Thane, and a colloquial duration. | Expanded curated aliases and parsed quantities, handled ambiguous clauses, and retained manual input. [Measured baseline and final](benchmark.md) | Compound word numbers, free-text budgets and out-of-map cities remain bounded. |
| Fairness, privacy and critical evaluation | Review eligibility and provenance. Synthetic verification badges could still confuse viewers even when labeled. | Removed the fixture display, kept customer completion explicitly simulated, and used relevant trade or skill overlap ahead of irrelevant rank examples. [Innovation](innovation-comparison.md) | A synthetic benchmark cannot establish employment equity. |
| Test generation and iterative QA | Require actual measurements without weakening existing checks. | Added separate scenarios after initial implementation, measured 42/44 total, and recorded the two observed misses. Exercised offline HTML and an isolated JSON library in Chrome. [Benchmark](benchmark-results.json) | The additional scenarios are authored holdouts rather than a blinded corpus. |
| Deployment and presentation | Verify the current Vercel app without changing it. | Checked the public build in an isolated Chrome session as well as the newer local build. Updated judge material with observed results. [Deployment](deployment.md) · [Demo](demo-script.md) | Repeat on the final deployed revision after publication. |

### Actual final optimization prompt

> # KAAM-SETU AI — Final Optimization and Hackathon Submission
>
> ## 1. Role and objective
>
> Act as a senior software architect, AI engineer, product designer, research analyst, QA engineer, accessibility specialist and hackathon evaluator.
>
> Review the entire existing KAAM-SETU AI repository and perform the final improvement round for the PromptWars × HackAegis 2026 hackathon.
>
> Our aspirational objective is to achieve an excellent evaluation across problem understanding, research, creativity, innovation, solution quality, practical applicability, final output and presentation.
>
> Do not rebuild the application from scratch. Preserve all existing working features, design consistency, architecture and deployment compatibility.
>
> Implement actual improvements rather than simply suggesting them.
>
> ## 2. Existing project information
>
> Project: KAAM-SETU AI
>
> Tagline: Har Hunar Ki Pehchaan. Har Worker Ko Kaam.
>
> GitHub repository:
> https://github.com/s1501-chaudhar/kaam-setu-ai-by-shardul-chaudhar
>
> Live application:
> https://kaam-setu-ai-by-shardul-chaudhar.vercel.app
>
> Developer: Shardul Chaudhar
>
> Competition: PromptWars × HackAegis × DYPTC 2026
>
> Domain: Social Impact, Workforce Technology, Employment and Skill Digitization.
>
> The application is an interactive, credential-free prototype designed to empower India's informal skilled and semi-skilled workforce through professional digital identities, portable skill passports, work portfolios and explainable employment matching.
>
> ## 3. Non-negotiable constraints
>
> - No OpenAI, Gemini, Anthropic or other external LLM API credentials.
> - No PostgreSQL, MongoDB or external database.
> - No paid services.
> - No external backend infrastructure.
> - Preserve React, TypeScript, Vite and the existing frontend architecture.
> - Preserve localStorage-based persistence.
> - Preserve Vercel deployment compatibility.
> - Preserve existing functional workflows.
> - GitHub repository must remain public.
> - Repository size must remain below 10 MB.
> - Maintain only one Git branch.
> - Never commit API keys, secrets, real worker personal information, node_modules or generated build artifacts.
> - Do not fabricate research, test results, benchmark results, prompt experiments or implementation claims.
> - Clearly distinguish simulated AI capabilities from actual implemented functionality.
> - Do not include confidential judge-only materials in the public repository.
>
> ## 4. Conduct a complete repository audit
>
> Before making changes, inspect:
>
> - All source code.
> - Application routes.
> - React components.
> - Worker and customer workflows.
> - Simulated AI services.
> - Matching algorithms.
> - Skill extraction logic.
> - Job requirement extraction.
> - LocalStorage implementation.
> - Passport export and import.
> - Privacy and consent controls.
> - Application screenshots.
> - README.
> - Research documentation.
> - Prompt engineering logs.
> - Architecture documentation.
> - Existing unit tests.
> - Benchmark suite.
> - Vercel configuration.
>
> Identify genuine defects, incomplete functionality, inconsistencies and documentation gaps.
>
> Verify current test counts and benchmark results instead of assuming previous values are still accurate.
>
> Create a prioritized implementation plan, then execute it. Do not stop after planning.
>
> ## 5. Comprehensive problem research
>
> Improve docs/problem-analysis.md and create docs/research-and-references.md.
>
> Research India's informal workforce and the challenges associated with:
>
> - Digital invisibility.
> - Informal employment networks.
> - Lack of professional credentials.
> - Lack of portable work history.
> - Digital literacy.
> - Language accessibility.
> - Employment discovery.
> - Dependence on intermediaries.
> - Trust between workers and customers.
> - Unfair employment practices.
> - Skill recognition.
> - Employment opportunities for newcomers.
>
> Use credible and verifiable sources where browsing is available, including:
>
> - Ministry of Labour and Employment.
> - e-Shram.
> - Ministry of Statistics and Programme Implementation.
> - Periodic Labour Force Survey.
> - International Labour Organization.
> - National Career Service.
> - Ministry of Skill Development and Entrepreneurship.
> - Skill India Digital Hub.
> - Relevant academic publications and official reports.
>
> Every statistical claim must include its source, publication date or reporting period, and reference URL.
>
> Distinguish between informal workers, unorganized workers and platform workers where relevant.
>
> Do not invent statistics or references. If external research tools are unavailable, explicitly document this limitation and identify references requiring human verification.
>
> Include:
>
> - Executive summary.
> - Problem definition.
> - Root cause analysis.
> - Five Whys analysis.
> - Stakeholder analysis.
> - Worker personas.
> - Customer and contractor personas.
> - Existing employment journey.
> - Pain points.
> - Opportunity analysis.
> - Functional and non-functional requirements.
> - Assumptions and constraints.
> - Research limitations.
>
> Clearly label illustrative personas as synthetic rather than actual interviewed workers.
>
> ## 6. Competitor and ecosystem analysis
>
> Create docs/competitor-analysis.md.
>
> Investigate actual documented capabilities of:
>
> - e-Shram.
> - Skill India Digital Hub.
> - National Career Service.
> - Urban Company.
> - Apna.
> - WorkIndia.
>
> Compare relevant capabilities such as:
>
> - Target audience.
> - Worker identity.
> - Work portfolios.
> - Skill credentials.
> - Employment discovery.
> - Multilingual accessibility.
> - Voice-based onboarding.
> - Worker-controlled profile sharing.
> - Portable professional identity.
> - Explainable job matching.
> - Evidence provenance.
> - Employment transparency.
> - Newcomer accessibility.
> - Worker privacy.
>
> Create an evidence-based comparison matrix.
>
> Use the following classifications when appropriate:
>
> - Documented capability.
> - Partially supported.
> - Not identified in reviewed documentation.
> - Not applicable.
> - Unverified.
>
> Never assume a competing platform lacks a feature simply because it was not immediately found.
>
> Explain how KAAM-SETU complements existing government initiatives and employment platforms instead of claiming to replace them.
>
> Identify three to five defensible differentiators supported by the actual prototype.
>
> ## 7. Strengthen product innovation
>
> Preserve and improve the existing flagship innovations:
>
> ### Voice-to-Identity
>
> Allow workers to describe their experience in natural language and generate editable structured professional profiles.
>
> ### Evidence-to-Skills
>
> Allow workers to upload work photographs and associate relevant skill categories, descriptions and evidence levels.
>
> Clearly identify simulated image-analysis capabilities. Do not claim actual computer vision or automated verification.
>
> ### Skills-to-Opportunity
>
> Provide explainable worker and job recommendations through deterministic, transparent matching algorithms.
>
> ### Portable Skill Passport
>
> Preserve QR generation, printable profiles, HTML export and JSON export/import.
>
> Verify that exported passports contain only explicitly approved information.
>
> Ensure exported HTML is safe, readable and usable offline.
>
> Explain that newly created browser-local profiles are not automatically accessible from another device through their QR URLs.
>
> ### Progressive Trust
>
> Clearly distinguish:
>
> - Self-declared information.
> - Worker-uploaded evidence.
> - Customer-confirmed work.
> - Independently verified credentials, only when genuine verification exists.
>
> Do not display an independently verified status for simulated evidence.
>
> ### Inclusive Employment Matching
>
> Ensure that new workers are not automatically penalized for having fewer portfolios, ratings or previous opportunities.
>
> Prevent protected personal characteristics from influencing ranking.
>
> ### Fair Employment Assistant
>
> Highlight incomplete payment information, unclear duration, missing requirements and relevant safety concerns.
>
> Present these as informational safeguards, not legal advice or verified employment protection.
>
> Do not add unnecessary new modules unless they resolve an identified weakness.
>
> ## 8. Improve multilingual extraction
>
> Review and improve existing simulated profile and job extraction services.
>
> Support realistic variations in English, Hindi and Marathi, including Roman-script Hindi and Marathi where practical.
>
> Improve:
>
> - Numeric experience values.
> - Spelled-out experience values.
> - Occupation recognition.
> - Skill synonyms.
> - City and location extraction.
> - Availability.
> - Budget extraction.
> - Job duration extraction.
> - Mixed-language descriptions.
> - Incomplete and ambiguous input.
> - Conflicting information.
>
> Review previously reported failures involving:
>
> - Spelled-out experience such as five years.
> - Unsupported cities such as Thane.
> - Colloquial duration such as a couple of weeks.
>
> Confirm whether these failures still exist before changing the implementation.
>
> Generalize extraction logic instead of hardcoding individual benchmark answers.
>
> When information is uncertain, leave the field unresolved or ask for user confirmation.
>
> Never silently invent worker experience, location, credentials or job requirements.
>
> ## 9. Improve explainable matching
>
> Audit the current matching algorithm.
>
> Preserve transparent scoring based on relevant criteria such as:
>
> - Required skill coverage.
> - Trade relevance.
> - Location.
> - Availability.
>
> Verify and document the actual implemented weights.
>
> Ensure:
>
> - Relevant workers rank above irrelevant workers.
> - Incompatible occupations are handled correctly.
> - Safety-critical requirements receive appropriate checks.
> - Missing information is handled transparently.
> - New workers have fair access to opportunities.
> - Ratings and portfolio size do not create unjustified disadvantages.
> - Matching results are deterministic.
> - Score explanations correspond to actual calculations.
> - Match scores are not presented as probabilities of successful hiring.
>
> Display clear match explanations and missing requirements in the interface.
>
> Document limitations of the matching algorithm and how a future production system could improve it.
>
> ## 10. Expand quantitative benchmarks
>
> Create or improve a reproducible benchmark suite.
>
> Preserve existing test cases and add independent unseen scenarios.
>
> Target meaningful coverage across:
>
> - Multilingual worker profile extraction.
> - Job requirement extraction.
> - Occupation normalization.
> - Skill extraction.
> - Worker matching.
> - Newcomer fairness.
> - Hazardous trade mismatch.
> - Passport privacy.
> - Consent revocation.
> - Import validation.
> - LocalStorage recovery.
> - Invalid file handling.
> - Ambiguous input.
>
> Include positive, negative, boundary and adversarial test cases.
>
> For each benchmark, record:
>
> - Test ID.
> - Input.
> - Expected output.
> - Actual output.
> - Pass or fail.
> - Failure explanation.
>
> Calculate actual pass rates by category and overall.
>
> Distinguish deterministic test pass rates from real-world model accuracy.
>
> Do not claim that synthetic benchmark performance establishes real-world employment outcomes.
>
> Where possible, separate development cases from additional holdout cases to reduce benchmark overfitting.
>
> Update docs/benchmark.md with the actual results.
>
> ## 11. Prompt engineering documentation
>
> This is an AI prompt engineering hackathon, so demonstrate the actual AI-assisted development process.
>
> Improve docs/prompt-log.md.
>
> Organize the prompt engineering evidence into:
>
> - Problem decomposition.
> - Research planning.
> - Creative ideation.
> - Alternative solution comparison.
> - Architecture design.
> - UI/UX design.
> - Constraint-based prompting.
> - Structured output prompting.
> - Critical evaluation.
> - Fairness and privacy review.
> - Test generation.
> - Iterative refinement.
> - Deployment preparation.
>
> For actual experiments, document:
>
> 1. Objective.
> 2. Initial prompt.
> 3. Actual output or observed outcome.
> 4. Identified weaknesses.
> 5. Refined prompt.
> 6. Improvement.
> 7. Supporting evidence.
> 8. Remaining limitations.
>
> Preserve existing genuine prompt history.
>
> Do not invent previous conversations or historical experiments.
>
> If additional prompt experiments are required, identify them clearly as new experiments and record their actual outcomes.
>
> Include this final optimization prompt as part of the project history.
>
> Explain that AI was used to design, develop, evaluate and refine the application, while its runtime AI features are simulated locally.
>
> ## 12. UI/UX and accessibility audit
>
> Preserve the existing visual identity and professional design.
>
> Review all pages on desktop and mobile.
>
> Improve genuine issues related to:
>
> - Navigation.
> - Mobile responsiveness.
> - Horizontal overflow.
> - Typography.
> - Color contrast.
> - Keyboard accessibility.
> - Screen reader labels.
> - Focus indicators.
> - Form validation.
> - Error messages.
> - Loading states.
> - Empty states.
> - Success feedback.
> - Confirmation dialogs.
> - Worker and customer dashboard usability.
> - Large touch targets.
> - Regional language readability.
> - Low digital literacy accessibility.
>
> Make the worker onboarding experience especially simple.
>
> Avoid unnecessary animations, excessive gradients or visual clutter.
>
> Ensure important features can be accessed easily within the demonstration.
>
> Do not redesign working pages without a clear reason.
>
> ## 13. Complete end-to-end workflow verification
>
> Verify the worker journey:
>
> - Open application.
> - Select worker role.
> - Create a profile.
> - Enter multilingual experience.
> - Generate suggested profile information.
> - Confirm and edit details.
> - Upload portfolio evidence.
> - Generate a skill passport.
> - Export the passport.
> - Discover relevant employment.
> - Apply for a job.
> - Track application status.
>
> Verify the customer journey:
>
> - Open application.
> - Select customer role.
> - Describe job requirements.
> - Generate structured job details.
> - Edit and publish the job.
> - Discover relevant workers.
> - Review matching explanations.
> - Compare worker profiles.
> - Shortlist a worker.
> - Complete the available hiring workflow.
> - Confirm completed work where supported.
>
> Verify that browser-local state persists after refreshing the page.
>
> Verify demo reset functionality.
>
> Do not claim cross-user synchronization between independent browsers because localStorage does not provide a shared backend.
>
> ## 14. Privacy, safety and security
>
> Review:
>
> - Public versus private profile fields.
> - Phone number and contact visibility.
> - Explicit consent for exports.
> - Consent revocation.
> - JSON import validation.
> - HTML export escaping.
> - Script injection risks.
> - Uploaded image restrictions.
> - File size limitations.
> - Invalid file handling.
> - LocalStorage capacity failures.
> - Sensitive information in sample data.
> - Public repository secrets.
>
> Use synthetic demonstration data.
>
> Make clear that the application is a prototype and not a production identity verification or employment platform.
>
> Document production security requirements separately.
>
> ## 15. Practical applicability and measurable impact
>
> Create docs/impact-and-feasibility.md.
>
> Explain:
>
> - How the application addresses the real-world problem.
> - Benefits for workers.
> - Benefits for customers.
> - Benefits for contractors and small businesses.
> - Accessibility for users with limited digital literacy.
> - Potential reduction in onboarding complexity.
> - Potential improvements in professional visibility.
> - Worker ownership of professional information.
> - Practical adoption challenges.
> - Deployment feasibility.
> - Cost considerations.
> - Data privacy considerations.
> - Operational requirements.
> - Scalability.
> - Integration opportunities.
>
> Define measurable future impact indicators:
>
> - Worker onboarding completion rate.
> - Average onboarding time.
> - Profile extraction quality.
> - Employment discovery rate.
> - Relevant job recommendations.
> - Hiring conversion rate.
> - Repeat employment opportunities.
> - Worker satisfaction.
> - Customer satisfaction.
> - Newcomer opportunity exposure.
> - Passport sharing frequency.
>
> Clearly distinguish measured prototype results from proposed future impact metrics.
>
> Do not claim real-world social impact or employment improvements without supporting evidence.
>
> ## 16. Production roadmap
>
> Create docs/production-roadmap.md.
>
> Explain how the credential-free prototype could evolve into a production application.
>
> Include potential future integrations for:
>
> - Secure authentication.
> - PostgreSQL.
> - Object storage.
> - Multilingual speech recognition.
> - LLM-based structured extraction.
> - Multimodal portfolio assistance.
> - Semantic search.
> - Background processing.
> - Consent management.
> - Identity verification.
> - Fraud detection.
> - Monitoring and observability.
> - Secure API services.
> - Cloud deployment.
> - Government ecosystem integrations where officially supported and authorized.
>
> Separate current implementation from proposed future capabilities.
>
> Provide a phased roadmap:
>
> - Phase 1: Interactive prototype — current implementation.
> - Phase 2: Pilot with consenting workers and customers.
> - Phase 3: Secure backend and validated AI integration.
> - Phase 4: Scalable deployment and ecosystem partnerships.
>
> Do not implement external infrastructure in this final optimization round.
>
> ## 17. Deployment verification
>
> The application is already hosted on Vercel:
>
> https://kaam-setu-ai-by-shardul-chaudhar.vercel.app
>
> Verify deployment compatibility without breaking the existing deployment.
>
> Check:
>
> - Vite configuration.
> - Production build.
> - Base paths.
> - Hash-based or existing routing.
> - Direct links.
> - Page refresh.
> - Static assets.
> - Image loading.
> - Browser console errors.
> - LocalStorage behavior.
> - Demo initialization.
> - Microphone permissions and text fallback.
> - Passport export functionality.
>
> If browser automation is available, execute a production smoke test against the deployed URL.
>
> If unavailable, provide a concise manual smoke-test checklist and explicitly state that deployed functionality was not independently tested.
>
> Preserve GitHub Pages compatibility if already implemented.
>
> Do not introduce conflicting deployment configurations.
>
> ## 18. Improve GitHub README
>
> Make README.md professional, concise, visually appealing and easy for judges to navigate.
>
> Include:
>
> - Project name and tagline.
> - Live Vercel demo link near the top.
> - Project developer.
> - Hackathon information.
> - Problem statement.
> - Proposed solution.
> - Core innovations.
> - Key features.
> - Worker journey.
> - Customer journey.
> - Application screenshots from app-screenshots.
> - Architecture diagram using Mermaid where appropriate.
> - Technology stack.
> - Matching algorithm explanation.
> - Actual benchmark results.
> - Actual automated test results.
> - Quick-start instructions.
> - Demo instructions.
> - Research references.
> - Prompt engineering documentation links.
> - Privacy and fairness principles.
> - Current limitations.
> - Production roadmap.
>
> Add appropriate badges for:
>
> - Live demo.
> - React.
> - TypeScript.
> - Vite.
> - Credential-free prototype.
>
> Do not use badges that falsely imply externally verified test results or certifications.
>
> Ensure screenshot paths work on GitHub and do not unnecessarily increase repository size.
>
> Add a prominent disclaimer:
>
> KAAM-SETU AI is a functional interactive prototype. Core workflows operate locally, while LLM-based and computer-vision capabilities are simulated. Data remains browser-local unless explicitly exported.
>
> ## 19. Prepare final demonstration
>
> Create docs/demo-script.md.
>
> Prepare a compelling five-minute presentation.
>
> Suggested flow:
>
> 0:00–0:30 — Introduce the problem of worker digital invisibility.
>
> 0:30–1:00 — Explain research findings and the existing ecosystem gap.
>
> 1:00–2:15 — Demonstrate multilingual worker onboarding and skill passport generation.
>
> 2:15–3:30 — Demonstrate customer job creation, intelligent matching and explanations.
>
> 3:30–4:15 — Demonstrate portability, evidence transparency, newcomer fairness and employment safeguards.
>
> 4:15–4:45 — Explain actual benchmark results, feasibility and limitations.
>
> 4:45–5:00 — Deliver a strong closing statement.
>
> Create a short elevator pitch and a longer backup presentation.
>
> Use existing reliable demo data.
>
> Make the demonstration executable without external credentials.
>
> Do not claim features that are not implemented.
>
> ## 20. Prepare judge questions and answers
>
> Create docs/judge-qa.md.
>
> Prepare concise and technically accurate answers to questions including:
>
> - What real-world problem does KAAM-SETU solve?
> - How is it different from a normal job portal?
> - Why is the worker identity portable?
> - How is this different from existing government initiatives?
> - What makes the solution innovative?
> - Where exactly was AI used?
> - Are runtime AI capabilities real or simulated?
> - Why did you choose a frontend-only architecture?
> - How does the matching algorithm work?
> - How do you ensure fair opportunities for newcomers?
> - How do you handle false experience claims?
> - Can photographs prove worker skills?
> - How do you protect sensitive information?
> - What happens when localStorage is cleared?
> - Can workers access their profiles on another device?
> - How would you implement a shared production backend?
> - What are your actual benchmark results?
> - What research supports the solution?
> - How would you scale the application?
> - What are the current limitations?
> - What would you build next?
> - How did prompt engineering improve your solution?
>
> Answers must be honest, specific and consistent with the actual implementation.
>
> ## 21. Evaluation evidence
>
> Create docs/evaluation-evidence.md.
>
> Map actual implementation evidence to these general evaluation areas:
>
> - Problem understanding and research.
> - Creativity and innovation.
> - Solution quality and relevance.
> - Final output quality.
> - Practical applicability.
> - Presentation and explanation.
>
> For every area, include:
>
> - Relevant application functionality.
> - Supporting documentation.
> - Test evidence.
> - Research evidence.
> - Known limitations.
> - Remaining improvements.
>
> Do not assign guaranteed scores or claim official judge approval.
>
> ## 22. Final testing and quality assurance
>
> Run all applicable project commands, including:
>
> - Dependency installation where necessary.
> - TypeScript type checking.
> - Existing unit tests.
> - New unit tests.
> - Benchmark execution.
> - Production build.
> - Linting if configured.
> - Dependency vulnerability audit.
>
> Use the actual package.json scripts.
>
> Fix genuine errors and regressions.
>
> Do not disable failing tests or weaken assertions to obtain a passing result.
>
> Document:
>
> - Commands executed.
> - Actual test counts.
> - Pass and fail counts.
> - Benchmark results.
> - Build status.
> - Dependency audit results.
> - Unresolved issues.
>
> Update docs/testing.md and related documentation with actual observed results.
>
> ## 23. Repository and submission compliance
>
> Before completing the task:
>
> - Verify current Git status.
> - Verify tracked repository files.
> - Check repository size, including Git history where practical.
> - Check local and remote branches where access is available.
> - Ensure node_modules is ignored.
> - Ensure dist is ignored unless specifically required by an existing deployment workflow.
> - Ensure no secrets are tracked.
> - Ensure no confidential judging materials are included.
> - Ensure all referenced documentation files exist.
> - Ensure README links are valid.
> - Ensure the application builds successfully.
> - Ensure the repository remains compatible with Vercel.
>
> Do not delete Git history, force push, delete remote branches or publish changes without explicit authorization.
>
> Remember that the hackathon permits a maximum of three submission attempts.
>
> ## 24. Implementation priority
>
> P0 — Critical:
>
> - Credible research and references.
> - Competitor analysis.
> - Resolve genuine functional defects.
> - Accurate benchmark results.
> - Deployment compatibility.
> - README and live demo integration.
> - Repository compliance.
>
> P1 — Important:
>
> - Prompt engineering documentation.
> - Multilingual extraction improvements.
> - Expanded benchmark coverage.
> - Accessibility and responsive design.
> - Demo script.
> - Judge Q&A.
> - Practical applicability documentation.
>
> P2 — Enhancements:
>
> - Small UI refinements.
> - Optional visual improvements.
> - Additional nonessential documentation.
>
> Complete P0 before P1 and P2.
>
> Prioritize quality, evidence and stability over unnecessary complexity.
>
> ## 25. Definition of done
>
> The project is ready when:
>
> - Core worker and customer journeys function correctly.
> - No external credentials are required.
> - Existing features remain functional.
> - Production build succeeds.
> - Actual test results are documented.
> - Benchmark methodology and results are reproducible.
> - Research claims are appropriately sourced.
> - Competitor comparisons are evidence-based.
> - Prompt engineering history is genuine.
> - Simulated AI is transparently identified.
> - The Vercel deployment remains compatible.
> - README contains the live application link.
> - Repository constraints are satisfied or any unverified constraints are explicitly flagged.
> - A concise demonstration and judge Q&A are ready.
>
> ## 26. Final execution instruction
>
> Start by inspecting the existing repository.
>
> Then implement the highest-priority improvements directly in the workspace.
>
> Do not simply generate recommendations or an implementation plan.
>
> Do not create redundant documentation when an existing file can be improved.
>
> Do not introduce unnecessary dependencies or architectural changes.
>
> If a requirement is already satisfied, verify it and preserve the implementation.
>
> Where a task cannot be completed because of unavailable network access, missing tools or insufficient evidence, explicitly document the limitation rather than fabricating completion.
>
> At the end, provide a final implementation report containing:
>
> 1. Executive summary.
> 2. Improvements implemented.
> 3. Modified and newly created files.
> 4. Before-and-after comparison.
> 5. Actual test results.
> 6. Actual benchmark results.
> 7. Production build status.
> 8. Research sources verified.
> 9. Deployment verification status.
> 10. Repository size and branch verification.
> 11. Remaining limitations.
> 12. Manual actions required from me.
> 13. Final submission readiness checklist.
>
> Our objective is not just to produce a visually impressive application. It is to deliver a meaningful, innovative, accessible, transparent, well-researched and thoroughly validated solution that gives India's local workforce a professional identity and access to employment opportunities.
>
> Build responsibly. Validate everything. Preserve honesty. Deliver the strongest possible final submission.
