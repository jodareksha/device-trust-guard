# iOS implementation

Use Swift and SecureEnclave.P256.Signing where supported. Protect key references with appropriate Keychain access controls. Choose biometric enrollment invalidation deliberately and provide recovery. Distinguish cancellation, locked Keychain and missing credentials.

Use DCAppAttestService separately for app evidence. Check availability, register the attested key and verify assertions on the server against a fresh request digest. Coordinate concurrent assertions and protect counter updates. Never substitute an assertion for a required transaction signature.

Check provider capabilities independently for additional algorithms. Test device restore, app reinstall, VoiceOver, Switch Control, scene transitions and expired approval.

[Secure Enclave P-256](https://developer.apple.com/documentation/cryptokit/secureenclave/p256/signing)

## Per-operation approval

For a dedicated Secure Enclave key evaluate SecAccessControl with privateKeyUsage and userPresence under a device-only passcode-required accessibility class. Use a fresh LAContext per reviewed action, disable allowable biometric reuse and invalidate the context afterward. Exercise signing itself under access control. Test consecutive approvals on unlocked devices. Never relay a standalone local authentication Boolean as proof. If fresh enforcement cannot be established, hold the action. Verify a separate App Attest assertion for the challenge and intent.

## Tier 3 transaction evidence

Use the exact JCS envelope bytes, including the single-use challenge, as App Attest client data. Pass the raw 32-byte SHA-256 of those bytes as clientDataHash to [generateAssertion](https://developer.apple.com/documentation/devicecheck/dcappattestservice/generateassertion(_:clientdatahash:completionhandler:)). Do not pass hex or Base64 text. Send the assertion separately.

The server recomputes clientDataHash from the received envelope bytes, then follows [Apple's assertion checks](https://developer.apple.com/documentation/devicecheck/validating-apps-that-connect-to-your-server): nonce as SHA-256 of authenticatorData followed by clientDataHash, signature with the attested key, App ID hash, strictly increasing counter and matching challenge. Update the counter atomically. Reject mismatches. Never reuse an assertion.

[Apple access control flags](https://developer.apple.com/documentation/security/secaccesscontrolcreateflags)

## Residual risk decision

App Attest and the approval signature cannot prove a fresh biometric or passcode prompt appeared. A compromised client could misrepresent what was reviewed. Require documented risk acceptance per transaction class with owner, limits, monitoring and review date. Otherwise require additional independent approval on a separately enrolled trusted device displaying the same intent and signing a distinct single-use server challenge bound to that intent. Hold if unavailable. Never waive local approval or App Attest.

Current decision: no risk acceptance is recorded. Require approval under references/second-device-approval.md or hold every iOS Tier 3 operation. Adding or replacing a trusted device follows the enrollment rule in that file instead.
