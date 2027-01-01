import Link from "next/link"
import { ArrowRight, CalendarDays, ReceiptText } from "lucide-react"

// The two next steps from any room: see prices, or book a visit.
export function RoomActions({ room }: { room: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Link href={"/pricing?room=" + room} className="button-primary">
        <ReceiptText size={17} aria-hidden /> Price list <ArrowRight size={17} aria-hidden />
      </Link>
      <Link href={"/contact?room=" + room} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-foreground/25 bg-white px-6 text-sm font-medium hover:border-foreground">
        <CalendarDays size={17} aria-hidden /> Book consultation
      </Link>
    </div>
  )
}
