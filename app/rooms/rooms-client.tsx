"use client"

import { useState } from "react"
import { FilterGrid } from "@/components/filter-grid"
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
  { id: "living", label: "Living Rooms", matches: (room) => room.category === "living" },
  { id: "bedrooms", label: "Bedrooms", matches: (room) => room.category === "bedroom" },
  { id: "kitchen-dining", label: "Kitchens & Dining", matches: (room) => room.category === "kitchen" },
  { id: "bathrooms", label: "Bathrooms", matches: (room) => room.category === "bathroom" },
  { id: "workspaces", label: "Workspaces", matches: (room) => room.category === "office" },
  {
    id: "commercial",
    label: "Commercial Spaces",
    matches: (room) => room.category === "commercial" || room.id === "office-space",
  },
]

export default function RoomsClient({ rooms }: RoomsClientProps) {
  const [activeCategory, setActiveCategory] = useState("all")

  const selectedCategory = roomCategories.find((category) => category.id === activeCategory)
  const filteredRooms = rooms.filter((room) => selectedCategory?.matches(room))

  return (
    <div className="grid gap-10 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-14">
      <nav aria-label="Filter rooms by category" className="min-w-0">
        <p className="mb-4 hidden text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 lg:block">
          Categories
        </p>
        <div className="flex flex-wrap gap-2 pb-2 lg:sticky lg:top-28 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
          {roomCategories.map((category) => {
            const count = rooms.filter(category.matches).length
            const isActive = activeCategory === category.id

            return (
              <button
                key={category.id}
                type="button"
                onClick={event => {
                  const menu = event.currentTarget.closest("nav")!
                  if (menu.getBoundingClientRect().top < 0) menu.scrollIntoView({ block: "start", behavior: "instant" })
                  setActiveCategory(category.id)
                }}
                aria-pressed={isActive}
                className={`group flex cursor-pointer shrink-0 items-center justify-between gap-2 border px-3 py-3 text-left text-sm transition-colors duration-200 lg:w-full lg:border-x-0 lg:border-t-0 lg:px-0 ${
                  isActive
                    ? "border-foreground bg-foreground font-medium text-white lg:bg-transparent lg:text-foreground"
                    : "border-neutral-200 bg-white text-neutral-600 hover:border-foreground hover:text-foreground lg:bg-transparent"
                }`}
              >
                <span>{category.label}</span>
                <span
                  className={`text-xs tabular-nums ${
                    isActive ? "text-current" : "text-neutral-400"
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
        <FilterGrid className="grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </FilterGrid>
      </div>
    </div>
  )
}
