# ADR-0002: TypeScript and native Java baseline

- **Status:** Proposed; validate against the V1 audit and toolchain.
- **Context:** TypeScript can improve safety across the web client and Node API. Existing Android integration is Java.
- **Decision:** Use TypeScript for new client/API code and retain Java for Android native integration initially.
- **Consequences:** Native bridge contracts require explicit types and tests. A Kotlin migration is not assumed; reconsider only with concrete benefits and migration cost.
