# Test strategy

## Test levels
1. **Unit:** domain rules, parsers, queue transitions, validation, error mapping, and provider response normalisation.
2. **Contract:** API schemas, native bridge payloads, and provider adapter interfaces.
3. **Integration:** API routes with controlled provider fixtures and temporary storage.
4. **End-to-end:** critical search-to-play, queue, download-to-library, lyrics, and voice flows.
5. **Device:** permissions, background lifecycle, audio focus, media session, local media, and wake-word behaviour on Android.

## Test principles
- Prefer deterministic fixtures over live third-party services.
- Do not require network access for unit tests.
- Test cancellation, timeout, malformed data, and permission denial.
- Keep tests close to the module they protect.
- Report emulator/device coverage separately from CI coverage.

## Release gates
Required checks must pass before merge. Release candidates require documented manual device verification for platform-dependent features.
