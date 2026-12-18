import Link from "next/link"
import { Check, ArrowRight } from "lucide-react"
import { FooterSection } from "@/components/sections/footer-section"

type Package = {
  id: number
  name: string
  description: string
  price: string
  currency: string
  final_price: string
  features: string[]
  featured: boolean
  order: number
}

const FALLBACK_PACKAGES: Package[] = [
  { id: 1, name: "Consultation", description: "Talk through your plans with a designer.", price: "5000", currency: "NPR", final_price: "NPR 5,000", features: ["60-minute consultation", "Design assessment", "Recommendations", "Follow-up call"], featured: false, order: 1 },
  { id: 2, name: "Space Planning", description: "Plan furniture, lighting and walking routes.", price: "15000", currency: "NPR", final_price: "NPR 15,000", features: ["Floor plan design", "Furniture layout", "Lighting plan", "2 revisions"], featured: false, order: 2 },
  { id: 3, name: "3D Visualization", description: "See your rooms from several angles before work starts.", price: "25000", currency: "NPR", final_price: "NPR 25,000", features: ["3D modeling", "Rendering", "Virtual walkthrough", "Multiple angles"], featured: true, order: 3 },
]

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">
        {/* Hero */}
        <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-(--paper)">
          <div className="mx-auto max-w-7xl px-6 md:px-10 text-center">
            <h1 className="mb-6 page-title">Pricing Options</h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground font-normal">
              Compare the cost of a consultation, a floor plan and a 3D walkthrough.
            </p>
          </div>
        </section>

        {/* Packages grid */}
        <section className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div data-arrive="list" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {FALLBACK_PACKAGES.map(pkg => (
                <div
                  key={pkg.id}
                  className={`flex flex-col border-t bg-white py-7 ${pkg.featured ? "border-foreground" : "border-gray-200"}`}
                >
                  <h3 className="mb-2 text-xl font-medium text-foreground">{pkg.name}</h3>
                  <p className="mb-4 text-sm text-muted-foreground font-normal">{pkg.description}</p>
                  <div className="mb-6 text-3xl font-medium text-foreground">
                    {pkg.final_price || `${pkg.currency} ${Number(pkg.price).toLocaleString()}`}
                  </div>
                  <ul className="mb-8 space-y-3">
                    {(pkg.features || []).map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground font-normal">
                        <Check className="h-4 w-4 text-foreground flex-shrink-0" /> {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`mt-auto w-full flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium transition-colors ${
                      pkg.featured
                        ? "bg-foreground text-white hover:bg-stone-700"
                        : "border border-foreground text-foreground hover:bg-foreground hover:text-white"
                    }`}
                  >
                    Request a quote <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </div>
  )
}
