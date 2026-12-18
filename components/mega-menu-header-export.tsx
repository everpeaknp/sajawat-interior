import { designIdeasItems } from "@/lib/design-ideas-data"
import { rooms } from "@/lib/rooms-data-custom"
import { HeaderClient } from "./header-client"
import type { NavItem } from "./nav-types"

function roomLinks(ids: string[]) {
  return ids.flatMap(id => {
    const room = rooms.find(item => item.id === id)
    return room ? [{ label: room.id === "cafe" ? "Café" : room.title, href: "/rooms/" + id, image: room.image }] : []
  })
}

function ideaLinks(category: string) {
  return designIdeasItems.filter(item => item.category === category).map(item => ({
    label: item.title, image: item.src,
    href: "/design-ideas/" + (category === "style" ? "style/" + item.style :
      category === "location" ? "location/" + item.location : item.id),
  }))
}

const navigation: NavItem[] = [
  {
    label: "Rooms", href: "/rooms", overview: "Explore all rooms", image: "/images/luxury-living-room.png",
    columns: [
      { heading: "Living & dining", links: roomLinks(["living-room", "family-room", "kitchen", "dining-room", "lounge"]) },
      { heading: "Private spaces", links: roomLinks(["bedroom", "master-suite", "kids-room", "bathroom", "guest-bedroom"]) },
      { heading: "Work & hospitality", links: roomLinks(["home-office", "office-space", "cafe", "restaurant"]) },
    ],
  },
  {
    label: "Services", href: "/services", overview: "All services", image: "/images/hero-interior-right-1.png",
    columns: [
      { heading: "By project", links: [
        { label: "Residential interiors", href: "/services/residential-interior", image: "/design-ideas/nepali-minimalist.jpg" },
        { label: "Offices & workspaces", href: "/services/office-workspace", image: "/images/rooms/office-space-1.jpeg" },
        { label: "Hospitality & cafés", href: "/services/hospitality-cafe", image: "/images/rooms/cafe-1.jpeg" },
        { label: "Retail design", href: "/services/retail-design" },
      ] },
      { heading: "Design & styling", links: [
        { label: "Space planning", href: "/services/space-planning", image: "/images/hero-interior-left-2.png" },
        { label: "Custom design", href: "/services/custom-design", image: "/images/hero-interior-right-1.png" },
        { label: "Furniture styling", href: "/services/furniture-styling", image: "/images/luxury-living-room.png" },
        { label: "Accessory styling", href: "/services/accessory-styling", image: "/design-ideas/nepali-biophilic.jpg" },
        { label: "Art selection", href: "/services/art-selection", image: "/design-ideas/mongolian-modern.jpg" },
      ] },
      { heading: "Plan your project", links: [
        { label: "Our process", href: "/services#timing" },
        { label: "Pricing & packages", href: "/services#pricing" },
        { label: "Payment options", href: "/services#payment" },
        { label: "Book a consultation", href: "/contact" },
      ] },
    ],
  },
  {
    label: "Design Ideas", href: "/design-ideas", overview: "All design ideas", image: "/design-ideas/nepali-biophilic.jpg",
    columns: [
      { heading: "By style", links: ideaLinks("style") },
      { heading: "By location", links: ideaLinks("location") },
      { heading: "Mood boards", links: ideaLinks("mood") },
    ],
  },
]

export function Header() {
  return <HeaderClient navItems={navigation} />
}
