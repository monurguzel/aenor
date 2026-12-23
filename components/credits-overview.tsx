"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useAuth } from "@clerk/nextjs"

import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Spinner } from "@/components/ui/spinner"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { formatCredits } from "@/lib/catalog"
import { formatPackPrice } from "@/lib/credit-packs"
import { formatTimestamp } from "@/components/studio/job-meta"
import { cn } from "@/lib/utils"

type Entry = {
  id: string
  type: "grant" | "charge" | "refund"
  amount: number
  description: string
  createdAt: number
}

type PurchaseOrder = {
  id: string
  packName: string
  credits: number
  amountMinor: number
  currency: string
  status: "draft" | "pending" | "paid" | "cancelled"
  createdAt: number
}

type Overview = {
  balance: number
  plan: { name: string; credits: number } | null
  ledger: Entry[]
}

const ACTIONS = { grant: "Added", charge: "Spent", refund: "Refunded" }

function formatAmount(amount: number) {
  return `${amount < 0 ? "−" : "+"}${formatCredits(Math.abs(amount))}`
}

/** The organization's balance, plan and ledger. */
export function CreditsOverview() {
  const { isLoaded, orgId } = useAuth()
  return <OrganizationCredits key={orgId ?? "none"} orgId={orgId} isLoaded={isLoaded} />
}

function OrganizationCredits({ orgId, isLoaded }: { orgId: string | null | undefined; isLoaded: boolean }) {
  const [overview, setOverview] = useState<Overview | null>(null)
  const [orders, setOrders] = useState<PurchaseOrder[] | null>(null)
  const [overviewError, setOverviewError] = useState(false)
  const [ordersError, setOrdersError] = useState(false)

  useEffect(() => {
    if (!orgId) return
    let current = true
    void fetch("/api/credits?ledger", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((result) => {
        if (current) {
          if (result?.orgId === orgId) setOverview(result)
          else setOverviewError(true)
        }
      })
      .catch(() => { if (current) setOverviewError(true) })
    void fetch("/api/credit-orders", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((result) => {
        if (current) {
          if (result?.orgId === orgId) setOrders(result.orders)
          else setOrdersError(true)
        }
      })
      .catch(() => { if (current) setOrdersError(true) })
    return () => {
      current = false
    }
  }, [orgId])

  if (isLoaded && !orgId) {
    return (
      <p className="text-sm text-muted-foreground">
        Sign in and choose an organization to see its credits.
      </p>
    )
  }

  if (overviewError) return <p role="alert" className="text-sm text-destructive">Could not load credits. Please refresh the page.</p>
  if (!overview) return <Spinner className="size-6 text-muted-foreground" />

  const { balance, plan, ledger } = overview

  return (
    <>
      <div className="grid gap-3.5 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardDescription>Credits left</CardDescription>
            <CardTitle className="flex items-baseline gap-2 font-heading text-[34px]/9 font-bold">
              {balance.toLocaleString()}
              {plan && (
                <span className="font-sans text-[13px] font-normal text-muted-foreground">
                  of {plan.credits.toLocaleString()} this period
                </span>
              )}
            </CardTitle>
          </CardHeader>
          {plan && (
            <CardContent>
              <Progress
                value={Math.min(100, (balance / plan.credits) * 100)}
                aria-label="Credits left this period"
              />
            </CardContent>
          )}
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>{plan ? "Plan" : "Credit top-ups"}</CardDescription>
            <CardTitle className="font-heading text-[34px]/9 font-bold uppercase">
              {plan?.name ?? "Pay as you go"}
            </CardTitle>
            <CardAction>
              <Link
                href="/pricing"
                className={cn(buttonVariants({ size: "lg" }), "px-3.5 font-semibold")}
              >
                Choose credits
              </Link>
            </CardAction>
          </CardHeader>
          <CardContent className="text-[13px] text-muted-foreground">
            {plan
              ? `${plan.credits.toLocaleString()} credits added every month`
              : "Choose a custom amount of credits. Payments are not enabled yet."}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Purchase history</CardTitle>
          <CardDescription>Drafts are previews only. They do not add credits.</CardDescription>
        </CardHeader>
        <CardContent>
          {ordersError ? <p role="alert" className="text-sm text-destructive">Could not load purchase history.</p> : orders === null ? <Spinner className="size-5 text-muted-foreground" /> : orders.length === 0 ? (
            <p className="text-sm text-muted-foreground">No purchase orders yet.</p>
          ) : (
            <Table>
              <TableHeader><TableRow><TableHead>Package</TableHead><TableHead>Credits</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Date</TableHead></TableRow></TableHeader>
              <TableBody>{orders.map((order) => <TableRow key={order.id}>
                <TableCell>{order.packName}</TableCell><TableCell>{order.credits.toLocaleString()}</TableCell><TableCell>{formatPackPrice(order.amountMinor, order.currency)} {order.currency}</TableCell><TableCell className="capitalize">{order.status}</TableCell><TableCell className="text-right text-muted-foreground">{formatTimestamp(order.createdAt)}</TableCell>
              </TableRow>)}</TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Usage history</CardTitle>
        </CardHeader>
        <CardContent>
          {ledger.length === 0 ? (
            <p className="text-[13px] text-muted-foreground">
              Nothing yet. Credits you add and spend are listed here.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Credits</TableHead>
                  <TableHead>For</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead className="text-right">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ledger.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell
                      className={cn(
                        "font-semibold",
                        entry.type !== "charge" && "text-primary"
                      )}
                    >
                      {formatAmount(entry.amount)}
                    </TableCell>
                    <TableCell>{entry.description}</TableCell>
                    <TableCell className="text-soft">
                      {ACTIONS[entry.type]}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {formatTimestamp(entry.createdAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </>
  )
}
