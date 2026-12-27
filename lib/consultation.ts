export const projectTypes = ["Residential interior", "Office or workspace", "Hospitality or café", "Furniture and styling"] as const
export const meetingTypes = ["Consultation", "Site visit"] as const
export const leadStages = ["New", "Contacted", "Scheduled", "Won", "Closed"] as const
export const studioAddress = "BP Marga, Pokhara, Nepal"
export const studioEmail = "hello@sajawatinterior.com"
const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/[ +()-]/g, "")
export const whatsappNumber = /^[1-9]\d{7,14}$/.test(number) ? number : ""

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
    includes: ["Furniture sizes", "Materials and finishes", "Storage requirements"],
  },
  {
    id: "space-planning", category: "Planning & installation",
    title: "Space planning", image: "/images/hero-interior-left-2.png", path: "/services/space-planning",
    description: "Compare layouts before committing to a renovation or buying new furniture.",
    includes: ["Room dimensions", "Furniture arrangements", "Storage and lighting"],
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
    title: "Complete interiors", image: "/images/instagram/primary-bedroom.jpg",
    description: "Discuss interior work for your home, from individual rooms to the whole space.",
    includes: ["Room requirements", "Furniture and finishes", "Project scope and budget"],
  },
  {
    id: "renovation", category: "Planning & installation",
    title: "Renovation", image: "/images/studio/site-visit.webp",
    description: "Rework an existing room or home, from the layout and wiring to walls, floors and furniture.",
    includes: ["Site measurement and condition check", "Layout, wiring and plumbing changes", "New finishes and furniture"],
  },
].map(service => ({ ...service, booking: `/contact?service=${service.id}` }))

export const quoteServices = coreServices.filter(service =>
  ["modular-kitchens", "custom-furniture", "turnkey-interiors", "renovation"].includes(service.id)
)
export const quoteNote = "Share your requirements with Sajawat Interiors for a project-specific quotation and payment details."
