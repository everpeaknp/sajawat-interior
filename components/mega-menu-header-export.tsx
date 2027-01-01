import { designIdeasItems } from "@/lib/design-ideas-data"
import { roomFolders } from "@/lib/room-folders"
import { HeaderClient } from "./header-client"
import type { NavItem } from "./nav-types"

function roomLinks(...ids: string[]) {
  return ids.map(id => {
    const folder = roomFolders.find(item => item.id === id)!
    return { label: folder.title, href: "/rooms/" + id, image: folder.photos[0].src }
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
    label: "Rooms", href: "/rooms", overview: "Explore all rooms", image: "/images/work/living-03.jpg",
    columns: [
      { heading: "Living & dining", links: roomLinks("living-room", "dining-room") },
      { heading: "Cooking", links: roomLinks("kitchen") },
      { heading: "Private spaces", links: roomLinks("bedroom", "wardrobe-dressing") },
    ],
  },
  {
    label: "Services", href: "/services", overview: "All services", image: "/images/work/kitchen-01.jpg",
    columns: [
      { heading: "Interiors", links: [
        { label: "Modular kitchens", href: "/rooms/kitchen", image: "/images/work/kitchen-01.jpg" },
        { label: "Bedroom design", href: "/rooms/bedroom", image: "/images/work/bedroom-01.jpg" },
        { label: "Renovation", href: "/services#renovation", image: "/images/work/living-05.jpg" },
        { label: "Complete interiors", href: "/contact?service=turnkey-interiors", image: "/images/work/bedroom-03.jpg" },
      ] },
      { heading: "Design & styling", links: [
        { label: "Space planning", href: "/services/space-planning", image: "/images/work/dining-04.jpg" },
        { label: "Custom furniture", href: "/services/custom-design", image: "/images/work/dressing-01.jpg" },
        { label: "Furniture styling", href: "/services/furniture-styling", image: "/images/work/living-03.jpg" },
      ] },
      { heading: "Plan your project", links: [
        { label: "Room design", href: "/services#timing" },
        { label: "Pricing & packages", href: "/services#pricing" },
        { label: "Site visits", href: "/services#field-visit" },
        { label: "Book a consultation", href: "/contact" },
      ] },
    ],
  },
  {
    label: "Design Ideas", href: "/design-ideas", overview: "All design ideas", image: "/images/work/living-01.jpg",
    columns: [
      { heading: "Mood boards", links: ideaLinks("mood") },
      { heading: "Your own room", links: [
        { label: "Try furniture on your photo", href: "/design-ideas#studio" },
        { label: "Estimate your price", href: "/design-ideas#price-estimate" },
      ] },
    ],
  },
]

export function Header() {
  return <HeaderClient navItems={navigation} />
}
