# Contributing

## Workflow
1. Open or reference an issue describing the problem or feature.
2. Create a focused branch from `main`.
3. Make the smallest coherent change.
4. Add or update tests and documentation.
5. Run the relevant checks locally.
6. Open a pull request using the repository template.

## Engineering expectations
- Follow existing conventions; do not introduce a framework without an ADR.
- Keep provider and platform-specific code behind interfaces.
- Avoid unrelated refactors in feature pull requests.
- Never commit secrets, personal tokens, signing keys, generated model binaries, or local configuration.
- Describe test commands and results accurately in pull requests.

## Pull requests
PRs should explain motivation, scope, behaviour changes, tests, platform coverage, risks, and follow-up work. Device-only verification must identify the device or emulator and Android version.
