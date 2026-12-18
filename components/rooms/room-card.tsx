"use client"

import Link from "next/link"
import Image from "next/image"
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
}

export function RoomCard({ room }: RoomCardProps) {
  const [isLiked, setIsLiked] = useState(false)

  return (
    <article className="group relative min-w-0">
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
        <Image fill sizes="(max-width: 640px) 92vw, (max-width: 1200px) 43vw, 320px"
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
          className="absolute right-3 top-3 z-10 flex size-11 items-center justify-center rounded-full bg-white/90 text-neutral-700 backdrop-blur transition-colors hover:bg-white"
        >
          <Heart
            className={`size-[18px] transition-colors ${
              isLiked ? "fill-foreground text-foreground" : "text-neutral-700"
            }`}
          />
        </button>
      </div>

      <div className="pt-5">
        <h3 className="text-xl font-medium tracking-tight">
          <Link href={"/rooms/" + room.id} className="flex items-center justify-between gap-3 after:absolute after:inset-0">
            {room.title}
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-6 text-neutral-600">{room.description}</p>
      </div>
    </article>
  )
}
