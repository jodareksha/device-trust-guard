# Trust boundaries and action tiers

The app presents the intent and requests a signature. The key provider enforces key-use constraints. The backend owns account permissions, limits, binding status, transaction state and risk decisions. Treat release manifests as deployment metadata. A client-supplied build number cannot establish binary integrity.

| Default tier | Examples | Server requirements |
| --- | --- | --- |
| 1 | Low-sensitivity reads, reversible cart edits | Authenticate where required, check object access and limit abuse |
| 2 | Profile change, inventory reservation | Add active binding, fresh signed intent and durable duplicate protection |
| 3 | Transfer, credential replacement | Require verified platform evidence, explicit review and a biometric or OS credential per approval-key use |

Classify on the server by outcome. Escalate sensitive profile changes such as recovery-address edits. Bootstrap enrollment through independent account verification when no binding exists.

Keep the business intent immutable through review, signing and commit. Changes require a new review and approval. Optional telemetry can inform a challenge but cannot authorize or modify an operation. See backend-verification.md for retry semantics.

## Classification examples

For sensitive statements, identity documents and private exports require object-level access checks and proof of token possession or fresh scoped verification. Limit returned fields and cache exposure. Treat bulk export as high impact when warranted.

Coalesce reversible quantity edits with a cart revision and conditional writes. Prevent stale overwrites. No approval prompt per tap. Recompute prices, ownership, stock and discounts on the server. Escalate any operation that reserves inventory, spends credit or creates a commitment regardless of endpoint name. Require Tier 3 for payment. A changed total requires renewed review.
