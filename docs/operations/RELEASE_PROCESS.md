# Release process

## Before release
- Confirm required CI checks are green.
- Review dependency and licence changes.
- Verify runtime configuration and permissions.
- Confirm version, changelog, and known limitations.
- Ensure signing credentials are managed outside the repository.

## Build and verification
- Produce release artifacts in a controlled environment.
- Record artifact checksums and build metadata.
- Install on a clean device and test upgrade from the previous supported version.
- Verify playback, downloads, lyrics, and voice features on supported devices.

## Publication
Publish only after release approval and completion of the verification checklist. Retain the source commit, build logs, checksums, and release notes.
