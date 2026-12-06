# Architecture

```mermaid
flowchart LR
    UI[React HashRouter pages] --> Store[Context local store]
    UI --> AI[Typed rule-based assistance]
    UI --> Rank[Deterministic matching]
    Store --> Domain[Validation and transitions]
    Store --> LS[(Versioned localStorage)]
    Store --> Seeds[Fictional seed fixtures]
    UI --> QR[Browser-rendered route QR]
    AI -. Future implementation .-> Adapter[Optional production API adapter]
```

`domain.ts` defines types, aliases, parsers, validation, matching and fairness. `state.ts` contains synthetic fixtures, status transitions and persistence. `app.tsx` provides the Context, navigation and shared UI. Route modules render local state through shared components. A single serialized state write keeps related records together. Corrupt state falls back to a fresh seed. Failed storage writes retain a working session and display a warning.

Project images are decoded and re-encoded in a browser canvas. Input is capped at 5 MB per file and output at 700 pixels per side and 120,000 data URL characters per image. Images share the browser's localStorage quota with the other records. Original photos and metadata are not retained by the app.

The demo uses a single-browser model. Concurrent editing across tabs does not merge changes.

## Passport boundary

`passport.ts` exports from a public-field allowlist and requires both existing profile visibility and explicit file consent. It renders an offline HTML document with escaped text, inline CSS, restricted embedded images and a restrictive Content Security Policy. JSON v1 carries only public profile text and up to ten shared project descriptions. The importer bounds file size and validates the version and fields. The local library keeps at most eight read-only snapshots, uses its own IDs, and never updates worker, job or confirmation records.

Existing local-storage records remain readable. A malformed stored library entry is skipped while remaining app records are preserved. The GitHub Pages workflow builds and deploys static assets. It has no access to browser data.
