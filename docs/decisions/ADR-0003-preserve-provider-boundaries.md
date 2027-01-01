# ADR-0003: Preserve provider boundaries

- **Status:** Proposed.
- **Context:** Search, stream extraction, lyrics, and speech recognition depend on external providers or runtimes with distinct failure and lifecycle behaviour.
- **Decision:** Put provider-specific implementations behind narrow interfaces and normalise their results at the boundary.
- **Consequences:** Provider changes should not leak into UI or domain logic. Adapter contracts and fixtures are required. Do not replace existing engines without measured evidence.
