# V1 source audit checklist

## Repository and build
- [ ] Record branch and commit baseline.
- [ ] Inspect package manifests, lockfiles, scripts, build and release workflows.
- [ ] Identify runtime configuration and secrets handling.
- [ ] Identify supported Node, Java, Android, and Capacitor versions.

## Client
- [ ] Trace app bootstrap and routing/navigation.
- [ ] Trace search, player, queue, library, downloads, lyrics, and voice flows.
- [ ] Record state ownership and persistence.
- [ ] Identify UI lifecycle and error handling.

## API
- [ ] Trace every route to service and provider adapter.
- [ ] Record request/response schemas and status codes.
- [ ] Inspect caching, rate limiting, timeouts, and cleanup.
- [ ] Review yt-dlp and FFmpeg invocation and input validation.

## Android
- [ ] Inspect manifest, permissions, services, plugins, and Gradle configuration.
- [ ] Trace local media and DownloadManager flows.
- [ ] Trace audio focus, background playback, and lifecycle behaviour.
- [ ] Trace wake-word and speech-recognition resource ownership.

## Verification
- [ ] Map existing tests to features.
- [ ] Run available tests and builds.
- [ ] Record reproducible defects and platform differences.
- [ ] Convert verified behaviour into acceptance criteria.
