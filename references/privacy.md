# Data minimization

Maintain a field inventory with purpose, owner, access roles, retention deadline and deletion procedure. Prefer app-scoped random binding IDs. Do not collect hardware identifiers, installed package lists, assistive service names, raw motion traces or touch coordinates for this flow.

Keep security events separate from general analytics. Record coarse outcome codes, rule revision and short-lived correlation IDs. Redact credentials, challenge values, full signed payloads and transaction details from traces and crash reports.

Expire challenges promptly. Retain deduplication and audit records according to their separate operational requirements. Test deletion, access controls and redaction. Review disclosures and platform permissions before enabling new collection.
