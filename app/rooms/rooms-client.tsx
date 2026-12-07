"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { RoomCard } from "@/components/rooms/room-card"

interface RoomsClientProps {
  rooms: readonly {
    id: string
    title: string
    description: string
    image: string
    category: string
    tags?: readonly string[]
  }[]
}

type Room = RoomsClientProps["rooms"][number]

const roomCategories: {
  id: string
  label: string
  matches: (room: Room) => boolean
}[] = [
  { id: "all", label: "All", matches: () => true },
  { id: "living", label: "Living Areas", matches: (room) => room.category === "living" },
  { id: "bedrooms", label: "Bedrooms", matches: (room) => room.category === "bedroom" },
  { id: "kitchen-dining", label: "Kitchen & Dining", matches: (room) => room.category === "kitchen" },
  { id: "bathrooms", label: "Bathrooms", matches: (room) => room.category === "bathroom" },
  { id: "workspaces", label: "Workspaces", matches: (room) => room.category === "office" },
  {
    id: "commercial",
    label: "Commercial",
    matches: (room) => room.category === "commercial" || room.id === "office-space",
  },
]

export default function RoomsClient({ rooms }: RoomsClientProps) {
  const router = useRouter()
  const [activeCategory, setActiveCategory] = useState("all")

  const handleLearnMore = (room: Room) => {
    const routeMap: Record<string, string> = {
      "living-room": "/rooms/living-room",
      "dining-room": "/rooms/dining-room",
      "family-room": "/rooms/family-room",
      bedroom: "/rooms/bedroom",
      "master-suite": "/rooms/master-suite",
      "home-office": "/rooms/home-office",
      "kids-room": "/rooms/kids-room",
      kitchen: "/rooms/kitchen",
      bathroom: "/rooms/bathroom",
      "laundry-room": "/rooms/laundry-room",
      cafe: "/rooms/cafe",
      restaurant: "/rooms/restaurant",
      "office-space": "/rooms/office-space",
    }

    const route = routeMap[room.id]
    if (route) {
      router.push(route)
    }
  }

  const selectedCategory = roomCategories.find((category) => category.id === activeCategory)
  const filteredRooms = rooms.filter((room) => selectedCategory?.matches(room))

  return (
    <div className="grid gap-10 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-14">
      <nav aria-label="Filter rooms by category" className="min-w-0">
        <p className="mb-4 hidden text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 lg:block">
          Browse by room
        </p>
        <div className="flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-28 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
          {roomCategories.map((category) => {
            const count = rooms.filter(category.matches).length
            const isActive = activeCategory === category.id

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={isActive}
                className={`group flex shrink-0 items-center justify-between gap-5 border px-4 py-3 text-left text-sm transition-colors duration-200 lg:w-full lg:border-x-0 lg:border-t-0 lg:px-0 ${
                  isActive
                    ? "border-[#e99816] bg-[#e99816] font-medium text-white lg:bg-transparent lg:text-[#bd7410]"
                    : "border-neutral-200 bg-white text-neutral-600 hover:border-[#e99816] hover:text-[#bd7410] lg:bg-transparent"
                }`}
              >
                <span>{category.label}</span>
                <span
                  className={`text-xs tabular-nums ${
                    isActive ? "text-white/80 lg:text-[#bd7410]" : "text-neutral-400"
                  }`}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            )
          })}
        </div>
      </nav>

      <div className="min-w-0">
        <div className="mb-5 flex items-center justify-between border-b border-neutral-300 pb-4">
          <h3 className="text-sm font-medium text-neutral-800">
            {selectedCategory?.label ?? "All"}
          </h3>
          <p aria-live="polite" className="text-xs tracking-wide text-neutral-500">
            {String(filteredRooms.length).padStart(2, "0")} spaces
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} onLearnMore={handleLearnMore} />
          ))}
        </div>
      </div>
    </div>
  )
}
