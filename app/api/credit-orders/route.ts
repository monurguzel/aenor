import { auth } from "@clerk/nextjs/server"
import { parsePackSelection } from "@/lib/credit-packs"
import { listCreditOrders, prepareCreditOrder } from "@/lib/server/credit-orders"

const noStore = { "Cache-Control": "private, no-store" }

export async function GET() {
  const { userId, orgId } = await auth()
  if (!userId) return Response.json({ error: "Sign in first." }, { status: 401, headers: noStore })
  if (!orgId) return Response.json({ error: "Choose an organization first." }, { status: 403, headers: noStore })
  return Response.json({ orders: await listCreditOrders(orgId), orgId, checkoutEnabled: false }, { headers: noStore })
}

/** Only an organization admin can prepare a draft; never accepts payment or grants credits. */
export async function POST(request: Request) {
  const { userId, orgId, orgRole } = await auth()
  if (!userId) return Response.json({ error: "Sign in first." }, { status: 401, headers: noStore })
  if (!orgId || orgRole !== "org:admin") return Response.json({ error: "An organization administrator must prepare the order." }, { status: 403, headers: noStore })
  const site = request.headers.get("sec-fetch-site")
  if ((site && site !== "same-origin") || !request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ error: "Invalid request." }, { status: 400, headers: noStore })
  }
  const body = await request.json().catch(() => null)
  const pack = parsePackSelection(body)
  if (!pack) return Response.json({ error: "Enter a whole number from 1 to 1,000 credits." }, { status: 400, headers: noStore })
  try {
    // The client may have changed its active organization while the pricing view was open.
    if (body.orgId !== orgId) return Response.json({ error: "Organization changed. Please review your order again." }, { status: 409, headers: noStore })
    const order = await prepareCreditOrder({ userId, orgId }, pack)
    return Response.json({ order, orgId, checkoutEnabled: false }, { headers: noStore })
  } catch (error) {
    console.error("Failed to prepare credit order", error)
    return Response.json({ error: "Could not prepare your order. Please try again." }, { status: 500, headers: noStore })
  }
}
