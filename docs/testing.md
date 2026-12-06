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
