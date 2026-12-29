# Release decision

Record pass, fail, skipped or inapplicable with evidence and owner. Explain gaps.

- [ ] Record supported versions, physical-device coverage and unresolved risks.
- [ ] Verify signed manifest and symbolicate a controlled crash for each shipped variant.
- [ ] Test older clients with the new backend before raising profile requirements.
- [ ] Check recovery after provider outage, restore and biometric changes.
- [ ] Reject expired, replayed, unsigned and wrong-scope policies. Roll back one optional rule in isolation.
- [ ] Compare battery, crash rate, latency, fraud outcomes and accessible completion against baseline.
- [ ] Assign rollout owner, stop criteria and recovery contact. Keep unvalidated features observation-only.
- [ ] Record observed cart latency and prompt counts. Verify provider outage handling and reduced limits.
- [ ] Compare expected Tier 3 volume with the current [Play Integrity quota](https://developer.android.com/google/play/integrity/setup). Request an increase before rollout if needed.
- [ ] Record the iOS risk decision with owner, limit and review date, or confirm second-device approval works.
