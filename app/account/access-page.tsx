import Image from "next/image"
import { redirect } from "next/navigation"
import { currentCustomer } from "@/lib/customers"
import { AccessForm } from "./access-form"

export async function AccessPage({ register = false }: { register?: boolean }) {
  if (await currentCustomer()) redirect("/profile")
  return (
    <main className="grid min-h-svh pt-(--header-height) lg:grid-cols-2">
      <div data-arrive="frame" className="relative hidden overflow-hidden bg-(--paper) lg:block">
        <Image src={register ? "/images/hero-interior-right-1.png" : "/images/hero-interior-left-1.png"}
          alt="" fill sizes="50vw" className="object-cover" priority />
      </div>
      <div className="flex items-center justify-center px-6 py-14 md:px-16">
        <AccessForm register={register} />
      </div>
    </main>
  )
}
