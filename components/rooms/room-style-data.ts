import { bathroomStyles } from "@/components/rooms/bathroom-styles"
import { bedroomStyles } from "@/components/rooms/bedroom-styles"
import { cafeStyles } from "@/components/rooms/cafe-styles"
import { diningRoomStyles } from "@/components/rooms/dining-room-styles"
import { familyRoomStyles } from "@/components/rooms/family-room-styles"
import { homeOfficeStyles } from "@/components/rooms/home-office-styles"
import { kitchenStyles } from "@/components/rooms/kitchen-styles"
import { laundryRoomStyles } from "@/components/rooms/laundry-room-styles"
import { livingRoomStyles } from "@/components/rooms/living-room-styles"
import { masterSuiteStyles } from "@/components/rooms/master-suite-styles"
import { officeSpaceStyles } from "@/components/rooms/office-space-styles"
import { restaurantStyles } from "@/components/rooms/restaurant-styles"

export interface RoomStyle {
  slug: string
  title: string
  image: string
  detail: string
  description: string
  gallery: readonly {
    image: string
    alt: string
  }[]
}

const stylesByRoom: Record<string, readonly RoomStyle[]> = {
  "living-room": livingRoomStyles,
  "family-room": familyRoomStyles,
  lounge: livingRoomStyles,
  "entertainment-room": livingRoomStyles,
  bedroom: bedroomStyles,
  "master-suite": masterSuiteStyles,
  "guest-bedroom": bedroomStyles,
  "kids-room": bedroomStyles,
  "single-bedroom": bedroomStyles,
  kitchen: kitchenStyles,
  "open-kitchen": kitchenStyles,
  "kitchen-dining-area": kitchenStyles,
  "dining-room": diningRoomStyles,
  bathroom: bathroomStyles,
  "master-bathroom": bathroomStyles,
  "guest-bathroom": bathroomStyles,
  "powder-room": bathroomStyles,
  "home-office": homeOfficeStyles,
  "study-room": homeOfficeStyles,
  "creative-workspace": homeOfficeStyles,
  "office-space": officeSpaceStyles,
  cafe: cafeStyles,
  restaurant: restaurantStyles,
  "hotel-lobby": restaurantStyles,
  "office-reception": officeSpaceStyles,
  "laundry-room": laundryRoomStyles,
}

export function getRoomStyles(roomType: string): readonly RoomStyle[] {
  const styles = stylesByRoom[roomType]
  if (!styles) throw new Error(`Missing style collection for room: ${roomType}`)
  return styles
}
