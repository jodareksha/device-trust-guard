# Security regression tests

Record pass, fail, skipped or inapplicable with evidence and owner. Explain gaps.

- [ ] Compare canonical bytes and signature verification across Android, iOS, both bridges and backend.
- [ ] Reject changed recipient, amount, audience, binding, query, profile and expired challenges.
- [ ] Verify invalid signatures leave a valid nonce usable. Reject replay and incomplete hybrid signatures.
- [ ] Run concurrent submissions with distinct valid challenges for the same operation. Confirm one business effect.
- [ ] Simulate failure after nonce consumption, provider timeout and lost response. Reconcile before retry.
- [ ] Revoke a key during pending approval. Confirm no commit.
- [ ] Simulate missing optional evidence and mandatory provider outage separately.
- [ ] Confirm decoy events never corrupt state. Verify rollback cannot suppress mandatory checks.
- [ ] On an unlocked phone require separate authentication for two payments. Cancel the second and verify no effect.
- [ ] Reject missing, stale, replayed or client-declared unsupported evidence for Tier 3.
- [ ] Try a copied bearer token, mismatched proof key and reused proof against a sensitive resource. Require rejection.
- [ ] Run scripts/verify-fixture.mjs, then repeat the v1 fixture on each target, including requestHash, clientDataHash and the negative cases.
- [ ] Verify routine edits do not prompt and changed checkout totals require renewed review.
- [ ] Test missing Google services, swapped requestHash, iOS risk signoff absent and unavailable independent approval.
- [ ] Verify key substitution, Unicode escapes, decomposed accents and expiry at 119, 120 and 121 seconds.
- [ ] On iOS alter the envelope after assertion, send a hex-encoded clientDataHash and repeat an assertion counter. Require rejection.
- [ ] Submit a transfer from a sideloaded Android build. Verify the server holds it unless both PLAY_RECOGNIZED and LICENSED are present.
- [ ] Try to approve twice from one binding, reuse the first envelope as the second approval, and revoke either device before commit. Confirm no effect.
- [ ] With a stolen session, try to add a trusted device. Require independent identity verification, owner notice and the waiting period.
- [ ] On Android 10 or earlier verify that a device credential or timed key cannot approve Tier 3.
- [ ] Expire the Play Integrity token provider before approval. Verify recovery without an automatic submission.
