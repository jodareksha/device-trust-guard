# Threat model and residual risks

Assume an adversary can inspect the app, control client fields and automate genuine devices. Model the impact on each asset before adding defenses.

| Threat | Control | Residual risk to test |
| --- | --- | --- |
| Replayed or substituted requests | Signed scope, fresh challenges, durable operation IDs | Concurrent retries and external side effects |
| Stolen session or device | Key-use checks, revocation, independent recovery | An unlocked device can still approve actions |
| Overlay or remote assistance | Guard confirmation and offer accessible review | User may be deceived on a genuine device |
| Repackaging or instrumentation | Platform evidence and optional hardening | Client observations may be forged |
| Account farms | Server velocity limits and corroborated evidence | Shared networks and families resemble automation |
| Transport interception | Platform TLS, minimal responses, per-object authorization | An authorized endpoint can read its responses |
| Configuration compromise | Scoped signatures, expiry and audit | A valid signer may publish a bad policy |

For every proposed control record the owner, observable failure, safe recovery and metric for harm to legitimate users. Never promise that obfuscation stops automation.
