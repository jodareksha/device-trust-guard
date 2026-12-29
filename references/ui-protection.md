# Sensitive window and input protection

Identify sensitive windows including dialogs, app-switcher snapshots and embedded views. Apply protections on entry and restore prior state on exit, cancellation and background transitions.

Android — evaluate FLAG_SECURE for sensitive surfaces. Filter obscured touches on confirmation controls. Handle partial occlusion separately after checking the affected view and OS behavior. Reject unsafe events with an accessible retry. A virtual display alone cannot establish remote control.

iOS — redact sensitive snapshots before backgrounding. Use supported capture observation for the deployment target and scene. Avoid private APIs and secure-text-field tricks. Do not promise universal screenshot prevention.

Use platform app-access risk evidence where appropriate without enumerating installed services. Preserve accessible navigation. After interruption revalidate transaction details before signing.

[Android tapjacking guidance](https://developer.android.com/privacy-and-security/risks/tapjacking)
