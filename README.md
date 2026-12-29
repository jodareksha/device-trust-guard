# Mobile Zero-Trust Binding

An agent skill and structured reference for designing, implementing, auditing, and testing mobile zero-trust controls across **Android**, **iOS**, **React Native**, **Flutter**, and their **backend verifiers**.

## What It Covers

- **End-to-end device binding & lifecycle:** Authenticated enrollment, key rotation, revocation, backup-restore protection, and accessible recovery.
- **Transaction signing & replay protection:** Canonical JSON encoding (`RFC 8785` JCS), short-lived single-use server challenges, idempotent execution, and hybrid signature migration (`v1:ecdsa-p256` and `v2:hybrid-ecdsa-mldsa65`).
- **Platform assurance:** Server-verified Play Integrity / Android Keystore attestation and iOS App Attest / second-device approval workflows.
- **Accessible & resilient UX:** Protection for sensitive screens, non-punitive handling of assistive technologies (TalkBack, VoiceOver, switch/keyboard), and safe failure defaults.
- **Tiered execution (`lite` / `full` / `ultra`):** Scales from core Tier 3 signing and attestation to adaptive risk evaluation, UI protection, and optional runtime/build hardening.

## Repository Structure

- `SKILL.md` — Core activation rules, execution levels, workflow, invariants, and transaction defaults.
- `platforms/` — Host and cross-platform guides (`android.md`, `ios.md`, `react-native.md`, `flutter.md`).
- `references/` — Architecture, threat model, hardware security, cryptographic agility, backend verification, risk engine, UI protection, accessibility, privacy, and incident response.
- `checklists/` — Implementation, security testing, accessibility testing, and release-readiness checklists.
- `scripts/verify-fixture.mjs` — Node.js verification script for the `v1` canonicalization and signature fixture in `references/cryptographic-agility.md`.

## Quick Verification

```bash
node scripts/verify-fixture.mjs
```
