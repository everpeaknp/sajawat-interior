"use client"

import { useState } from "react"
import { ArrowRight, Heart } from "lucide-react"

interface RoomCardProps {
  room: {
    id: string
    title: string
    description: string
    image: string
    category: string
    tags?: readonly string[]
  }
  onLearnMore: (room: RoomCardProps["room"]) => void
}

export function RoomCard({ room, onLearnMore }: RoomCardProps) {
  const [isLiked, setIsLiked] = useState(false)

  return (
    <article className="group min-w-0 cursor-pointer">
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
        <img
          src={room.image}
          alt={room.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full cursor-pointer object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
        <button
          type="button"
          onClick={() => setIsLiked((liked) => !liked)}
          aria-label={isLiked ? `Unlike ${room.title}` : `Like ${room.title}`}
          aria-pressed={isLiked}
          className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-white/90 text-neutral-700 shadow-sm backdrop-blur transition-colors hover:bg-white"
        >
          <Heart
            className={`size-[18px] transition-colors ${
              isLiked ? "fill-[#e99816] text-[#e99816]" : "text-neutral-700"
            }`}
          />
        </button>
      </div>

      <div className="flex min-h-[218px] flex-col border-b border-neutral-300 py-5">
        <div className="mb-2 flex items-start justify-between gap-4">
          <h3 className="text-xl font-medium tracking-tight text-neutral-900">{room.title}</h3>
          {room.tags?.[0] && (
            <span className="mt-1 shrink-0 text-[10px] font-medium uppercase tracking-[0.16em] text-[#bd7410]">
              {room.tags[0]}
            </span>
          )}
        </div>
        <p className="line-clamp-2 text-sm leading-6 text-neutral-600">{room.description}</p>
        {room.tags && room.tags.length > 1 && (
          <p className="mt-3 text-xs tracking-wide text-neutral-500">
            {room.tags.slice(1).join(" · ")}
          </p>
        )}
        <button
          type="button"
          onClick={() => onLearnMore(room)}
          className="mt-auto inline-flex w-fit items-center gap-2 pt-5 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-800 transition-colors hover:text-[#bd7410]"
        >
          Learn more
          <ArrowRight className="size-4 cursor-pointer transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  )
}
