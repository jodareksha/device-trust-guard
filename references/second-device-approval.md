# Second-device approval

Use when policy requires approval that is independent of the device starting the operation. This is the current iOS Tier 3 default. The approving device may run iOS or Android.

## Enroll

1. Require approval on the existing device plus identity verification independent of both phones and of the current session. A password, SMS code or push to the existing phone is not independent.
2. Enroll the new device as its own binding under device-binding.md, with its own keys and platform evidence. Never copy keys between devices.
3. Notify the owner on every existing channel. Hold the new device's approval rights for a waiting period, 24 hours by default, and let the owner cancel. This is a project default, not a platform rule.

Adding or replacing a trusted device never requires second-device approval, because a user with one device could then never enroll another. The independent identity verification replaces it and cannot be skipped.

## Approve

1. The first device completes review, OS authentication and platform evidence. The server verifies it, stores the operation as pending and commits nothing.
2. Notify the second device without amounts or recipient. The user opens the app and loads the operation from the server.
3. Show the same details and a clear reject option. After confirmation issue a new challenge scoped to the second binding.
4. Sign a v1 envelope with the same operation and bodySha256, action `transfer-approval`, and the second device's own binding, generation, keyId, session and challenge. Require its own OS authentication and platform evidence.
5. Commit only when both approvals are valid, come from different active bindings, and match one unchanged operation. Recheck permissions, limits and both bindings inside the commit transaction. Reject one envelope type presented as the other.

Expire pending operations after 15 minutes by default. Keep the draft and never commit on timeout. Limit repeated approval prompts. Treat a rejection as final for that operation and offer a way to report it.

## Revoke, lose or replace

Let any active device or verified support revoke a device immediately. Cancel its pending approvals and sessions. Revocation never lowers the approval requirement. If either device is lost, hold affected operations until a replacement is enrolled or assisted verification succeeds.

## One device only

Hold the operation and offer assisted verification. It replaces only the second device. The first device must still complete its own approval and platform evidence. Trained staff verify identity through a channel that does not depend on the phone, then approve one operation bound to its operation ID and body digest. Make the approval single-use, expiring and audited. Staff cannot edit the details or approve their own operations. If the service is unavailable, keep holding.

## Residual risk

The server can verify two bindings and two sets of evidence. It cannot prove that two people or two physical phones were involved, or that the user read both screens. Do not collect hardware identifiers to close this gap.
