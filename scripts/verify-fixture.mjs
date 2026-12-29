// Checks the v1 fixture in references/cryptographic-agility.md. Run: node scripts/verify-fixture.mjs
import assert from 'node:assert/strict'
import { createHash, createPublicKey, verify } from 'node:crypto'
import { readFileSync } from 'node:fs'

const doc = readFileSync(new URL('../references/cryptographic-agility.md', import.meta.url), 'utf8')
const [body, envelope] = [...doc.matchAll(/```json\n(.*)\n```/g)].map((m) => m[1])
const value = (label) => doc.split(`- ${label} = `)[1].split('\n')[0]
const sha256 = (text, encoding) => createHash('sha256').update(text, 'utf8').digest(encoding)
// shortcut: enough JCS for this flat fixture only, use a reviewed RFC 8785 library in production
const canonical = (o) => JSON.stringify(Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]])))
const key = createPublicKey({ key: Buffer.from(value('Public key SPKI DER Base64'), 'base64'), format: 'der', type: 'spki' })
const signature = Buffer.from(value('Signature ASN.1 DER Base64'), 'base64')
const signed = (text) => verify('sha256', Buffer.from(text, 'utf8'), key, signature)
const b = JSON.parse(body)
const e = JSON.parse(envelope)

assert.equal(key.asymmetricKeyDetails.namedCurve, 'prime256v1')
assert.equal(canonical(b), body, 'body is not canonical')
assert.equal(canonical(e), envelope, 'envelope is not canonical')
assert.equal(sha256(body, 'hex'), e.bodySha256, 'body digest')
assert.equal(sha256(envelope, 'hex'), value('Envelope SHA-256 hex'), 'envelope digest')
assert.equal(sha256(envelope, 'base64url'), value('Android requestHash'), 'requestHash')
assert.equal(sha256(envelope, 'hex'), value('iOS clientDataHash, raw 32 bytes shown as hex'), 'clientDataHash')
assert.ok(signed(envelope), 'signature')

// Tampered input must fail.
assert.notEqual(sha256(canonical({ ...b, amountMinor: 125001 }), 'hex'), e.bodySha256)
assert.notEqual(sha256(canonical({ ...b, name: b.name.normalize('NFD') }), 'hex'), e.bodySha256)
for (const change of [{ operation: 'txn-2' }, { keyId: 'approval-02' }, { action: 'transfer-approval' }]) {
  const text = canonical({ ...e, ...change })
  assert.ok(!signed(text), `accepted ${Object.keys(change)}`)
  assert.notEqual(sha256(text, 'base64url'), value('Android requestHash'))
}
console.log('v1 fixture OK')
