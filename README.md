# Mobile Zero-Trust Binding

An agent skill and structured reference for designing, implementing, auditing, and testing mobile zero-trust controls across **Android**, **iOS**, **React Native**, **Flutter**, and their **backend verifiers**.

## What It Covers

- **End-to-end device binding & lifecycle:** Authenticated enrollment, key rotation, revocation, backup-restore protection, and accessible recovery.
- **Transaction signing & replay protection:** Canonical JSON encoding (`RFC 8785` JCS), short-lived single-use server challenges, idempotent execution, and hybrid signature migration (`v1:ecdsa-p256` and `v2:hybrid-ecdsa-mldsa65`).
- **Platform assurance:** Server-verified Play Integrity / Android Keystore attestation and iOS App Attest / second-device approval workflows.
- **Accessible & resilient UX:** Protection for sensitive screens, non-punitive handling of assistive technologies (TalkBack, VoiceOver, switch/keyboard), and safe failure defaults.
- **Tiered execution (`lite` / `full` / `ultra`):** Scales from core Tier 3 signing and attestation to adaptive risk evaluation, UI protection, and optional runtime/build hardening.

## Repository Structure

- `.claude-plugin/` — Plugin and marketplace manifests (`plugin.json`, `marketplace.json`).
- `skills/mobile-zero-trust-binding/SKILL.md` — Core activation rules, execution levels, workflow, invariants, and transaction defaults.
- `skills/mobile-zero-trust-binding/platforms/` — Host and cross-platform guides (`android.md`, `ios.md`, `react-native.md`, `flutter.md`).
- `skills/mobile-zero-trust-binding/references/` — Architecture, threat model, hardware security, cryptographic agility, backend verification, risk engine, UI protection, accessibility, privacy, and incident response.
- `skills/mobile-zero-trust-binding/checklists/` — Implementation, security testing, accessibility testing, and release-readiness checklists.
- `skills/mobile-zero-trust-binding/scripts/verify-fixture.mjs` — Node.js verification script for the `v1` canonicalization and signature fixture in `references/cryptographic-agility.md`.

## Installation

Requires Node.js 22.20+ (run inside your project folder, or add `-g` for all projects):

```bash
# All supported AI agents (Claude Code, Antigravity, Codex, Cursor, etc.)
npx skills add jodareksha/device-trust-guard -a '*' --copy

# Or target specific agents only
npx skills add jodareksha/device-trust-guard -a claude-code -a antigravity -a codex --copy
```
