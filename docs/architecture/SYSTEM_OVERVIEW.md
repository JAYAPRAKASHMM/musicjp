# System overview

## Architectural direction
Use a modular monolith with explicit boundaries. Keep the Android client and API deployable as separate runtime components where required, while sharing stable contracts and domain types through a small package.

## Proposed logical components
- **Mobile application:** presentation, feature orchestration, player state, local library, downloads, lyrics, and voice user experience.
- **Platform adapters:** Android media access, DownloadManager, audio focus/media session, microphone permissions, and native voice runtime.
- **API:** request validation, search, stream resolution, download orchestration where applicable, lyrics aggregation, caching, and operational controls.
- **Provider adapters:** YouTube/search and stream providers, lyrics providers, and speech/ML runtimes.
- **Shared contracts:** request/response schemas, domain identifiers, and typed error contracts.

## Dependency direction
Feature modules depend on domain contracts and interfaces. Platform and provider implementations depend inward on those contracts. UI code must not call provider SDKs directly.

## Runtime boundaries
The web and Android execution paths differ. Preserve those distinctions behind interfaces instead of forcing all behaviours through one implementation. Validate the actual V1 call graph during the source audit before finalising boundaries.

## Non-goals
- No microservices without demonstrated operational need.
- No premature database or state-management framework.
- No unverified replacement of audio extraction or speech engines.
