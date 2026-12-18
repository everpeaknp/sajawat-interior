import { currentCustomer } from "@/lib/customers"

// Keep the public pages static. The header only needs to know which link to show.
export async function GET() {
  return Response.json({ signedIn: Boolean(await currentCustomer()) }, {
    headers: { "Cache-Control": "private, no-store" },
  })
}
