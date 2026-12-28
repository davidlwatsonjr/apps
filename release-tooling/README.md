# Portfolio release contract v1

Canonical, reusable release engine and reference frontend adapters for the independently deployed app portfolio. Repositories vendor a tested copy of the engine, tests and guidance so a shared service or mutable cross-repository dependency cannot block a production release. Update this reference first for a contract change and propagate tested copies in individual, independently verified PRs.

- `scripts/release.mjs`: Node 24, zero additional dependencies. Prepare a release from the latest semantic tag and independent curated notes, verify an exact deployed manifest, then publish the GitHub Release. API-only services publish after their existing deployment smoke checks.
- `scripts/release-contract.node.mjs`: executable contract tests, including a disposable Git repository and mock GitHub API; run with `node --test release-tooling/scripts/release-contract.node.mjs`.
- `.github/workflows/release-policy.yml`: copy into app repositories as their non-deploying validation workflow; add repo-specific tests separately.
- `release-notes/README.md`: authoring and public roadmap contract.
- `scripts/release-stamp.mjs` and its fixture test: validated Vite production-plan adapter. Copy the declaration for TypeScript configurations.
- `adapters/`: React/Vite and React/MUI reference UI; integrate with each app’s existing running identity, theme, update safety and accessibility.

App-specific deployment workflows remain in their own repositories. Never use package.json version bumps, automate commits to main, publish a GitHub Release for a failed deployment, or expose raw internal issue descriptions. No GitHub access token reaches a browser. State and deployment history are independent per repository.

Track rollout and acceptance in [the portfolio release initiative](https://github.com/davidlwatsonjr/arcade/issues/48). This folder is tooling, not a second copy of project status or release history.

- [Portfolio dialog contract](adapters/MODALS.md): dismissal, visual consistency, safe confirmation and verification.
