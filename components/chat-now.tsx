import { MessageCircle } from "lucide-react"
import { whatsappNumber } from "@/lib/consultation"

export function ChatNow({ floating = false }: { floating?: boolean }) {
  if (!whatsappNumber) return null
  return (
    <a href={"https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent("Hello Sajawat Interiors, I’d like to discuss my space.")}
      target="_blank" rel="noopener noreferrer" aria-label="Chat now on WhatsApp"
      className={floating
        ? "floating-chat fixed bottom-8 left-5 z-40 inline-flex items-center gap-2 rounded-full bg-foreground p-3 text-sm font-medium text-white hover:bg-stone-700"
        : "inline-flex items-center gap-2 text-sm font-medium text-[#11694b] underline underline-offset-4"}>
      <MessageCircle size={floating ? 23 : 18}/><span className={floating ? "sr-only" : ""}>Chat Now</span>
    </a>
  )
}
