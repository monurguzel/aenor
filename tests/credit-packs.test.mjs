import { test } from 'node:test'
import assert from 'node:assert/strict'
import { quoteCreditQuantity, parsePackSelection, formatPackPrice } from '../lib/credit-packs.ts'
import { matchesCapture } from '../lib/credit-settlement.ts'

test('custom pricing is six credits per dollar, with ten percent off each whole block', () => {
  for (const [credits, subtotal, discount, total, discounted] of [
    [1, 17, 0, 17, 0], [6, 100, 0, 100, 0], [99, 1650, 0, 1650, 0],
    [100, 1667, 167, 1500, 100], [101, 1683, 166, 1517, 100],
    [355, 5917, 500, 5417, 300], [1000, 16667, 1667, 15000, 1000],
  ]) {
    const quote = quoteCreditQuantity(credits)
    assert.deepEqual(quote, { id: 'custom', name: 'Custom credits', credits, subtotalMinor: subtotal, discountMinor: discount, amountMinor: total, discountedCredits: discounted, currency: 'USD' })
  }
  assert.equal(formatPackPrice(quoteCreditQuantity(355).amountMinor, 'USD'), '$54.17')
})

test('every allowed quantity yields a positive integer price and reconciled discount', () => {
  for (let credits = 1; credits <= 1000; credits++) {
    const quote = quoteCreditQuantity(credits)
    assert.ok(Number.isSafeInteger(quote.amountMinor) && quote.amountMinor > 0)
    assert.ok(quote.discountMinor >= 0)
    assert.equal(quote.amountMinor + quote.discountMinor, quote.subtotalMinor)
  }
})

test('invalid quantity and legacy pack selections are rejected', () => {
  for (const credits of [null, undefined, 0, -1, 1001, 1.5, NaN, Infinity, '355', true, [], {}]) {
    assert.equal(quoteCreditQuantity(credits), undefined)
    assert.equal(parsePackSelection({ packId: 'custom', credits }), undefined)
  }
  for (const data of [null, undefined, [], {}, { packId: 'starter', credits: 300 }, { packId: 'unknown', credits: 100 }, { packId: '__proto__', credits: 100 }]) {
    assert.equal(parsePackSelection(data), undefined)
  }
})

test('client cannot override computed amounts, discount or currency', () => {
  const selected = parsePackSelection({ packId: 'custom', amountMinor: 1, credits: 355, currency: 'EUR', discountMinor: 100000 })
  assert.deepEqual(selected, quoteCreditQuantity(355))
})
const order = { id: 'order-1', amountMinor: 999, currency: 'USD', provider: 'oceanpayment' }
const capture = { orderId: 'order-1', amountMinor: 999, currency: 'USD', provider: 'oceanpayment', status: 'captured', providerPaymentId: 'txn-1' }
test('only a matching capture can be considered for settlement', () => {
  assert.equal(matchesCapture(order, capture), true)
  for (const override of [{ amountMinor: 1 }, { currency: 'EUR' }, { orderId: 'order-2' }, { provider: 'other' }, { status: 'pending' }, { providerPaymentId: '' }, { providerPaymentId: '   ' }, { amountMinor: 999.1 }]) {
    assert.equal(matchesCapture(order, { ...capture, ...override }), false)
  }
})
