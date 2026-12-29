# Release traceability

Use normal release optimizations first. Evaluate randomized transformations only under ultra. Keep public ABI, serialized data, persistence and protocol fixtures stable. Restrict transformations to supported toolchains and compare with an unmodified baseline.

For each build and architecture archive source revision, toolchain and dependency versions, configuration, transformation inputs needed to reproduce the build, artifact digest, signing identity and symbol identifiers. Restrict archive access and keep signing secrets separate.

Match Android R8 mapping.txt and native debug symbols or Apple dSYMs to the shipped artifact. Symbolicate a controlled crash before rollout. Sign the release manifest, verify provenance, retain prior compatible artifacts and test rollback. A missing optional manifest signal must never bypass verification.
