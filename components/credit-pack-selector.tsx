"use client"

import { useState } from "react"
import Link from "next/link"
import { useAuth } from "@clerk/nextjs"
import { CreditCard, LockKeyhole } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { MAX_CREDITS_PER_ORDER, MIN_CREDITS_PER_ORDER, formatPackPrice, quoteCreditQuantity } from "@/lib/credit-packs"

const shortcuts = [100, 300, 500, 1000]

export function CreditPackSelector() {
  const { isLoaded, isSignedIn, orgId, orgRole } = useAuth()
  return <PackSelection key={orgId ?? "visitor"} orgId={orgId} isLoaded={isLoaded} isSignedIn={isSignedIn} orgRole={orgRole} />
}

function PackSelection({ orgId, isLoaded, isSignedIn, orgRole }: {
  orgId: string | null | undefined
  isLoaded: boolean
  isSignedIn: boolean | undefined
  orgRole: string | null | undefined
}) {
  const [quantity, setQuantity] = useState("100")
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const quote = /^\d+$/.test(quantity) ? quoteCreditQuantity(Number(quantity)) : undefined
  const canPrepare = isLoaded && isSignedIn && orgId && orgRole === "org:admin"

  function changeQuantity(value: string) {
    setQuantity(value)
    setMessage("")
    setError("")
  }

  async function prepare() {
    if (!quote || !canPrepare || busy) return
    setBusy(true)
    setError("")
    setMessage("")
    try {
      const response = await fetch("/api/credit-orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packId: quote.id, credits: quote.credits, orgId }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error ?? "Could not prepare order.")
      if (result.orgId !== orgId || result.checkoutEnabled !== false || result.order?.status !== "draft" ||
          result.order.packId !== quote.id || result.order.credits !== quote.credits ||
          result.order.amountMinor !== quote.amountMinor || result.order.currency !== quote.currency) {
        throw new Error("Unexpected order response. Please refresh your credits.")
      }
      setMessage(`Draft saved for ${result.order.credits.toLocaleString()} credits. No payment was taken and no credits were added.`)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not prepare order.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="grid w-full gap-4 md:grid-cols-2">
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="font-heading text-xl">Choose your credits</CardTitle>
          <CardDescription>One-time top-up for image, video and audio generation.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-6">
          <div className="flex flex-col gap-3">
            <Label htmlFor="credit-quantity">Number of credits</Label>
            <Input id="credit-quantity" type="number" inputMode="numeric"
              min={MIN_CREDITS_PER_ORDER} max={MAX_CREDITS_PER_ORDER} step={1}
              value={quantity} onChange={(event) => changeQuantity(event.target.value)}
              disabled={busy} aria-invalid={!quote} aria-describedby="credit-quantity-help"
              className="h-16 px-4 font-heading text-3xl font-semibold tabular-nums md:text-3xl" />
            <p id="credit-quantity-help" className={`text-sm ${quote ? "text-muted-foreground" : "text-destructive"}`}>
              Enter a whole number from 1 to 1,000 credits.
            </p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {shortcuts.map((credits) => (
                <Button key={credits} variant={quote?.credits === credits ? "default" : "outline"}
                  onClick={() => changeQuantity(String(credits))} disabled={busy}
                  aria-pressed={quote?.credits === credits}>
                  {credits.toLocaleString()}
                </Button>
              ))}
            </div>
          </div>
          <Separator />
          <div className="flex flex-col gap-2">
            <p className="font-heading text-lg font-semibold">6 credits = $1.00</p>
            <p className="text-sm text-muted-foreground">Save 10% on every complete block of 100 credits. Remaining credits are charged at the standard rate.</p>
          </div>
        </CardContent>
      </Card>
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading text-xl"><CreditCard aria-hidden="true" className="size-5" /> Order summary</CardTitle>
          <CardDescription>One-time purchase · USD</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-1 flex-col gap-4">
          <div className="flex flex-col gap-3 text-sm tabular-nums" aria-live="polite">
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Credits</span>
              <span className="font-semibold">{quote ? quote.credits.toLocaleString() : "—"}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Subtotal</span>
              <span>{quote ? formatPackPrice(quote.subtotalMinor, quote.currency) : "—"}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted-foreground">Block discount{quote && quote.discountedCredits > 0 ? ` (${quote.discountedCredits.toLocaleString()} credits)` : ""}</span>
              <span className="font-medium text-primary">{quote ? `${quote.discountMinor > 0 ? "−" : ""}${formatPackPrice(quote.discountMinor, quote.currency)}` : "—"}</span>
            </div>
            <Separator />
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-medium">Total</span>
              <span className="font-heading text-3xl font-semibold tracking-tight">{quote ? formatPackPrice(quote.amountMinor, quote.currency) : "—"} <span className="text-sm text-muted-foreground">USD</span></span>
            </div>
          </div>
          <p className="flex items-start gap-2 text-sm text-muted-foreground"><LockKeyhole className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> Checkout is not live. You can save a draft for review; no payment will be taken or credits added.</p>
          {message && <p role="status" className="text-sm text-primary">{message}</p>}
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          {isLoaded && !isSignedIn && <Link href="/sign-in" className={buttonVariants({ variant: "outline" })}>Sign in to prepare an order</Link>}
          {isLoaded && isSignedIn && (!orgId || orgRole !== "org:admin") && <p className="text-sm text-muted-foreground">Choose an organization where you are an administrator to prepare an order.</p>}
        </CardContent>
        {canPrepare && (
          <CardFooter className="flex flex-wrap gap-2">
            <Button size="lg" onClick={prepare} disabled={!quote || busy || Boolean(message)}>{busy ? "Saving…" : message ? "Draft saved" : "Save draft order"}</Button>
            <Link href="/credits" className={buttonVariants({ variant: "ghost", size: "lg" })}>View credits</Link>
          </CardFooter>
        )}
      </Card>
    </div>
  )
}
