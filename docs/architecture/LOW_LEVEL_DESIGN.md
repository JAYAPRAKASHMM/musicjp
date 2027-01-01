# Low-level design baseline

This document describes proposed boundaries, not a completed implementation specification. Update it after the V1 source audit.

## Mobile feature boundaries
- `player`: playback lifecycle, current track, seek, repeat/shuffle, and player events.
- `queue`: ordered playback items and navigation policy.
- `search`: query lifecycle, result mapping, and provider-independent models.
- `library`: local media indexing and library queries.
- `downloads`: download requests, progress, completion, and persistence.
- `lyrics`: provider aggregation, parsing, and synchronisation.
- `voice`: command interpretation, wake-word lifecycle, and player intents.

## API boundaries
- `search`: query validation and provider search adapters.
- `streaming`: source resolution and stream metadata.
- `downloads`: server-side download orchestration only where required.
- `lyrics`: provider selection, normalisation, and caching.

## Cross-cutting contracts
Define typed identifiers, structured errors, cancellation semantics, timeouts, logging redaction, and versioned API payloads before feature implementation.
