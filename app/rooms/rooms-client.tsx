import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { BentoGallery } from "@/components/rooms/bento-gallery"
import { RoomActions } from "@/components/rooms/room-actions"
import { roomFolders } from "@/lib/room-folders"
import { RoomNav } from "./room-nav"

const order = ["living-room", "bedroom", "kitchen", "dining-room", "wardrobe-dressing"]
const sections = order.map(id => roomFolders.find(folder => folder.id === id)!)
const links = sections.map(({ id, title }) => ({ id, title }))
// Wide shots suit the large tile.
const lead: Record<string, string> = { "living-room": "living-07" }

export default function RoomsClient() {
  return (
    <>
      <RoomNav rooms={links} />
      {sections.map((folder, i) => {
        const first = folder.photos.find(photo => lead[folder.id] && photo.src.includes(lead[folder.id]))
        const photos = (first ? [first, ...folder.photos.filter(photo => photo !== first)] : [...folder.photos]).slice(0, 3)
        return (
          <section key={folder.id} id={folder.id} aria-labelledby={folder.id + "-title"}
            className={"scroll-mt-16 py-14 md:py-20 " + (i % 2 ? "bg-(--paper)" : "bg-white")}>
            <div className="site-width">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
                <div>
                  <h2 id={folder.id + "-title"} className="section-title">{folder.title}</h2>
                  <p className="mt-3 max-w-xl leading-7 text-muted-foreground">{folder.description}</p>
                </div>
                <RoomActions room={folder.id} />
              </div>
              <BentoGallery photos={photos} all={folder.photos} room={folder.id} title={folder.title} />
              <Link href={"/rooms/" + folder.id} className="text-link mt-6">
                View all {folder.photos.length} {folder.title.toLowerCase()} photos <ArrowRight size={17} aria-hidden />
              </Link>
            </div>
          </section>
        )
      })}
    </>
  )
}
