# MusicJP

A clean-room, behaviour-preserving rebuild of MusicJP.

> **Status:** V2 engineering foundation in progress. A typed API skeleton and shared contracts are now present; the full music player is not yet implemented.

## Product goals
- Android-first music player with online discovery and playback.
- Reliable offline local-library playback and downloads.
- Synchronized lyrics when timestamped lyrics are available.
- Voice commands and optional hands-free wake-word operation.
- Maintainable code with documented contracts, tests, and release discipline.

## Current status
See the [delivery plan](docs/DELIVERY_PLAN.md), [V1 feature inventory](docs/product/V1_FEATURE_INVENTORY.md), and [system overview](docs/architecture/SYSTEM_OVERVIEW.md).

## Development principles
- Preserve [V1](https://github.com/JAYAPRAKASHMM/music_app) as the behavioural reference; do not modify it as part of V2.
- Implement one vertical feature slice at a time.
- Every behaviour change includes tests and documentation.
- Keep provider-specific code behind adapters.
- Profile before performance optimisation.
- Do not commit credentials, model binaries, signing keys, or local machine configuration.

## Planned stack
Capacitor 8, TypeScript frontend, Node.js/TypeScript API, and Java Android integration initially. Final decisions are recorded in `docs/decisions/`.

## Repository status
This bootstrap is a planning and governance baseline. Runtime packages, dependency versions, lockfiles, and build pipelines will be added in implementation changes after the architecture decisions and V1 audit are validated.
