"use client"

import dynamic from "next/dynamic"
import { useRef, type ReactNode } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

// WebGL only exists in the browser.
export const Furniture3D = dynamic(() => import("./scene"), { ssr: false })

// Moves its content by up to `distance` pixels either way while it crosses the screen.
export function Drift({ distance, className, children }: { distance: number; className?: string; children?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const moving = useMotionEnabled()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance])
  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: moving ? y : 0, height: "100%" }}>{children}</motion.div>
    </div>
  )
}
