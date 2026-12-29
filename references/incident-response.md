# Scoped rollback and incident response

1. Record affected builds, OS range, symptom, rule ID and baseline failure rate. Distinguish a telemetry regression from verifier or provider failure.
2. For an optional rule only, publish a signed policy with audience, platform, build range, rule ID, mode, increasing revision, issue time and expiry. Restrict publishers and audit approvals.
3. Verify against provisioned trust anchors. Reject unknown fields that change enforcement, bad signatures, expired or replayed policies and out-of-scope targets. Persist the highest accepted revision. Use a valid cached policy or safe compiled defaults. Keep optional experiments off when uncertain.
4. Move the affected optional rule to observation-only. Confirm that authentication, required factors, signatures, authorization, nonce checks and revocation remain enforced on the server. Mandatory verifier outages require a safe pause or equivalent approved path.
5. Restore gradually with a higher revision. Compare legitimate completion and fraud rates, document impact and add a regression test.
