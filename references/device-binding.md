# Enrollment, rotation and recovery

1. Authenticate the account independently and authorize adding a device. Require fresh verification for high-impact changes.
2. Issue an expiring single-use enrollment challenge bound to account, session and purpose. Generate provider keys and bind all public keys to the registration transcript.
3. Verify possession and applicable platform evidence on the server. Consume the challenge atomically and register a new binding generation. Notify the owner and expose a way to review and revoke devices.
4. Rotate with proof from the current binding plus proof of possession of replacement keys. Atomically activate the new generation and invalidate superseded approvals, credentials and affected sessions.

Distinguish cancellation, temporary device lock, unavailable provider and permanent key loss. Retry temporary failures without deleting keys. After restore, biometric changes that invalidate a key, or device loss, require independent recovery at policy assurance before re-enrollment. A restored device ID alone grants nothing. For an additional trusted device follow second-device-approval.md. Rate-limit recovery attempts and audit changes without retaining secrets.
