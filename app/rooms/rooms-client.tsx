"use client"

import { useEffect, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { RoomCard } from "@/components/rooms/room-card"

const roomCategories = [
  { id: "all", label: "All" },
  { id: "home", label: "Home Spaces" },
  { id: "family", label: "Family & Work" },
  { id: "business", label: "Commercial" },
]

interface RoomsClientProps {
  rooms: readonly {
    id: string
    title: string
    description: string
    image: string
    filter?: string
    tags?: readonly string[]
    height?: "large" | "wide" | "tall" | "medium" | "small"
  }[]
}

export default function RoomsClient({ rooms }: RoomsClientProps) {
  const router = useRouter()
  const gridRef = useRef<HTMLDivElement>(null)
  const [activeCategory, setActiveCategory] = useState("all")

  const handleLearnMore = (room: any) => {
    // Map room IDs to their dedicated page routes
    const routeMap: Record<string, string> = {
      'living-room': '/rooms/living-room',
      'dining-room': '/rooms/dining-room',
      'family-room': '/rooms/family-room',
      'bedroom': '/rooms/bedroom',
      'master-suite': '/rooms/master-suite',
      'home-office': '/rooms/home-office',
      'kids-room': '/rooms/kids-room',
      'kitchen': '/rooms/kitchen',
      'bathroom': '/rooms/bathroom',
      'laundry-room': '/rooms/laundry-room',
      'cafe': '/rooms/cafe',
      'restaurant': '/rooms/restaurant',
      'office-space': '/rooms/office-space',
    }

    const route = routeMap[room.id]
    if (route) {
      router.push(route)
    }
  }

  const filteredRooms = activeCategory === "all"
    ? rooms
    : rooms.filter((room) => room.filter === activeCategory)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const cards = Array.from(grid.children).filter(
      (card): card is HTMLElement => card instanceof HTMLElement,
    )

    const updateMasonry = () => {
      cards.forEach((card) => {
        card.style.gridColumn = ""
        card.style.gridRow = ""
      })

      const styles = getComputedStyle(grid)
      const rowHeight = parseFloat(styles.gridAutoRows)
      const rowGap = parseFloat(styles.rowGap)
      const rowStep = rowHeight + rowGap
      const columnCount = styles.gridTemplateColumns
        .split(/\s+/)
        .filter((width) => parseFloat(width) > 16).length
      const measurements = cards.map((card) => ({
        card,
        height: card.getBoundingClientRect().height,
        gridColumnSpan: card.classList.contains("col-span-2") ? 2 : 1,
        columnSpan: Math.min(card.classList.contains("col-span-2") ? 2 : 1, columnCount),
      }))
      const items = measurements.map((item) => ({
        ...item,
        rowSpan: Math.ceil((item.height + rowGap) / rowStep),
      }))
      const columnEnds = Array<number>(columnCount).fill(0)
      const placementLookahead = 3

      const findColumnStart = (
        itemIndex: number,
        ends: number[],
        depth: number,
      ): { start: number; gap: number; height: number; spread: number } => {
        if (depth === 0 || itemIndex === items.length) {
          const height = Math.max(...ends)
          return { start: -1, gap: 0, height, spread: height - Math.min(...ends) }
        }

        const item = items[itemIndex]
        let best: { start: number; gap: number; height: number; spread: number } | undefined
        if (columnCount < item.columnSpan) {
          throw new Error("Rooms masonry grid has fewer columns than a room card span.")
        }

        for (let start = 0; start <= columnCount - item.columnSpan; start += 1) {
          const row = Math.max(...ends.slice(start, start + item.columnSpan))
          const nextEnds = ends.slice()
          for (let column = start; column < start + item.columnSpan; column += 1) {
            nextEnds[column] = row + item.rowSpan
          }

          const future = findColumnStart(itemIndex + 1, nextEnds, depth - 1)
          const gap = future.gap + ends
            .slice(start, start + item.columnSpan)
            .reduce((total, end) => total + row - end, 0)
          const candidate = {
            start,
            gap,
            height: future.height,
            spread: future.spread,
          }

          if (
            !best ||
            candidate.gap < best.gap ||
            (candidate.gap === best.gap && candidate.height < best.height) ||
            (candidate.gap === best.gap && candidate.height === best.height && candidate.spread < best.spread)
          ) {
            best = candidate
          }
        }

        if (!best) {
          throw new Error("Unable to place a room card in the masonry grid.")
        }
        return best
      }

      items.forEach((item, index) => {
        const columnStart = findColumnStart(index, columnEnds, placementLookahead).start
        const rowStart = Math.max(...columnEnds.slice(columnStart, columnStart + item.columnSpan))

        item.card.style.gridColumn = `${columnStart + 1} / span ${item.gridColumnSpan}`
        item.card.style.gridRow = `${rowStart + 1} / span ${item.rowSpan}`
        for (let column = columnStart; column < columnStart + item.columnSpan; column += 1) {
          columnEnds[column] = rowStart + item.rowSpan
        }
      })
    }

    updateMasonry()
    const observer = new ResizeObserver(updateMasonry)
    observer.observe(grid)
    cards.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [filteredRooms])

  return (
    <>
      {/* Filters + Room Gallery Layout */}
      <div className="flex flex-col gap-8 lg:flex-row lg:items-stretch">

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 lg:w-40 lg:shrink-0 lg:flex-col">
          <div className="lg:sticky lg:top-[calc(50vh-106px)] lg:flex lg:flex-col lg:gap-3">
            {roomCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`inline-flex items-center justify-center rounded-lg border px-5 py-3 text-sm font-medium tracking-wide transition-all duration-200 ${
                  activeCategory === category.id
                    ? "border-[#ED991F] bg-[#ED991F] text-white shadow-sm"
                    : "border-gray-200 bg-white text-gray-700 hover:border-[#ED991F] hover:bg-[#FFF5E6] hover:text-[#C47A13]"
                }`}
                style={{
                  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", sans-serif',
                  WebkitFontSmoothing: "antialiased",
                  MozOsxFontSmoothing: "grayscale",
                }}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Room Gallery */}
        <div
          ref={gridRef}
          className="grid flex-1 min-w-0 grid-cols-1 items-start auto-rows-[1px] gap-x-4 gap-y-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 grid-flow-row-dense"
        >
          {filteredRooms.map((room, index) => {
            const size =
              room.height ||
              (["large", "medium", "tall", "wide", "small"][index % 5] as
                | "large"
                | "medium"
                | "tall"
                | "wide"
                | "small")

            return (
              <RoomCard
                key={room.id}
                room={room}
                index={index}
                onLearnMore={handleLearnMore}
                size={size}
              />
            )
          })}
        </div>

      </div>
    </>
  )
}


