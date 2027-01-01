import { InteriorImage } from "@/components/interior-image"
import { cn } from "@/lib/utils"

const collections = {
  home: [
    "/images/work/living-02.jpg", "/images/work/kitchen-01.jpg",
    "/images/work/kitchen-01.jpg", "/images/work/living-03.jpg",
    "/images/work/bedroom-01.jpg", "/images/work/living-01.jpg",
  ],
  hospitality: [
    "/images/work/dining-01.jpg", "/images/work/kitchen-03.jpg",
    "/images/work/kitchen-07.jpg", "/images/work/kitchen-09.jpg",
  ],
  workspace: [
    "/images/work/living-10.jpg", "/images/work/living-11.jpg",
    "/images/work/living-05.jpg", "/images/work/living-06.jpg",
    "/images/work/dining-04.jpg", "/images/work/living-02.jpg", "/images/work/kitchen-01.jpg",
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
