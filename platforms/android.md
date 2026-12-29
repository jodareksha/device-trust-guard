# Android implementation

Use Android Keystore through Kotlin or Java. Generate a P-256 signing key with KeyGenParameterSpec and the enrollment challenge when attestation is required. Handle StrongBoxUnavailableException during generation. Retry with a different approved provider only when policy permits. Verify the actual assurance on the server.

Distinguish authentication cancellation from KeyPermanentlyInvalidatedException. Route permanent loss to authenticated replacement. Test biometric enrollment changes, restore and temporary lock.

Use platform TLS defaults. If approved, evaluate Play Integrity app access risk close to confirmation. Never enumerate accessibility packages. Test obscured input on dialogs and activities, TalkBack focus and screen rotation.

[Keystore](https://developer.android.com/privacy-and-security/keystore) · [App access risk](https://developer.android.com/security/fraud-prevention/environment)

## Per-operation approval

On supported Android versions configure a dedicated signing key with setUserAuthenticationRequired(true) and setUserAuthenticationParameters(0, AUTH_BIOMETRIC_STRONG | AUTH_DEVICE_CREDENTIAL) where supported by the OS and policy. Match the prompt authenticators to the key. Initialize a new Signature for the reviewed operation and pass it through BiometricPrompt.CryptoObject. Complete signing with the authorized object only. Discard it after cancellation, expiry, changes or use. Never substitute a timed unlock. Verify applicable key authorization evidence at enrollment and request fresh transaction-bound platform evidence separately.

| Android version | Per-use approval key |
| --- | --- |
| 11 or later (API 30+) | setUserAuthenticationParameters with timeout 0. Strong biometrics or device credential |
| 10 or earlier (API 29 and below) | setUserAuthenticationValidityDurationSeconds(-1). Strong biometrics only. A device credential cannot unlock a per-use key |

On Android 10 or earlier without a usable strong biometric, hold Tier 3 and offer a supported device. Assisted verification cannot replace the approval key. Never fall back to a timed key. Test CryptoObject with device credential on physical devices before release. Sources: [key parameters](https://developer.android.com/reference/android/security/keystore/KeyGenParameterSpec.Builder), [prompt authenticators](https://developer.android.com/reference/androidx/biometric/BiometricPrompt.PromptInfo.Builder).

[Android auth-per-use keys](https://developer.android.com/reference/android/hardware/biometrics/BiometricPrompt.CryptoObject)

## Tier 3 transaction evidence

For each approval obtain a fresh [Google Play Integrity Standard token](https://developer.android.com/google/play/integrity/standard). Set requestHash to unpadded base64url SHA-256 of the exact JCS envelope including the single-use challenge. Send token separately. Server decodes through Google, verifies expected package, signing certificate and allowed version, PLAY_RECOGNIZED, LICENSED, MEETS_DEVICE_INTEGRITY, requestHash and timestamp within the challenge window. Reject mismatches. Never reuse verdicts.

Prepare the token provider during review, before requesting the challenge, because preparation can take several seconds. If it has expired (INTEGRITY_TOKEN_PROVIDER_INVALID), prepare a new one. If the challenge expires meanwhile, return to review.

PLAY_RECOGNIZED shows that the package and certificate match Google Play. LICENSED shows that the user installed or updated the app from Google Play. See [verdicts](https://developer.android.com/google/play/integrity/verdicts). Treat UNLICENSED, UNRECOGNIZED_VERSION and UNEVALUATED as unusable for Tier 3.

Without Google services or a usable verdict, hold transfers. Keep permitted lower tiers available under reduced server limits. Explain device eligibility before review, offer migration to a supported device and retry transient failures with fresh evidence. No automatic submission after recovery.
