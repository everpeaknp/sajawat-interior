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

export const coreServices = [
  {
    id: "modular-kitchens", category: "Rooms",
    title: "Modular kitchens", image: "/images/luxury-kitchen.png", path: "/rooms/kitchen",
    description: "Plan a modular or semi-modular kitchen around how you cook, store and serve food.",
    includes: ["Worktop and appliance layout", "Cabinet and drawer sizes", "Finishes and hardware"],
  },
  {
    id: "custom-furniture", category: "Furniture",
    title: "Custom furniture", image: "/images/instagram/wardrobe.jpg", path: "/services/custom-design",
    description: "Fit a wardrobe, dressing table or desk to the space you have and the things you need to store.",
    includes: ["Dimensions and design drawings", "Material, finish and hardware selection", "Fabrication and installation planning"],
  },
  {
    id: "space-planning", category: "Planning & installation",
    title: "Space planning", image: "/images/hero-interior-left-2.png", path: "/services/space-planning",
    description: "Compare layouts before committing to a renovation or buying new furniture.",
    includes: ["Measured floor plan", "Furniture and circulation layouts", "Storage and lighting zones"],
  },
  {
    id: "bedroom-design", category: "Rooms",
    title: "Bedroom design", image: "/images/instagram/bedside.jpg", path: "/rooms/bedroom",
    description: "Make room for bedside tables, built-in storage and a dressing area without crowding the bed.",
    includes: ["Bed and wardrobe placement", "Headboard and wall finishes", "Bedside and mirror lighting"],
  },
  {
    id: "furniture-styling", category: "Furniture",
    title: "Furniture styling", image: "/images/instagram/timber-seating.jpg", path: "/services/furniture-styling",
    description: "Choose seating, tables and fabrics that work with the furniture you already own.",
    includes: ["Furniture selection", "Seating arrangements", "Upholstery and colour combinations"],
  },
  {
    id: "turnkey-interiors", category: "Planning & installation",
    title: "Turnkey interiors", image: "/design-ideas/mongolian-modern.jpg",
    description: "Work with one team from the first concept through the final handover.",
    includes: ["Design concept and budget review", "Sourcing and contractor coordination", "Site supervision, styling and handover"],
  },
].map(service => ({ ...service, booking: `/contact?service=${service.id}` }))
