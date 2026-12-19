import { currentCustomer, savedDesignIds } from "@/lib/customers"
import { IdeaDetail } from "./idea-detail"

export default async function DesignIdeaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const customer = await currentCustomer()
  const saved = customer ? await savedDesignIds(customer.id) : null
  return <IdeaDetail key={id} id={id} saved={saved} />
}
