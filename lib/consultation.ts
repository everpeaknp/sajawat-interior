import { pricingData } from "./pricing-data"

export const projectTypes = ["Residential interior", "Office or workspace", "Hospitality or café", "Furniture and styling"] as const
export const meetingTypes = ["Consultation", "Site visit"] as const
export const leadStages = ["New", "Contacted", "Scheduled", "Won", "Closed"] as const
export const studioAddress = "BP Marga, Pokhara, Nepal"
export const studioEmail = "hello@sajawatinterior.com"
const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/[ +()-]/g, "")
export const whatsappNumber = /^[1-9]\d{7,14}$/.test(number) ? number : ""
const visit = pricingData.services.find(service => service.id === "site-visit")!
export const visitFee = "NPR " + visit.minPrice.toLocaleString("en-US") + "–" + visit.maxPrice.toLocaleString("en-US")

export function todayInNepal() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kathmandu" }).format(new Date())
}

export const visitSteps = [
  { title: "Request a date", description: "Share the site address, rooms and preferred date. We’ll call to agree on a time and confirm the visit fee before travelling." },
  { title: "Prepare the space", description: "Arrange access to each room and any required building permissions. Bring available floor plans, inspiration photos and a rough budget." },
  { title: "Walk through together", description: "Show the designer what works, what you’d like to change and any furniture or finishes you want to keep." },
  { title: "Measurements and photos", description: "We measure key dimensions, note daylight and existing fixtures, and photograph the space with your permission." },
  { title: "Review the recommendations", description: "Allow 3–5 days after the visit for measurements, observations and initial recommendations. We then review the scope together before preparing a quotation." },
]

export const coreServices = [
  {
    title: "Space planning", image: "/images/hero-interior-left-2.png", path: "/services/space-planning",
    description: "Compare layouts before committing to a renovation or buying new furniture.",
    includes: ["Measured floor plan", "Furniture and circulation layouts", "Storage and lighting zones"],
  },
  {
    title: "Custom furniture", image: "/images/hero-interior-right-1.png", path: "/services/custom-design",
    description: "Fit wardrobes, modular kitchen cabinets and individual pieces to your room.",
    includes: ["Dimensions and design drawings", "Material, finish and hardware selection", "Fabrication and installation planning"],
  },
  {
    title: "Turnkey interiors", image: "/design-ideas/mongolian-modern.jpg", path: "/contact?service=2",
    description: "Work with one team from the first concept through the final handover.",
    includes: ["Design concept and budget review", "Sourcing and contractor coordination", "Site supervision, styling and handover"],
  },
]
