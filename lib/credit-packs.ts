/** Draft catalog only. Review actual model, tax and processor costs before live sales. */
export const CREDIT_PACKS = [
  { id: "starter", name: "Starter", credits: 300, amountMinor: 999, currency: "USD", description: "For exploring and occasional projects." },
  { id: "creator", name: "Creator", credits: 1000, amountMinor: 2999, currency: "USD", description: "For regular creative work." },
  { id: "studio", name: "Studio", credits: 3000, amountMinor: 7999, currency: "USD", description: "For larger projects and teams." },
] as const

export type CreditPack = (typeof CREDIT_PACKS)[number]
export type CreditPackId = CreditPack["id"]

export function getCreditPack(id: unknown): CreditPack | undefined {
  return CREDIT_PACKS.find((pack) => pack.id === id)
}

export function formatPackPrice(amountMinor: number, currency: string) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amountMinor / 100)
}

/** Only the identifier is supplied by a client; amounts always come from the server catalog. */
export function parsePackSelection(body: unknown) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return undefined
  return getCreditPack((body as { packId?: unknown }).packId)
}
