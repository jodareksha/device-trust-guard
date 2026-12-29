# Implementation review

Record pass, fail, skipped or inapplicable with evidence and owner. Explain gaps.

- [ ] Map each endpoint to its server tier and required assurance.
- [ ] Verify enrollment, proof of possession, rotation, revocation and independent recovery.
- [ ] Document signed fields, provider support and approved profiles.
- [ ] Separate stable operation identity from single-use challenges.
- [ ] Implement pending, cancelled, expired, denied and completed states with atomic transitions.
- [ ] Review bridge boundaries, log redaction, retention and accessible alternatives.
- [ ] Confirm optional experiments are disabled by default.
- [ ] Classify sensitive reads and define session proof, attestation freshness and approval-key policy.
- [ ] Assign owners for second-device enrollment, the waiting period, pending expiry and assisted verification.
