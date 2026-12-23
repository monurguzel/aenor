/** Pure validation used after a provider-specific, authenticated payment notification. */
export type VerifiedCapture = {
  orderId: string
  provider: "oceanpayment"
  providerPaymentId: string
  status: "captured"
  amountMinor: number
  currency: string
}

export function matchesCapture(order: {
  id: string
  amountMinor: number
  currency: string
  provider: string
}, capture: VerifiedCapture) {
  return capture.provider === order.provider &&
    capture.status === "captured" &&
    typeof capture.providerPaymentId === "string" &&
    capture.providerPaymentId.trim().length > 0 &&
    capture.providerPaymentId.length <= 200 &&
    capture.orderId === order.id &&
    Number.isSafeInteger(capture.amountMinor) && capture.amountMinor > 0 &&
    capture.amountMinor === order.amountMinor && capture.currency === order.currency
}
