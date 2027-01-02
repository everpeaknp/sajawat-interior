import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { redirect } from "next/navigation"
import { currentCustomer } from "@/lib/customers"
import { AccessForm } from "./access-form"

export async function AccessPage({ register = false }: { register?: boolean }) {
  if (await currentCustomer()) redirect("/profile")
  return (
    <main className="relative grid min-h-svh lg:grid-cols-2">
      <Link href="/" className="absolute left-5 top-5 z-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-neutral-200 bg-white px-5 text-sm font-medium shadow-md hover:bg-neutral-100">
        <ArrowLeft size={17} aria-hidden /> Back to home
      </Link>
      <div data-arrive="frame" className="relative hidden overflow-hidden bg-(--paper) lg:block">
        <Image src={register ? "/images/work/kitchen-01.jpg" : "/images/work/living-01.jpg"}
          alt="" fill sizes="50vw" className="object-cover" priority />
      </div>
      <div className="flex items-center justify-center px-6 pb-14 pt-24 md:px-16 lg:pt-14">
        <AccessForm register={register} />
      </div>
    </main>
  )
}
