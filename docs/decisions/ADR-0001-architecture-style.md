# ADR-0001: Modular monolith

- **Status:** Proposed; validate after V1 audit.
- **Context:** The product has mobile, API, provider, and native-platform concerns. Independent microservices would add deployment and operational complexity before scale or team boundaries justify them.
- **Decision:** Organise the system as a modular monolith with explicit domain, platform, and provider boundaries.
- **Consequences:** Modules remain independently testable; boundaries must be enforced by imports and contracts. Split services only when a measurable requirement justifies it.
