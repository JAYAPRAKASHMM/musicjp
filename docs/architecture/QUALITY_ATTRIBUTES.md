# Quality attributes

## Reliability
- Handle network timeouts, provider failures, unavailable media, permission denial, and interrupted playback explicitly.
- Use bounded retries only for transient operations.
- Make cancellation and resource cleanup part of each asynchronous API contract.

## Performance
- Measure cold start, search latency, playback start latency, memory use, and voice-runtime overhead.
- Avoid blocking the UI thread.
- Profile representative low- and mid-range Android devices before optimisation.

## Security and privacy
- Keep credentials and signing material out of source control.
- Validate and constrain server-side URLs and provider inputs.
- Request microphone and media permissions only when needed.
- Document audio processing and data flows.

## Maintainability
- Type public boundaries.
- Keep feature modules cohesive.
- Use adapters for external providers and native capabilities.
- Require tests and documentation for behaviour changes.

## Compatibility
- Record supported Android versions and device requirements after inspecting V1 and choosing the V2 baseline.
- Test web and Android paths independently where behaviour differs.
