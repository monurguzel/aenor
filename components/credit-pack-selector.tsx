"use client"

import { useState } from "react"
import Link from "next/link"
import { useAuth } from "@clerk/nextjs"
import { ArrowRight, CreditCard, LockKeyhole } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CREDIT_PACKS, formatPackPrice, type CreditPack } from "@/lib/credit-packs"

export function CreditPackSelector() {
  const { isLoaded, isSignedIn, orgId, orgRole } = useAuth()
  // Reset selections and responses when the active organization changes.
  return <PackSelection key={orgId ?? "visitor"} orgId={orgId} isLoaded={isLoaded} isSignedIn={isSignedIn} orgRole={orgRole} />
}

function PackSelection({ orgId, isLoaded, isSignedIn, orgRole }: {
  orgId: string | null | undefined
  isLoaded: boolean
  isSignedIn: boolean | undefined
  orgRole: string | null | undefined
}) {
  const [selected, setSelected] = useState<CreditPack | null>(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const canPrepare = isLoaded && isSignedIn && orgId && orgRole === "org:admin"

  async function prepare() {
    if (!selected || !canPrepare || busy) return
    setBusy(true)
    setError("")
    setMessage("")
    try {
      const response = await fetch("/api/credit-orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packId: selected.id, orgId }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error ?? "Could not prepare order.")
      if (result.orgId !== orgId || result.checkoutEnabled !== false || result.order?.status !== "draft") throw new Error("Unexpected order response. Please refresh your credits.")
      setMessage(`Draft saved for ${result.order.credits.toLocaleString()} credits. No payment was taken and no credits were added.`)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not prepare order.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        {CREDIT_PACKS.map((pack) => (
          <Card key={pack.id} className="flex h-full flex-col">
            <CardHeader>
              <CardTitle className="font-heading text-xl">{pack.name}</CardTitle>
              <CardDescription>{pack.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-5">
              <div>
                <p className="font-heading text-4xl font-semibold tracking-tight">{formatPackPrice(pack.amountMinor, pack.currency)}</p>
                <p className="mt-1 text-sm text-muted-foreground">USD · One-time purchase</p>
              </div>
              <Separator />
              <div>
                <p className="font-heading text-2xl font-semibold tabular-nums">{pack.credits.toLocaleString()} credits</p>
                <p className="mt-1 text-sm text-muted-foreground">Shared across your organization&apos;s image, video and audio tools.</p>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant={selected?.id === pack.id ? "default" : "outline"} size="lg" className="w-full" disabled={busy} onClick={() => { setSelected(pack); setMessage(""); setError("") }} aria-pressed={selected?.id === pack.id}>
                {selected?.id === pack.id ? "Selected" : "Review package"}<ArrowRight data-icon="inline-end" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      {selected && (
        <Card className="w-full max-w-2xl self-center">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl"><CreditCard aria-hidden="true" className="size-5" /> Order review</CardTitle>
            <CardDescription>{selected.name} · {selected.credits.toLocaleString()} generation credits</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-muted-foreground">Illustrative total</span>
              <span className="font-heading text-2xl font-semibold tabular-nums">{formatPackPrice(selected.amountMinor, selected.currency)} USD</span>
            </div>
            <Separator />
            <p className="flex items-start gap-2 text-sm text-muted-foreground"><LockKeyhole className="mt-0.5 size-4 shrink-0" aria-hidden="true" /> Checkout is not live. You can save a draft for review; no card details, payment or credits will be processed.</p>
            {message && <p role="status" className="text-sm text-primary">{message}</p>}
            {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
            {isLoaded && !isSignedIn && <Link href="/sign-in" className={buttonVariants({ variant: "outline" })}>Sign in to prepare an order</Link>}
            {isLoaded && isSignedIn && (!orgId || orgRole !== "org:admin") && <p className="text-sm text-muted-foreground">Choose an organization where you are an administrator to prepare an order.</p>}
          </CardContent>
          {canPrepare && (
            <CardFooter className="flex flex-wrap gap-2">
              <Button size="lg" onClick={prepare} disabled={busy || Boolean(message)}>{busy ? "Saving…" : message ? "Draft saved" : "Save draft order"}</Button>
              <Link href="/credits" className={buttonVariants({ variant: "ghost", size: "lg" })}>View credits</Link>
            </CardFooter>
          )}
        </Card>
      )}
    </div>
  )
}
