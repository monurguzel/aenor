import { sql } from "drizzle-orm"
import {
  check,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core"

import type { GenerationKind, GenerationSettings } from "@/lib/generation"

/** One stored result of a generation: where it lives in the bucket. */
export type StoredOutput = { key: string; contentType: string }

/** One generation an organization asked for, from request to stored files. */
export const generations = pgTable(
  "generations",
  {
    id: uuid().primaryKey().defaultRandom(),
    /** Clerk organization the generation belongs to, and that paid for it. */
    orgId: text().notNull(),
    /** Clerk user who started it. */
    userId: text().notNull(),
    kind: text().$type<GenerationKind>().notNull(),
    /** Everything the member chose, as validated by `parseGenerationSettings`. */
    settings: jsonb().$type<GenerationSettings>().notNull(),
    /** Credits charged when it started; refunded in full if it fails. */
    credits: integer().notNull(),
    /** The Trigger.dev run doing the work. */
    runId: text(),
    status: text()
      .$type<"pending" | "completed" | "error">()
      .notNull()
      .default("pending"),
    outputs: jsonb().$type<StoredOutput[]>().notNull().default([]),
    error: text(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    completedAt: timestamp({ withTimezone: true }),
    /**
     * Set when a member removes a generation that is still pending. The row
     * stays, hidden, until its run ends, so the run can still be refunded.
     */
    removedAt: timestamp({ withTimezone: true }),
  },
  (table) => [
    index("generations_org_kind_created_idx").on(
      table.orgId,
      table.kind,
      table.createdAt
    ),
  ]
)

export type GenerationRow = typeof generations.$inferSelect

/**
 * The organization's credit ledger. Append only: the balance is the sum of
 * `amount`, so every credit can be traced to a plan payment, a generation or
 * a refund.
 */
export const creditLedger = pgTable(
  "credit_ledger",
  {
    id: uuid().primaryKey().defaultRandom(),
    orgId: text().notNull(),
    /** The member behind the entry; null for plan grants. */
    userId: text(),
    type: text().$type<"grant" | "charge" | "refund">().notNull(),
    /** Positive for grants and refunds, negative for charges. */
    amount: integer().notNull(),
    description: text().notNull(),
    /** No foreign key: the entry outlives a deleted generation. */
    generationId: uuid(),
    /**
     * What the entry is for, such as one billing period of a subscription.
     * Unique, so replaying a webhook or a retry cannot apply it twice.
     */
    key: text().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("credit_ledger_key_idx").on(table.key),
    index("credit_ledger_org_created_idx").on(table.orgId, table.createdAt),
  ]
)

export type LedgerRow = typeof creditLedger.$inferSelect


/** A purchase intent. Drafts cannot be charged or credited; only verified captures may settle pending orders. */
export const creditOrders = pgTable(
  "credit_orders",
  {
    id: uuid().primaryKey().defaultRandom(),
    orgId: text().notNull(),
    userId: text().notNull(),
    packId: text().notNull(),
    packName: text().notNull(),
    credits: integer().notNull(),
    amountMinor: integer().notNull(),
    currency: text().notNull().default("USD"),
    provider: text().notNull().default("oceanpayment"),
    status: text().$type<"draft" | "pending" | "paid" | "cancelled">().notNull().default("draft"),
    providerPaymentId: text(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    paidAt: timestamp({ withTimezone: true }),
  },
  (table) => [
    index("credit_orders_org_created_idx").on(table.orgId, table.createdAt),
    uniqueIndex("credit_orders_org_draft_idx").on(table.orgId, table.packId).where(sql`${table.status} = 'draft'`),
    uniqueIndex("credit_orders_provider_payment_idx").on(table.provider, table.providerPaymentId),
    check("credit_orders_positive_values", sql`${table.credits} > 0 AND ${table.amountMinor} > 0`),
    check("credit_orders_currency_check", sql`${table.currency} = 'USD'`),
    check("credit_orders_status_check", sql`${table.status} IN ('draft', 'pending', 'paid', 'cancelled')`),
    check("credit_orders_paid_check", sql`(${table.status} = 'paid' AND ${table.paidAt} IS NOT NULL AND ${table.providerPaymentId} IS NOT NULL) OR (${table.status} <> 'paid' AND ${table.paidAt} IS NULL AND ${table.providerPaymentId} IS NULL)`),
  ]
)

export type CreditOrderRow = typeof creditOrders.$inferSelect
