---
name: mobile-zero-trust-binding
description: Design, implement, audit, and test mobile device binding, transaction signing, replay protection, accessible authorization, and fraud controls for Android, iOS, React Native, Flutter, and their backends. Use for enrollment, key rotation, recovery, attestation, sensitive UI, runtime integrity, or migration to hybrid signatures.
---

# Mobile Zero-Trust Binding

## 1. Activation rules

Apply this skill when a change affects account-to-device trust, session security, sensitive actions, or the server that verifies them. Trace indirect changes through shared networking, storage, build configuration, and native bridges. Skip unrelated layout, styling, and business logic.

When working alongside the ponytail skill, use its smallest-complete-diff principles. Preserve validation, accessibility, error handling, and security tests. For a review, report findings and recommended fixes without editing unless requested.

## 2. Execution levels

Use the explicitly requested level. Default to **full**. Levels guide implementation scope. The server determines required assurance for each operation.

| Level | Scope |
| --- | --- |
| lite | Mandatory Tier 3 attestation and per-use authentication, secure enrollment, key storage, request binding, freshness, revocation, server authorization, and accessible failure handling |
| full | Add policy-based attestation for lower tiers, sensitive UI protection, adaptive risk evaluation, accessible step-up, and secure recovery |
| ultra | Evaluate optional build diversification, decoys, runtime telemetry, touch-to-motion signals, and approved hybrid signatures independently |
| off | Skip this skill for the task. Preserve all existing protections. |

Higher levels include lower levels. Limit changes to the requested flow. Never weaken deployed policy because a lower level was selected. Flag any gap that prevents the requested assurance.

## 3. Core execution principles

- Treat the client as potentially compromised. A signature demonstrates use of a key. It cannot establish that sensor data is accurate or that a person understood the transaction.
- Use the existing platform security APIs and reviewed libraries. Allow Kotlin and Swift to call the operating system directly. Introduce C/C++ only for a documented need.
- Keep private keys within their designated provider. Expose narrow operations to JS and Dart. Never expose private key bytes or unrestricted signing interfaces.
- Keep authorization, fraud scoring, and optional hardening separate. Centralize server policy and share protocol test vectors across implementations.
- Prefer platform TLS validation. If pinning is required, document backup pins, rotation, expiry, outage recovery, and ownership.
- Design for unsupported devices, service outages, assistive technology, and interrupted requests.

## 4. Mandatory execution workflow

1. Inspect affected entry points, callers, server routes, schemas, tests, fixtures, supported OS versions, dependencies, and release configuration.
2. Identify the protected asset, trust boundaries, abuse cases, action tier, and current recovery path. Reuse the project's tier definitions. Otherwise propose Tier 1 for routine reads, Tier 2 for sensitive changes, and Tier 3 for high-impact operations such as transfers or device replacement.
3. Read only the relevant optional guidance in section 6. Verify uncertain platform behavior against current official documentation.
4. Define the server decision, signed fields, failure behavior, compatibility plan, and acceptance tests before editing.
5. Implement the smallest complete change. Reuse existing helpers and avoid unrelated migrations. When only one side is available, document the missing contract and limit claims accordingly.
6. Run the relevant checks in section 8 and report remaining gaps.

## 5. End-to-end execution pipeline

### Establish and maintain the binding

Authenticate the account before enrollment. Issue a short-lived, single-use server challenge scoped to enrollment. Generate the device key through the platform provider and prove possession against that challenge. Verify available attestation on the server using the relevant platform trust policy. Record the account, binding ID, public key, key version, assurance, and lifecycle state.

Require independent verification for replacement after key loss. Rotate keys through an authenticated flow, invalidate superseded credentials and affected sessions, notify the owner, and audit recovery. Prevent restored app data from silently reactivating an old binding.

### Mandatory server policy at every execution level

- For each Tier 3 operation require current server-verified platform evidence and a fresh, transaction-specific use of an authentication-gated approval key after review. Require strong biometrics or the OS device credential for that use. An unlocked screen, session authentication or a client success Boolean is insufficient. Never collect a device PIN. Apply the same rule to retries that require new approval.
- Establish attestation requirements on the server. A client claiming unsupported cannot waive them. Offer lower-risk services within server limits when evidence is unavailable. Hold Tier 3 until requirements are met. Route lost-device recovery to independent identity verification and enrollment on a qualifying device.
- For sensitive reads require object authorization plus sender-constrained access or fresh, scoped proof. Reject bearer-only access. Separate background request keys from approval keys.
- Treat reversible cart edits without external effects as routine. Reprice and reauthorize at checkout. Escalate reservations and financial commitments according to impact.
- Consult references/architecture.md and references/hardware-security.md for high-impact flows, references/backend-verification.md for token handling and references/cryptographic-agility.md for the shared fixture.

### 5.1 Protect sensitive UI

Display the exact operation, recipient, amount, currency, and other material details before confirmation. Require fresh confirmation after a material change.

- On Android, evaluate FLAG_SECURE for sensitive windows. Filter obscured touches on critical controls and handle partial obscuration separately. Reject an unsafe input event, explain how to retry, and preserve an accessible confirmation path.
- On iOS, apply supported capture-state and app-switcher privacy controls. Document limitations. Avoid promising universal screenshot prevention.
- On React Native and Flutter, enforce window protections in the host platform and restore them correctly on navigation, backgrounding, and cancellation.
- Treat display and app-access risk indications as context. Never infer remote control solely from a virtual display or an enabled accessibility service.

### 5.2 Evaluate optional interaction signals

Under ultra, evaluate short, local touch-to-motion summaries only when justified. Discard raw samples after aggregation. Avoid continuous monitoring. Do not collect accessibility service inventories.

Use NORMAL, SUSPICIOUS, or UNKNOWN with a versioned definition. Missing sensors, non-touch input, and unavailable observations are UNKNOWN. A stationary device is ordinary use. Never assign a penalty solely for absent motion. Include only necessary summaries in the signed request. Start in observation-only mode and measure incremental benefit before enforcement.

### 5.3 Evaluate runtime integrity and release hardening

Prefer supported platform integrity signals. Under ultra, assess native runtime application self-protection (RASP), polymorphic builds, and isolated honeypot decoys independently. Keep decoys outside real authorization and secret handling. Treat unexpected invocation as telemetry. Never poison state, corrupt data, or crash the app as a response.

Archive the build ID, source revision, toolchain, protected build configuration, R8 mapping.txt, native debug symbols, and matching dSYMs as applicable. Verify symbolication for each release variant. Measure launch time, battery use, binary size, and crash rate.

### 5.4 Sign the intended operation

Let the user review without a time limit. After they confirm, obtain a fresh server challenge immediately before the OS authentication prompt. Use a documented canonical encoding with shared test vectors. Bind the protocol version, audience, account/session context, binding and key IDs, action, transaction ID, material parameters or their digest, challenge, expiry, and applicable policy version. Reject ambiguous encodings. Use exact monetary units.

- v1:ecdsa-p256 — use the approved P-256 profile. Check Android Keystore security level and StrongBox availability or iOS Secure Enclave capability. Record verified assurance separately from client claims.
- v2:hybrid-ecdsa-mldsa65 — enable only with an approved interoperable profile, reviewed providers, registered keys, and server support. Require both signatures over the same canonical transaction under the profile. Track each key's protection separately. Never assume hardware support for ML-DSA-65.

The server sets the minimum accepted profile. If unavailable, offer an approved alternative or pause the operation. Never silently downgrade or invent a custom cryptographic scheme.

### 5.5 Verify on the backend

1. Authenticate the session. Validate schema, audience, operation, ownership, active binding, accepted profile, and key status.
2. Reconstruct the intended transaction from authoritative data. Verify all required signatures and applicable attestation evidence. For Android key attestation, validate the certificate chain and official revocation status during verification.
3. Check challenge scope and expiry using server time. Use client monotonic time only for local elapsed intervals.
4. Verify and atomically consume the scoped challenge once. Redis GETDEL can consume a correctly scoped token. Use atomic compare-and-consume when stored values must match. Prevent invalid requests from consuming someone else's challenge.
5. Persist transaction identity and request digest. Make the business operation idempotent under retries, concurrent requests, and crashes. Redis nonce consumption alone cannot guarantee exactly-once execution.
6. Apply authorization before committing any effect. Recheck mutable permissions and limits at commit. Return an existing result only to an authorized caller with matching transaction details.

### 5.6 Decide and enforce

Reject invalid signatures, replay, revoked bindings, altered details, and unauthorized actions regardless of risk score. Pause when mandatory evidence cannot be verified. Distinguish temporary failure from confirmed fraud.

For valid requests, evaluate independent, calibrated evidence. Avoid counting correlated signals twice. If using a 0–100 score, define thresholds per action tier using observed outcomes. Keep unvalidated thresholds in monitoring mode.

| Decision | Required behavior |
| --- | --- |
| Allow | Commit only the authorized operation and record its outcome. |
| Accessible step-up | Hold the operation. Offer an accessible approved factor, bind success to the same transaction, issue fresh challenges as needed, and recheck authorization. |
| Deny transaction | Prevent the effect, give a safe explanation and recovery route, and record a minimal reason code. |

Expire pending approvals. Cancellation, timeout, or changed details must never execute the pending action.

## 6. Progressive disclosure routing

Start with this file. Resolve optional paths relative to its directory. Read only files needed for the task. If absent, use this workflow, project contracts, and verified platform guidance. Identify any unresolved requirement.

| Task | Optional files |
| --- | --- |
| Architecture or audit | references/architecture.md, references/threat-model.md |
| Sensitive screens | references/ui-protection.md, references/accessibility.md |
| Interaction signals | references/interaction-signals.md, references/privacy.md |
| Runtime and builds | references/runtime-integrity.md, references/build-hardening.md |
| Enrollment and signing | references/device-binding.md, references/hardware-security.md, references/cryptographic-agility.md |
| Server and policy | references/backend-verification.md, references/risk-engine.md |
| Second-device or assisted approval | references/second-device-approval.md |
| Recovery and rollback | references/incident-response.md |
| Platform implementation | platforms/android.md, platforms/ios.md, platforms/react-native.md, platforms/flutter.md |
| Verification | checklists/implementation.md, checklists/security-testing.md, checklists/accessibility-testing.md, checklists/release-readiness.md |

For cross-platform changes, read the relevant framework guidance and only the affected host platform guidance.

## 7. Non-negotiable invariants

- The backend owns authorization. Client flags, local success screens, and remote configuration never grant permission.
- Protect private keys, credentials, raw telemetry, and sensitive transaction details from logs, analytics, and crash reports. Minimize retention and restrict access.
- Never penalize assistive technology, require a physical gesture, rely on package allowlists, or require a screen reader to be disabled. Unknown optional evidence alone cannot trigger step-up or denial.
- Keep an accessible recovery path at the required assurance level. Preserve keyboard navigation, semantic labels, focus order, and announced errors.
- Use signed, scoped, expiring, versioned configuration for independent rollback of optional controls by OS and app version. Verify authenticity, reject stale revisions, and define safe defaults for invalid or unavailable configuration.
- Never let rollback disable core signature validation, authorization, freshness, revocation, or mandatory assurance. Audit policy changes.

## 8. Verification and completion requirements

Run checks appropriate to the affected flow. Record which require physical devices or external services.

- **Protocol** — compare canonical bytes across platforms. Test changed fields, incorrect audience, expired challenges, wrong keys, replay, and missing required hybrid components.
- **Transactions** — race duplicate requests, retry after a lost response, simulate a crash after nonce consumption, and verify at most one business effect.
- **Lifecycle** — exercise registration, rotation, revocation, lost devices, restored backups, recovery, and provider outages.
- **Accessibility** — complete confirmation, cancellation, step-up, and recovery with TalkBack, VoiceOver, switch or keyboard input, stationary devices, and unavailable sensors where applicable.
- **UI and privacy** — test full and partial overlays, capture transitions, background snapshots, and telemetry redaction.
- **Release** — verify symbolication, backward compatibility, invalid configuration handling, rollback, and monitoring. Compare false positives, completion rates, latency, and crash rates before expanding rollout.

Finish with the selected level and tier, changes made, server guarantees, checks passed or skipped, residual risks, and any deployment or rollback prerequisites. Distinguish observed results from proposed behavior. Never claim untested security guarantees.

## Transaction defaults

This is the only copy of these defaults. Other files add platform detail.

- **Encoding** — use RFC 8785 JCS for JSON bodies and signed envelopes. Include keyId in the signed envelope.
- **Freshness** — issue the approval challenge only after review and confirmation, immediately before the OS authentication prompt. Default lifetime is 120 seconds from server issuance. Reject at or after expiry. Review time never counts against it. On expiry preserve the draft, return to review, and require a new confirmation, challenge and OS authentication. Never resubmit automatically.
- **Android Tier 3** — require a Google Play Integrity Standard verdict per operation. Support Google Play installs only, so require both PLAY_RECOGNIZED and LICENSED. Hold transfers from sideloaded or internally distributed builds and devices without a verified verdict. Offer a supported device. Prepare the integrity token provider before issuing the challenge. Before Android 11 allow strong biometrics only, as described in platforms/android.md.
- **iOS Tier 3** — require App Attest and local per-use approval. The server cannot prove that a prompt occurred. No risk owner has accepted this risk, so also require independent approval on a second enrolled trusted device, or hold. Follow references/second-device-approval.md, including its route for users with one device. Change this only with a documented signoff as described in platforms/ios.md.
