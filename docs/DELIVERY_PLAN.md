# MusicJP V2 delivery plan

## Guiding approach
Build a maintainable modular monolith and preserve V1 behaviour deliberately. Do not perform a large, unverified rewrite. Each phase should produce reviewable changes, tests, and documented decisions.

## Phases
1. **Baseline and audit** — inspect V1 source, runtime paths, native plugins, dependencies, permissions, and user-visible behaviour. Maintain a feature parity checklist.
2. **Architecture and contracts** — define domain models, API contracts, error semantics, platform interfaces, module boundaries, and architecture decision records.
3. **Engineering foundation** — establish TypeScript, workspace layout, formatting, linting, unit tests, environment validation, logging, and CI.
4. **Backend slices** — implement health/configuration, search, stream resolution, downloads, and lyrics behind provider adapters with tests.
5. **Android foundation** — establish Capacitor integration, permission handling, local media access, DownloadManager integration, audio focus, and media session behaviour.
6. **Frontend slices** — implement app shell, search, player and queue, local library, downloads, lyrics, voice, and settings.
7. **Voice runtime** — integrate and harden wake-word and command recognition, lifecycle handling, and resource cleanup.
8. **Parity and hardening** — run integration tests, device tests, performance profiling, security and licence review, and regression checks.
9. **Release candidate** — produce signed release artifacts through a documented process, verify checksums, and test installation and upgrade paths.

## Engineering gates
- No feature is marked complete without acceptance criteria and tests.
- No claim of Android device verification without a real device or emulator run.
- No merge with failing required checks.
- Keep secrets, signing keys, and model binaries out of Git.
- Record known limitations and platform-specific differences.
- Prefer small pull requests with a single concern.

## Current implementation checkpoint\n\nThe first foundation slice is on branch `feature/v2-foundation`: npm workspaces, strict TypeScript configuration, shared track/error contracts, a minimal API health endpoint, structured 404 response, initial unit tests, and GitHub Actions quality workflow. This is not feature parity and has not yet been verified by a completed CI run.\n\n## Immediate next work
Complete the V1 source audit before committing to detailed implementation choices. The current repository bootstrap is documentation-only and is not an installable app.
