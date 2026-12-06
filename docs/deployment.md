# Deploy the static demo

The Vite build uses relative asset URLs, and React Router keeps routes after `#`. A repository subpath can therefore serve `dist/index.html` directly, including links such as `/<repository>/#/passports/import`.

## Optional GitHub Pages setup

The public repository uses Vercel. GitHub Pages is optional and requires adding a deployment workflow with workflow write permission.

1. Add a GitHub Pages workflow using the Vite guide below. Use `npm ci`, `npm test`, and `npm run build`, then upload `dist` as the Pages artifact. Commit the workflow on `main`.
2. In GitHub, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Open **Actions → your Pages workflow → Run workflow** and choose `main`. The workflow installs from the lockfile, runs the tests, builds, and deploys the static artifact.
4. Open the workflow’s Pages URL. Check `/#/passport/KS-001` and `/#/passports/import` after appending the hash route to the full repository URL.

The workflow runs on request and uses GitHub's short-lived workflow permissions. Browser data never enters the build artifact. On a new Pages origin the app starts with demo data until you create a profile or explicitly import a passport copy. [Vite static deployment guide](https://vite.dev/guide/static-deploy.html#github-pages)

## Existing Vercel deployment

The app also runs at the public Vercel URL. Use the repository root, Vite's default install/build steps, and `dist` as the output. The current relative base and hash routes need no SPA rewrite rule. Copy the URL from the address bar after navigating in-app. A path without the hash is outside the router contract.

The existing deployment returned HTTP 200 and passed a Chrome smoke test on 6 December 2026. The optimization changes were also exercised locally, including the production bundle under a repository subpath. The final local changes have not been deployed. [Open the Vercel demo](https://kaam-setu-ai-by-shardul-chaudhar.vercel.app/)
