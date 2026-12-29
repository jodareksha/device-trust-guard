# Server verification and durable execution

## State

Keep account-scoped bindings with status, public keys, assurance per key, profile, generation and revocation time. Store a durable operation keyed by account and transaction ID with immutable business digest, status, approval expiry and result reference. Restrict status reads to the authorized principal.

## Request order

1. Authenticate, rate-limit and authorize the requested resource. Resolve the tier and required profile from server policy. For user-approved operations accept the challenge request only after review and confirmation. Issue a random single-use challenge bound to account, session, binding generation, intended operation, digest, purpose and server expiry.
2. On submission validate input bounds, active binding, signed scope, server time and profile. Verify all required signatures and mandatory platform evidence before consuming the challenge. Never lock a device based on an unverified identifier.
3. Atomically compare the complete challenge record and consume it only on a match. Prefer a conditional database update within the operation transaction. With Redis, use GETDEL only for a fully scoped immutable presence marker. Use an atomic conditional operation for stored values. Reject missing, reused or expired challenges.
4. Reserve the operation with a unique database constraint. Reject a conflicting digest. On matching duplicates return authorized status without executing again. A replayed nonce is invalid even if a separate status lookup is allowed.
5. Evaluate risk. Persist denied or pending outcomes without executing. A pending approval needs its own fresh scoped challenge. Check expiry, unchanged intent and current permissions again before committing.
6. Serialize the final state transition. Commit local effects and completion together. For external effects persist an outbox entry with a stable provider idempotency key. Reconcile ambiguous responses before retrying. If the provider lacks deduplication, hold uncertain outcomes for reconciliation.

## Recovery

After a lost response, query status first. If Redis consumed a nonce before a database crash and no record exists, repeat verification with a fresh challenge and the same operation ID. Never infer success from a consumed nonce. Keep deduplication records through the full retry and reconciliation window.

Source — [Redis GETDEL](https://redis.io/docs/latest/commands/getdel/)

## Sensitive data and stolen sessions

Use a reviewed OAuth sender-constrained token implementation such as [DPoP, RFC 9449](https://www.rfc-editor.org/rfc/rfc9449.html). Bind access and eligible refresh tokens to the registered session key. Validate issuer, audience, expiry, scope, subject, ownership and revocation. At protected resources verify the proof signature, key thumbprint against token binding, method, target URI, access token hash, freshness, proof ID replay cache and any required server nonce. Never accept a bearer downgrade. Rotate or revoke sessions on binding changes.

Where sender constraint is unavailable require independent fresh proof scoped to the resource and action before disclosure. A copied bearer token alone cannot obtain this proof. DPoP does not authorize transaction contents. Keep payment approval separate.

## Abuse handling

No automatic device quarantine. Apply bounded, expiring throttles per authenticated session and route, with separate source limits before authentication. Document window, threshold, retry delay and owner per deployment. Do not count user cancellation, unavailable sensors or provider outages. Provide an accessible retry and investigate sustained abuse separately.
