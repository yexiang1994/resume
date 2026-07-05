# Code Map: resume-interface

Updated: 2026-07-05
Reason: Updated after DL-001 implementation split the resume into Flutter and C# / WPF role paths.

## Project Purpose

Static Chinese resume website for Ye Xiang. The site now publishes one Netlify static site with two role-targeted resume paths:

- `/flutter-yx/`: Flutter cross-platform developer resume.
- `/c-yx/`: C# / WPF upper-computer developer resume.

## Main Entry Points

- `index.html`: Browser entry, top navigation, theme toggle, script loading order, and default root title.
- `src/resume-data.js`: Structured resume data. Uses `shared` for common identity/contact/experience and `resumes.flutter` / `resumes.csharp` for role-specific content.
- `src/app.js`: Plain browser JavaScript renderer. Chooses the active resume from `window.__RESUME_KEY__` or the current path, then renders hero, evidence, skills, projects, and contact.
- `src/styles.css`: Responsive layout, role accent colors, theme variables, resume sections, evidence blocks, project timeline, and mobile safeguards.
- `scripts/build-static.mjs`: Generates `docs/index.html`, `docs/flutter-yx/index.html`, `docs/c-yx/index.html`, shared `docs/src/`, shared `docs/img/`, and preserves `docs/ai/`.
- `server.mjs`: Local static server. Serves built files from `docs/` first, falls back to project root, and maps directory URLs like `/flutter-yx/` to `index.html`.
- `netlify.toml`: Netlify build command and publish directory.

## Key Directories

- `src/`: Source SPA files. Edit these first for content and UI changes.
- `docs/`: Generated static deploy output. `npm run build` overwrites generated files but preserves `docs/ai/`.
- `docs/ai/`: Project memory files. Keep compact; build and tests should preserve this directory.
- `img/`: Local image assets, including `avator.png`.
- `test/`: Node test suite for script loading, role data, build output, deployment paths, layout safeguards, and legacy Mintlify publishing assumptions.
- `.agent/design-logs/`: Persistent design logs and research index.
- `memory-bank/`: Task progress records for future Codex sessions.
- `mintlify-docs/`: Separate Mintlify documentation content from an older deployment path.
- `mintlify-site/`: Generated Mintlify output; do not edit by hand.
- `.deploy-gh-pages/`: Temporary deploy worktree; do not edit by hand.
- `.reasonix/`: Local app metadata; do not include in feature commits unless explicitly requested.
- `node_modules/`: Installed dependencies; do not edit.

## Common Task Routes

- Change resume content: edit `src/resume-data.js`, then run `npm test` and `npm run build`.
- Change page layout or interactions: edit `src/app.js` and `src/styles.css`, then update `test/resume-page.test.mjs` when visible structure changes.
- Change role routing or static paths: edit `src/app.js`, `scripts/build-static.mjs`, `server.mjs`, and tests together.
- Change deploy output: edit source files and `scripts/build-static.mjs`; regenerate `docs/` with `npm run build`.
- Add Netlify routing or aliases: check `netlify.toml`, generated `docs/*/index.html`, and build output tests first.
- Update project memory: edit `docs/ai/*.md`; verify `npm test` still preserves the directory.

## Known Commands

- Install dependencies: `npm install`
- Local server: `npm run serve`
- Test: `npm test`
- Static build: `npm run build`
- Mintlify build: `npm run build:mintlify`
- Static/Mintlify branch publish: `npm run publish:static` or `npm run publish:mintlify`

## External Services

- Netlify: `netlify.toml` runs `npm run build` and publishes `docs`.
- GitHub Pages / gh-pages: older static branch publisher exists in `scripts/publish-static-branch.mjs`.
- Unsplash: project images are remote URLs in `src/resume-data.js`.

## Current Notes

- Project root has no local `AGENTS.md`; workspace-level rules apply.
- `docs/` is both deploy output and the location required by workspace memory rules for `docs/ai`. Build and test cleanup preserve `docs/ai` to avoid losing project memory.
- Root `/` defaults to the Flutter resume through `defaultResumeKey`; the intended public links are `/flutter-yx/` and `/c-yx/`.
- Public resume pages currently expose phone, email, age, household registration, and education because the existing resume data includes them. Reconfirm privacy scope before wider deployment.
