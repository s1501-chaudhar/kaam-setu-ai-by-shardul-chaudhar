# Submission checklist

The supplied materials disagree on the maximum number of attempts. The earlier rules say **two** and the final optimization brief says **three**. Verify the event-specific limit and follow the stricter two-attempt guidance until the portal confirms otherwise. Submit the public GitHub repository link with the complete project source on exactly one branch. The repository must be smaller than 10 MB. The README covers the chosen vertical, personas, decision logic, how the solution works, and its assumptions.

The latest instructions reference a separate submission guide without providing its URL. Confirm the submission steps and deadline in the event portal before using an attempt. [Hack2skill event portal](https://hack2skill.com/)

For preflight, view the repository while signed out, verify that the remote exposes only `main` with `git ls-remote --heads origin`, and check GitHub's repository size. Locally, `git status --short`, `git branch --list`, `git count-objects -vH` and `git ls-files` report workspace and tracked-source status.

The repository contains the prototype source, npm lockfile, local illustration, tests and documentation. Dependencies, build output, the local environment and the master prompt are excluded. The GitHub repository and Vercel URL are public. Confirm the latest commit is published and deployed before submitting the links. The hackathon submission still requires the portal step.

## Final readiness check

- [x] Public GitHub repository and one remote branch observed on 6 December 2026.
- [x] Local submission candidate and existing Git history are below 10 MB. The candidate check includes screenshots and documentation.
- [x] Common credential-signature scan, excluded paths check and local documentation-link check passed. Tests use synthetic records.
- [x] Final local type checking, unit tests, benchmark, build and dependency audit completed. [Testing](testing.md)
- [x] Existing Vercel deployment smoke-tested in an isolated browser. [Deployment](deployment.md)
- [x] Judge presentation and companion answers prepared. [Demo script](demo-script.md) · [Judge Q&A](judge-qa.md)
- [ ] Publish the authorized final revision, verify the new Vercel build and confirm exact portal requirements.
- [ ] Submit via the event portal and verify its confirmation.
