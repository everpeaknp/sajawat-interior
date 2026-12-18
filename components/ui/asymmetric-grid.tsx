import { InteriorImage } from "@/components/interior-image"
import { cn } from "@/lib/utils"

const collections = {
  home: [
    "/design-ideas/nepali-minimalist.jpg", "/images/luxury-dining-room.png",
    "/images/hero-interior-right-1.png", "/design-ideas/mongolian-modern.jpg",
    "/images/luxury-bedroom.png", "/images/hero-interior-left-1.png",
  ],
  hospitality: [
    "/images/rooms/cafe-1.jpeg", "/images/rooms/restaurant-1.jpeg",
    "/images/rooms/cafe-2.jpeg", "/images/rooms/restaurant-2.jpeg",
  ],
  workspace: [
    "/images/rooms/office-space-1.jpeg", "/images/rooms/home-office-1.jpeg",
    "/images/rooms/home-office-2.jpeg", "/images/rooms/office-space-2.jpeg",
    "/images/hero-interior-left-2.png", "/design-ideas/nepali-minimalist.jpg", "/images/luxury-dining-room.png",
  ],
}

interface AsymmetricGridProps {
  images: string[]
  collection?: keyof typeof collections
  className?: string
}

export function AsymmetricGrid({ images, collection = "home", className }: AsymmetricGridProps) {
  const fallbacks = collections[collection]
  const uniqueImages = [...new Set(images)]
  return (
    <div className={cn("grid gap-5 sm:grid-cols-3", className)}>
      {uniqueImages.map((image, index) => (
        <div key={image} data-arrive="frame" className={cn("relative aspect-[4/3] overflow-hidden bg-(--paper) sm:aspect-auto sm:h-[clamp(16rem,30vw,26rem)]",
          index === uniqueImages.length - 1 && index % 2 === 0 ? "sm:col-span-3" :
          (index % 4 === 0 || index % 4 === 3) && "sm:col-span-2")}>
          <InteriorImage src={image} fallback={fallbacks[index % fallbacks.length]}
            alt={`Design ${index + 1}`} loading={index < 2 ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]" />
        </div>
      ))}
    </div>
  )
}
