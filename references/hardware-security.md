# Hardware assurance and platform evidence

Record requested and verified protection separately for every key. An OS version, provider label or successful signature alone cannot establish hardware residency.

## Android

Prefer StrongBox where required and supported. Allow a TEE only if the server accepts that assurance. Verify key attestation off-device against current trusted roots, certificate status, challenge, public key, security level and applicable app identity and boot policy. Maintain trusted root rotation and freshness limits for revocation data.

## Apple

Keep App Attest evidence separate from the transaction key. Bind a digest of the enrollment transcript including the transaction public key to app evidence and independently verify possession. This association alone does not certify hardware storage of another key. Follow Apple's validation and assertion-counter rules.

## Failure handling

Distinguish unsupported, temporarily unavailable, stale and invalid evidence. For mandatory evidence pause or offer an approved equivalent. For optional outages report UNKNOWN. Never convert a provider outage into mass revocation.

[Android attestation](https://developer.android.com/privacy-and-security/security-key-attestation) · [Apple validation](https://developer.apple.com/documentation/devicecheck/validating-apps-that-connect-to-your-server)

## Tier 3 decision table

| Server result | Response |
| --- | --- |
| Verified, current and bound to this request | Continue to independent user approval and authorization checks |
| Unsupported, unknown, missing or stale | Hold Tier 3. Allow only separately authorized lower-risk operations within reduced server limits |
| Provider outage | Preserve pending status, give retry guidance and recheck freshness on return |
| Invalid, replayed or revoked | Reject the request and record a reason code |

Define accepted providers, freshness, app identity, environment, assurance and limits in server policy. Verify enrollment evidence separately from fresh operation evidence. Bind the latter to the server challenge and canonical intent digest through the provider's supported mechanism. Reject substitution across sessions or operations. Client flags cannot establish eligibility. Do not split a restricted operation into smaller ones. Enforce aggregate limits atomically.

Require a dedicated per-use approval key for every Tier 3 intent. Verify the enrolled public key and required key policy wherever remotely verifiable. A valid signature alone cannot attest to a biometric prompt. If policy requires proof the platform cannot provide, require independent server-verifiable approval meeting that policy or hold the action.
