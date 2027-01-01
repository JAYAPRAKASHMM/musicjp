# V1 implementation audit (initial source inspection)

Date: 2027-01-01
Reference repository: `JAYAPRAKASHMM/music_app`, default branch `main`

## Scope and confidence

This is an evidence-based initial audit of the V1 source tree and the key files inspected so far. It is not a complete line-by-line audit and does not certify V1 runtime behaviour. V1 contains 163 tree entries, including source, tests, Android project files, assets, and CI workflow.

## Existing product capabilities identified

| Area | V1 implementation evidence | V2 port requirement |
|---|---|---|
| Android shell | Capacitor Android app; `MainActivity` registers local backend, voice control, and permission plugins | Preserve native bridge capabilities and lifecycle |
| Online search | Express search route and YouTube Data API service | Provider adapter, server-side credentials, validation, tests |
| Streaming | Express stream route; yt-dlp/FFmpeg pipeline and concurrency limiter | Cancellation-safe streaming, bounded concurrency, integration tests |
| Android extraction | NewPipeExtractor in `LocalBackendPlugin` | Native resolver adapter, compatibility tests |
| Downloads | Android DownloadManager and server streaming path | Track download state, safe filenames, duplicate/error handling |
| Local library | Android media/download scanning in LocalBackendPlugin | MediaStore-based discovery and permission handling |
| Lyrics | LRCLIB provider, optional Musixmatch service, LRC parsing and active-line tracking | Provider contract, match scoring, sync tests and cancellation |
| Voice commands | JS parser/session; Vosk recognition; Sherpa-ONNX keyword spotting in foreground service | Preserve offline flow, model integrity, explicit lifecycle/error states |
| Playback/UI | HTML audio player, queue, recent/trending state and localStorage in client assets | Modular player state and Android background playback verification |
| CI | Android workflow and Gradle project | Reproducible Android CI, unit tests, lint, APK artifact |

## Important source observations

- The frontend is a vanilla JavaScript application with a large central `client/assets/app.js`; lyrics and voice command logic are separate modules.
- The API is a CommonJS Express application with route and service separation.
- Native Android responsibilities are concentrated in Capacitor Java plugins and a foreground voice service.
- The lyrics provider performs candidate title normalisation and scoring, supports plain and synced lyrics, and the UI updates the active LRC line on playback time updates and seeks.
- Voice command parsing supports local random playback, online search, stop, pause, resume, next, and previous. The Android service integrates Sherpa-ONNX KWS and Vosk.
- The Android local backend plugin handles NewPipe stream resolution, DownloadManager downloads, and local saved-song discovery.

## Security finding requiring owner action

V1's public client-side configuration file contains a YouTube API credential. Because the repository is public and the value is shipped to clients, treat it as exposed. Rotate/revoke that credential in Google Cloud and apply API restrictions. V2 must read provider credentials only on the server from environment/secret storage; never put secrets in frontend assets, Android resources, or committed config.

The V1 repository has not been modified by this audit.

## Porting and verification gates

1. Port shared contracts and provider boundaries before feature modules.
2. Port API search and streaming with mocked provider tests, cancellation tests, and bounded resource tests.
3. Port lyrics provider and LRC timing with fixture-based tests.
4. Port Android native plugins only after checking current Capacitor and dependency APIs.
5. Port downloads and local media with Android permission/API-level tests.
6. Port player/queue with deterministic state tests and physical-device audio focus/background tests.
7. Port Sherpa-ONNX/Vosk with model checksum/asset validation, permission denial, service restart, notification stop, and OEM battery behaviour tests.
8. Run Node CI, Android Gradle unit tests/lint/build, install APK on a physical Android device, and verify real network/audio/microphone flows.

## Not yet verified

- No full V1 test suite has been run in this audit.
- No V2 Android project or APK has been built yet.
- No live YouTube search/stream or physical-device audio/microphone test has been performed.
- The precise current compatibility of V1 native dependencies with a fresh V2 Android scaffold remains to be checked before copying code.
