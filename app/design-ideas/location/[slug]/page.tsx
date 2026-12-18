import { notFound } from "next/navigation"
import { RoomGallery } from "@/components/rooms/room-gallery"
import { designIdeasItems } from "@/lib/design-ideas-data"

export async function generateStaticParams() {
  return [...new Set(designIdeasItems.map((idea) => idea.location).filter((slug): slug is string => Boolean(slug)))]
    .map((slug) => ({ slug }))
}

export default async function DesignIdeasLocationGallery({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const ideas = designIdeasItems.filter((idea) => idea.location === slug)
  const firstIdea = ideas[0]
  if (!firstIdea) notFound()

  const galleryItems = ideas.map((idea) => ({
    image: idea.src || "/images/luxury-living-room.png",
    alt: idea.alt || idea.title,
    category: idea.category,
    location: slug,
  }))

  return (
    <RoomGallery
      title={firstIdea.title}
      description={firstIdea.description || ""}
      gallery={galleryItems}
      backHref="/design-ideas"
      backLabel="Back to Design Ideas"
      collectionLabel="Design Collection"
      galleryTitle={`${firstIdea.title} Collection`}
      showFilters
    />
  )
}