"use client"

import { useEffect, useSyncExternalStore } from "react"
import { useAuth } from "@clerk/nextjs"

let balance: number | null = null
let activeOrgId: string | null = null
let balanceOrgId: string | null = null
const listeners = new Set<() => void>()

function setBalance(next: number | null, orgId: string | null = null) {
  balance = next
  balanceOrgId = orgId
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** Only the latest load may write, so a slow one cannot undo a newer one. */
let latestLoad = 0

/** Reloads the active organization's credit balance. */
export async function refreshCredits() {
  const orgId = activeOrgId
  if (!orgId) return
  const load = ++latestLoad
  try {
    const response = await fetch("/api/credits", { cache: "no-store" })
    const result: { balance: number; orgId: string } | null = response.ok
      ? await response.json()
      : null
    if (load === latestLoad && orgId === activeOrgId) {
      setBalance(result?.orgId === orgId ? result.balance : null, orgId)
    }
  } catch {
    // Offline or interrupted; the balance already shown stays.
  }
}

/** The active organization's credits, or null while unknown or signed out. */
export function useCredits() {
  const { orgId } = useAuth()

  useEffect(() => {
    const nextOrgId = orgId ?? null
    if (nextOrgId !== activeOrgId) {
      // Drop any response or visible balance from another organization immediately.
      latestLoad++
      activeOrgId = nextOrgId
      setBalance(null, nextOrgId)
    }
    if (nextOrgId) void refreshCredits()
  }, [orgId])

  return useSyncExternalStore(
    subscribe,
    () => balanceOrgId === orgId ? balance : null,
    () => null
  )
}
