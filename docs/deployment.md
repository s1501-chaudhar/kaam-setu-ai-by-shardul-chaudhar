# Deploy the static demo with GitHub Pages

The Vite build uses relative asset URLs, and React Router keeps routes after `#`. A repository subpath can therefore serve `dist/index.html` directly, including links such as `/<repository>/#/passports/import`.

1. Push the source and the workflow on `main`.
2. In GitHub, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Open **Actions → Deploy demo to GitHub Pages → Run workflow** and choose `main`. The workflow installs from the lockfile, runs the tests, builds, and deploys the static artifact.
4. Open the workflow’s Pages URL. Check `/#/passport/KS-001` and `/#/passports/import` after appending the hash route to the full repository URL.

The workflow runs on request and uses GitHub's short-lived workflow permissions. Browser data never enters the build artifact. On a new Pages origin the app starts with demo data until you create a profile or explicitly import a passport copy. [Vite static deployment guide](https://vite.dev/guide/static-deploy.html#github-pages)
