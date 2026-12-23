import { test } from 'node:test'
import assert from 'node:assert/strict'
import { CREDIT_PACKS, getCreditPack, parsePackSelection, formatPackPrice } from '../lib/credit-packs.ts'
import { matchesCapture } from '../lib/credit-settlement.ts'

test('catalog has distinct ids and positive integer USD values', () => {
  assert.equal(new Set(CREDIT_PACKS.map((p) => p.id)).size, CREDIT_PACKS.length)
  for (const p of CREDIT_PACKS) {
    assert.equal(p.currency, 'USD')
    assert.ok(Number.isSafeInteger(p.amountMinor) && p.amountMinor > 0)
    assert.ok(Number.isSafeInteger(p.credits) && p.credits > 0)
  }
})
test('unknown or malformed selections are rejected', () => {
  for (const data of [null, undefined, [], {}, { packId: 'unknown' }, { packId: 123 }, { packId: '__proto__' }]) assert.equal(parsePackSelection(data), undefined)
})
test('client cannot change the amount or credit quantity', () => {
  const selected = parsePackSelection({ packId: 'starter', amountMinor: 1, credits: 1_000_000, currency: 'EUR' })
  assert.equal(selected, getCreditPack('starter'))
  assert.equal(selected.amountMinor, 999)
  assert.equal(selected.credits, 300)
  assert.equal(selected.currency, 'USD')
  assert.equal(formatPackPrice(selected.amountMinor, selected.currency), '$9.99')
})
const order = { id: 'order-1', amountMinor: 999, currency: 'USD', provider: 'oceanpayment' }
const capture = { orderId: 'order-1', amountMinor: 999, currency: 'USD', provider: 'oceanpayment', status: 'captured', providerPaymentId: 'txn-1' }
test('only a matching capture can be considered for settlement', () => {
  assert.equal(matchesCapture(order, capture), true)
  for (const override of [{ amountMinor: 1 }, { currency: 'EUR' }, { orderId: 'order-2' }, { provider: 'other' }, { status: 'pending' }, { providerPaymentId: '' }, { providerPaymentId: '   ' }, { amountMinor: 999.1 }]) {
    assert.equal(matchesCapture(order, { ...capture, ...override }), false)
  }
})
