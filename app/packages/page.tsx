import Link from "next/link"

import { FooterSection } from "@/components/sections/footer-section"
import { Check, ArrowRight } from "lucide-react"

export default function PackagesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="pt-36 pb-16 md:pt-44 md:pb-20 bg-(--paper)">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="text-center">
              <h1 className="mb-6 page-title">
                Design Packages
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                Compare the drawings, revisions and support included for one room, several rooms or a whole home.
              </p>
            </div>
          </div>
        </section>

        {/* Packages Section */}
        <section className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div data-arrive="list" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {[
                {
                  name: "Essential",
                  price: "Rs. 75,000",
                  description: "One room, from layout to finishes.",
                  features: [
                    "Full room design",
                    "Material selection",
                    "Furniture recommendations",
                    "2 design concepts",
                    "1 revision round",
                    "Email support"
                  ],
                  popular: false
                },
                {
                  name: "Professional",
                  price: "Rs. 2,00,000",
                  description: "Several rooms with a shared material palette.",
                  features: [
                    "Multi-room design",
                    "3D visualization",
                    "Material sourcing",
                    "5 design concepts",
                    "3 revision rounds",
                    "Project coordination",
                    "Priority support"
                  ],
                  popular: true
                },
                {
                  name: "Premium",
                  price: "Rs. 5,00,000",
                  description: "A whole home, including installation.",
                  features: [
                    "Full home design",
                    "Complete 3D walkthrough",
                    "Turnkey execution",
                    "Unlimited concepts",
                    "Unlimited revisions",
                    "Dedicated project manager",
                    "On-site supervision",
                    "24/7 support"
                  ],
                  popular: false
                }
              ].map((plan, index) => (
                <div
                  key={index}
                  className={`flex flex-col border-t bg-white py-7 ${
                    plan.popular
                      ? 'border-foreground'
                      : 'border-gray-200'
                  }`}
                >
                  <h3 className="mb-2 text-xl font-medium text-foreground">
                    {plan.name}
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                  <div className="mb-6 text-3xl font-medium text-foreground">
                    {plan.price}
                  </div>
                  <ul className="mb-8 space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <Check className="h-4 w-4 text-foreground" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className={`mt-auto w-full flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium transition-colors ${
                      plan.popular
                        ? 'bg-foreground text-white hover:bg-stone-700'
                        : 'border border-gray-300 text-foreground hover:bg-(--paper)'
                    }`}
                  >
                    Discuss this package
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-24 bg-(--paper)">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <div className="mb-16 text-center">
              <h2 className="mb-4 section-title">
                How It Works
              </h2>
              <p className="mx-auto max-w-2xl text-base text-muted-foreground">
                From your first meeting to the day we hand over the keys.
              </p>
            </div>

            <div data-arrive="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Consultation", description: "We discuss the rooms, budget and schedule." },
                { step: "02", title: "Design", description: "You review layouts, materials and colours." },
                { step: "03", title: "Execution", description: "The agreed drawings guide the work on site." },
                { step: "04", title: "Delivery", description: "We walk through the finished rooms with you." },
              ].map((item, index) => (
                <div
                  key={index}
                  className="border-t border-stone-300 py-6"
                >
                  <div className="mb-4 text-4xl font-normal text-foreground">
                    {item.step}
                  </div>
                  <h3 className="mb-2 text-lg font-medium text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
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