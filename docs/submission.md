# Submission checklist

The supplied brief describes a public GitHub repository smaller than 10 MB with exactly one branch and submission via Hack2skill → Prompt Wars → Submissions. It states a maximum of three attempts. A public search on 6 December 2026 identified other PromptWars events but did not establish the HackAegis × DYPTC event rules or deadline. Verify the event-specific instructions and deadline in the portal before publishing or submitting. [Hack2skill event portal](https://hack2skill.com/)

Use the exact event listing to verify public visibility, source size, branch count and any deployment URL requirement. After creating a remote, verify it in a signed-out browser and inspect remote branches with `git ls-remote --heads origin`. Locally, `git status --short`, `git branch --list`, `git count-objects -vH` and `git ls-files` report workspace and tracked-source status. Source size and Git object size do not independently establish portal acceptance.

Publish only the prototype source, lockfile, local illustration and documentation. Exclude private challenge material, local demo data, credentials, dependencies and build artifacts. This workspace has not been pushed, deployed or submitted.
