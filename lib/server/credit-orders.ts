import "server-only"

import { and, desc, eq, sql } from "drizzle-orm"

import { type CreditPack } from "@/lib/credit-packs"
import { matchesCapture, type VerifiedCapture } from "@/lib/credit-settlement"
import { getDb } from "@/lib/db"
import { creditLedger, creditOrders, type CreditOrderRow } from "@/lib/db/schema"

export function toCreditOrder(row: CreditOrderRow) {
  return {
    id: row.id,
    packId: row.packId,
    packName: row.packName,
    credits: row.credits,
    amountMinor: row.amountMinor,
    currency: row.currency,
    status: row.status,
    createdAt: row.createdAt.getTime(),
    paidAt: row.paidAt?.getTime() ?? null,
  }
}

export async function listCreditOrders(orgId: string) {
  const rows = await getDb().select().from(creditOrders)
    .where(eq(creditOrders.orgId, orgId))
    .orderBy(desc(creditOrders.createdAt)).limit(50)
  return rows.map(toCreditOrder)
}

/** Save at most one preview per organization and package. No checkout or credit grant. */
export async function prepareCreditOrder(member: { orgId: string; userId: string }, pack: CreditPack) {
  return getDb().transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${member.orgId}))`)
    const [existing] = await tx.select().from(creditOrders).where(and(
      eq(creditOrders.orgId, member.orgId),
      eq(creditOrders.packId, pack.id),
      eq(creditOrders.status, "draft"),
    )).limit(1)
    if (existing) {
      // Refresh an old draft if the preview catalog changed. Never mutate a paid or pending order.
      if (existing.amountMinor === pack.amountMinor && existing.credits === pack.credits && existing.packName === pack.name && existing.currency === pack.currency) {
        return toCreditOrder(existing)
      }
      const [updated] = await tx.update(creditOrders).set({
        packName: pack.name, credits: pack.credits, amountMinor: pack.amountMinor, currency: pack.currency,
      }).where(eq(creditOrders.id, existing.id)).returning()
      return toCreditOrder(updated)
    }
    const [row] = await tx.insert(creditOrders).values({
      orgId: member.orgId, userId: member.userId,
      packId: pack.id, packName: pack.name, credits: pack.credits,
      amountMinor: pack.amountMinor, currency: pack.currency,
    }).returning()
    return toCreditOrder(row)
  })
}

/**
 * Future server-to-server gateway adapter ONLY. A caller must independently verify the
 * Oceanpayment signature, merchant identity, order, and final captured payment status.
 * There is intentionally no route exposing this function, or promoting drafts to pending.
 * Paid order and append-only ledger grant are committed atomically, at most once.
 */
export async function settleVerifiedCreditOrder(capture: VerifiedCapture) {
  return getDb().transaction(async (tx) => {
    const [order] = await tx.select().from(creditOrders)
      .where(eq(creditOrders.id, capture.orderId)).for("update").limit(1)
    if (!order || !matchesCapture(order, capture)) throw new Error("Capture does not match a credit order.")
    if (order.status === "paid") {
      if (order.providerPaymentId !== capture.providerPaymentId) throw new Error("Order already paid by another transaction.")
      return toCreditOrder(order)
    }
    if (order.status !== "pending") throw new Error("Only a pending checkout can be settled.")
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${order.orgId}))`)
    const [paid] = await tx.update(creditOrders).set({
      status: "paid", paidAt: new Date(), providerPaymentId: capture.providerPaymentId,
    }).where(and(eq(creditOrders.id, order.id), eq(creditOrders.status, "pending"))).returning()
    if (!paid) throw new Error("Order is no longer pending.")
    await tx.insert(creditLedger).values({
      orgId: order.orgId, userId: order.userId, type: "grant", amount: order.credits,
      description: `${order.packName} credit pack`, key: `purchase:${order.id}`,
    })
    return toCreditOrder(paid)
  })
}
