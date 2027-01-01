# V1 feature inventory

This is an initial inventory based on the previously inspected V1 repository documentation, manifests, architecture notes, project context, and file tree. It is not yet a complete source-level audit. Items must be verified against implementation and tested behaviour before being treated as final requirements.

## Confirmed feature areas
- Online music search and metadata retrieval through YouTube-related providers.
- Online audio playback with platform-specific stream resolution.
- Android download flow using the native DownloadManager.
- Web/server download and streaming path using yt-dlp and FFmpeg.
- Local downloaded-audio discovery and playback.
- Recently played and trending data/cache.
- Playback queue with next and previous navigation.
- Lyrics retrieval, with LRCLIB as primary and optional Musixmatch fallback.
- Timestamped LRC lyric synchronisation when timestamps are available.
- Voice commands and wake-word operation.
- Sherpa-ONNX wake-word detection and Vosk command speech recognition.
- Android foreground service and microphone permission lifecycle.

## Platform differences to audit
| Capability | Web path | Android path |
|---|---|---|
| Search | Backend/API path | Native or backend bridge path |
| Playback | Browser audio and server-resolved stream | Android source resolution and native playback integration |
| Downloads | Backend tools and filesystem | Android DownloadManager |
| Lyrics | API/provider path | Verify bridge and UI behaviour |
| Voice | Verify browser capability and limitations | Native service and permission lifecycle |

## Audit requirements
For every feature, record source files, entry points, state ownership, API/native contracts, failure modes, permissions, tests, and observable behaviour. Capture differences rather than assuming the platforms behave identically.
