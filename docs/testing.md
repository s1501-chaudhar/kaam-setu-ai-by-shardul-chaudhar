# Testing

Executed on 6 December 2026 with Node.js 25.9.0 and npm 11.17.0.

| Check | Observed result |
| --- | --- |
| Clean installation using `npm ci --offline --cache /tmp/kaam-online-cache` | 55 dependencies installed from the populated npm cache. The prior registry-backed audit reported 0 vulnerabilities. |
| `npm run test` | 1 test file passed, 23 tests passed. Includes three profile and three job extraction examples across English, Hindi and Marathi. |
| `npm run build` | TypeScript and Vite passed. Built JavaScript 351.98 kB (110.99 kB gzip), CSS 12.23 kB (3.76 kB gzip). Vite emitted two React Router warnings about ignored module directives. |
| Chrome layout smoke tests | 7 routes checked at each of 360, 768 and 1440 pixels. All 21 checks found no document-level horizontal overflow. |
| Chrome end-to-end smoke test | Profile extraction and editing, consent, valid and invalid portfolio uploads, tag review, QR route link, passport, discovery, comparison, empty results, job publication, ranking, application, shortlist, hire, completion and reload passed. |
| Chrome fallback checks | Blank onboarding, consent revocation, unknown route, reset, keyboard skip link and Marathi heading passed. Mocked microphone failure and blocked localStorage displayed text fallback and recovery warnings. |

Chrome used the installed browser with a temporary Playwright Core driver outside the workspace. The browser run checked the QR markup and its accompanying hash URL. Physical-device QR scanning, actual voice capture, print output, screen readers and browsers other than Chrome were outside these checks. The samples are synthetic fixtures. No real worker studies, ranking accuracy benchmark, time savings or social impact measurements were run.

## Manual regression checklist

1. Follow the [README walkthrough](../README.md#demo-walkthrough). Change the extracted name before saving and verify the name is searchable.
2. In onboarding, try blank text and manual entry. In the review form, try missing required fields. In a job brief, try an unspecified budget and duration. Review the fair-work checks and add terms before publishing.
3. Add an invalid file, then try a small valid image. Check the preview and confirmation requirement. Edit and remove a project, then confirm the passport reflects changes.
4. Filter for a nonexistent skill. Confirm no worker cards appear and clearing filters restores results. Open an unknown route and passport ID.
5. Open the example QR route from a second browser with the demo initialized. Compare it with a newly created passport link from the first browser.
6. Deny microphone permission on a compatible browser and continue using typed text. Use a browser setting or development-tools override to block localStorage. Verify the session warning and seeded fallback on reload.
7. Use Tab and Shift+Tab through header and forms. Open a confirmation with Enter, close it with Escape, and verify a cancelled action leaves the record intact.
8. Check mobile widths, readability and wrapping. Reset and confirm the original records are restored.

## Passport and benchmark increment

Executed on 6 December 2026.

| Check | Observed result |
| --- | --- |
| `npm test` | 2 files and 51 tests passed, including every supported benchmark case. |
| `npm run benchmark` | 27 of 30 exact matches. The generated JSON matches the saved result fixture. See the [benchmark methodology and failures](benchmark.md). |
| `npm run typecheck`, `npm run build` | Both completed. Vite produced 367.69 kB of JavaScript (116.29 kB gzip) and 12.85 kB of CSS (3.91 kB gzip). The existing React Router module-directive warnings did not prevent a successful build. |
| `npm audit` | 0 reported vulnerabilities at audit time. |
| Production bundle in local Chrome | Passed 60 no-overflow checks across 15 routes at 320, 390, 768 and 1440 px. Served under a repository-shaped subpath and loaded hash routes directly. A header overflow at 320 px was found and fixed. |
| Portable passport in local Chrome | Confirmed export consent gates, JSON and HTML downloads, isolated offline HTML with embedded image and zero HTTP requests, and generated print PDFs for the app and HTML file. |
| Import in local Chrome | Malformed file handling, preview without writes, discard, explicit save, persistence after reload, removal, isolation from worker records and revoked public access passed. Verified keyboard focus returns to the file control after save and Escape cancels the delete dialog. |
| Automated accessibility scan | axe-core found 0 WCAG 2.0/2.1 A/AA violations across landing, onboarding, profile, worker passport, discovery, new job and passport import screens. |
| Existing browser flow | Onboarding, project upload, discovery, application, shortlist, hire, completion, reload and reset passed again. Simulated microphone denial and unavailable storage still showed fallback feedback. |

Chrome and axe-core ran from a temporary local driver. These checks do not constitute full WCAG conformance or Windows, live speech, screen reader, or physical QR testing. GitHub Pages was exercised locally under a matching subpath. Running the cloud workflow remains a separate deployment step.

## Final optimization · 6 December 2026

- Executed `npm test`, `npm run benchmark`, `npm run typecheck`, `npm run build`, and a registry `npm audit`. No lint command is configured. Existing installed dependencies were sufficient.
- Baseline: 51 automated tests passed, 27/30 synthetic cases matched and the build passed. Final: 63 tests passed, 42/44 synthetic cases matched and the build passed with Vite's existing React Router module-directive warnings. The audit reported zero vulnerabilities. [Benchmark comparison](benchmark.md)
- Local Chrome verified multilingual Roman-script worker extraction, editable review, invalid and valid portfolio uploads, job extraction and editing, compare, apply, shortlist, hire, completion, reload and reset. The privacy recheck covered shortlist anonymization after revocation and restored visibility before continuing. Mocked microphone denial and unavailable localStorage exercised fallback paths.
- Production build served locally under a repository-shaped subpath passed 60 route/viewport checks at 320, 390, 768 and 1440 px. Axe found zero automated WCAG 2.0/2.1 A/AA violations on seven routes. Offline HTML loaded its embedded image without HTTP requests. The browser generated print PDFs and verified JSON review, save, discard, removal and persistence.
- The existing public Vercel deployment returned HTTP 200. Chrome passed 21 responsive checks plus its worker and customer flows, image and passport HTML download, direct hash navigation and refresh, local persistence, reset, and simulated microphone denial/text fallback. These checks exercised the deployed revision rather than the newer local changes.
- Full screen-reader testing, live audio capture, physical QR scans, production-data security and real employment outcomes remain outside this validation.
