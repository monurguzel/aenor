/** Retail top-up pricing. Separate from model-specific generation credit debits. */
export const MIN_CREDITS_PER_ORDER = 1
export const MAX_CREDITS_PER_ORDER = 1000
export const CREDITS_PER_DOLLAR = 6
export const DISCOUNT_BLOCK_CREDITS = 100
export const BLOCK_DISCOUNT_PERCENT = 10

export type CreditPack = {
  id: "custom"
  name: "Custom credits"
  credits: number
  amountMinor: number
  subtotalMinor: number
  discountMinor: number
  discountedCredits: number
  currency: "USD"
}

/** Round the subtotal and final price once, in USD cents. */
export function quoteCreditQuantity(quantity: unknown): CreditPack | undefined {
  if (typeof quantity !== "number" || !Number.isSafeInteger(quantity) ||
      quantity < MIN_CREDITS_PER_ORDER || quantity > MAX_CREDITS_PER_ORDER) return undefined

  const discountedCredits = Math.floor(quantity / DISCOUNT_BLOCK_CREDITS) * DISCOUNT_BLOCK_CREDITS
  const subtotalMinor = Math.round(quantity * 100 / CREDITS_PER_DOLLAR)
  const amountMinor = Math.round((quantity * 100 - discountedCredits * BLOCK_DISCOUNT_PERCENT) / CREDITS_PER_DOLLAR)
  return {
    id: "custom",
    name: "Custom credits",
    credits: quantity,
    amountMinor,
    subtotalMinor,
    discountMinor: subtotalMinor - amountMinor,
    discountedCredits,
    currency: "USD",
  }
}

export function formatPackPrice(amountMinor: number, currency: string) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amountMinor / 100)
}

/** The quantity is untrusted; amounts and discounts always come from the server formula. */
export function parsePackSelection(body: unknown) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return undefined
  const selection = body as { packId?: unknown; credits?: unknown }
  if (selection.packId !== "custom") return undefined
  return quoteCreditQuantity(selection.credits)
}
