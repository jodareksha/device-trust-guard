# Signing profiles and migration

Use reviewed providers and the deployed protocol specification. Treat these names as local profile identifiers. Do not ship an unspecified hybrid format.

- v1:ecdsa-p256 requires the registered P-256 signature.
- v2:hybrid-ecdsa-mldsa65 requires both registered signatures over the same canonical transaction under an approved profile. Verify each independently. Document storage and evidence for each key separately.

Define exact bytes for audience, protocol, account/session reference, binding generation, operation ID, action, method, target including relevant query parameters, body digest, policy, challenge, expiry and any submitted telemetry. Reject duplicate fields, ambiguous paths and unsupported encodings. Document integer units, UTF-8 handling, signature representation and size limits. Distinguish stable business digest from changing challenge fields.

Publish cross-platform fixtures before rollout. Deploy compatible verifiers first, verify possession of new keys during authenticated enrollment, then raise the server minimum for eligible bindings. Reject missing components, unknown profiles and downgrade requests. Handle unsupported hardware through an explicitly approved recovery route. Roll back new enrollment separately from existing assurance requirements.

## JSON wire contract

Use [RFC 8785 JCS](https://www.rfc-editor.org/rfc/rfc8785) for both body and envelope. Hash canonical body bytes and sign canonical envelope bytes. Use UTF-8 without BOM, sort properties recursively by UTF-16 code units, preserve Unicode without normalization and reject duplicate names and unpaired surrogates. Restrict numbers to safe integers for this profile. Equivalent JSON escapes decode identically. Composed and decomposed accents remain distinct.

Resolve signed keyId only within the authenticated account, binding, generation and profile. Reject unknown, revoked or mismatched keys. The fixture registry maps approval-01 to the SPKI below. Default challenge lifetime is 120 seconds. Fixture issuance is 1899999880 Unix seconds. Reject at 1900000000 or later. Version incompatible changes before rollout and never retry failed verification with legacy serialization.

## Shared v1 interoperability fixture

Synthetic verification-only sample. Use a fixed test clock of 1899999990 Unix seconds. The predictable challenge is restricted to tests. No private key is distributed. This fixture covers serialization and signature verification only. It cannot authorize a live transfer or demonstrate hardware assurance.

For this Unicode example use UTF-8, sorted field names, compact JSON, integer numbers and no BOM or trailing newline. The target has no query. Hash the exact body bytes. Sign the exact envelope bytes using ECDSA P-256 with SHA-256 once. Use standard padded Base64 for binary values.

Exact body

```json
{"amountMinor":125000,"currency":"IDR","name":"José 🚀","recipient":"demo-2"}
```

Exact signing input

```json
{"account":"demo-1","action":"transfer","aud":"api.example.test","binding":"b1","bodySha256":"7be71271a36a6ce00c1b9a88c06051453548fbd25ba54bd42d45bed5aaa71425","challenge":"000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f","expiry":1900000000,"generation":1,"keyId":"approval-01","method":"POST","operation":"txn-1","policy":3,"profile":"v1:ecdsa-p256","session":"s1","target":"/v1/transfers"}
```

- Envelope SHA-256 hex = 4e739d8f19f927e68bcea3653f5ec9ec6ad1e7e4dc00ec685b56f4793edc0448
- Android requestHash = TnOdjxn5J-aLzqNlP17J7GrR5-TcAOxoW1b0eT7cBEg
- iOS clientDataHash, raw 32 bytes shown as hex = 4e739d8f19f927e68bcea3653f5ec9ec6ad1e7e4dc00ec685b56f4793edc0448
- Public key SPKI DER Base64 = MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE0Ecsyxl73JYi6MmQSOOymV4fByfekoX69Syv/Al6Q5rlO+GWD8gYkWsMBOFiBgEVFr5huc5N0DqfoWIM3ZATAw==
- Signature ASN.1 DER Base64 = MEUCIQDTgigmWpC7Q6MqtS6Kb2HVfXVRHmLzlwENXvd6xd7jxAIgVdGiUE7HJdQVX8GX5Ja3uCrRUQAhKJMmDEG9Xmicwc8=

Android, iOS and backend tests must independently rebuild the envelope, match both digests and verify the supplied signature. Import SPKI with a compatible parser and convert only if required by the platform API. Verify signatures rather than comparing independently generated ECDSA signature bytes. Run `node scripts/verify-fixture.mjs` from the skill directory to check this fixture. It needs Node.js only and proves nothing about a device or a production server. Changing amountMinor to 125001 must fail the body check. Changing operation to txn-2 must fail signature verification. Require separate approved v2 vectors before enabling hybrid mode.
