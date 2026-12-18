"use client"

import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

interface PhotoTransitionProps {
  src: string
  alt: string
  sizes: string
  priority?: boolean
  wipe?: boolean
}

// Each frame fills its positioned parent, which controls the crop.
export function PhotoTransition({ src, alt, sizes, priority, wipe }: PhotoTransitionProps) {
  const enabled = useMotionEnabled()
  const hidden = wipe ? { clipPath: "inset(0 100% 0 0)" } : { opacity: 0, scale: 1.04 }
  return (
    <AnimatePresence initial={false}>
      <motion.div key={src} className="absolute inset-0"
        initial={enabled ? hidden : false}
        animate={wipe ? { clipPath: "inset(0 0% 0 0)" } : { opacity: 1, scale: 1 }}
        exit={{ opacity: 0, transition: { delay: enabled ? .45 : 0, duration: 0 } }}
        transition={{ duration: enabled ? .48 : 0, ease: [.22, 1, .36, 1] }}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </motion.div>
    </AnimatePresence>
  )
}
