"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

// WebGL only exists in the browser.
const DesignerScene = dynamic(() => import("./designer-scene"), { ssr: false })

const lines = ["Namaste!", "Shall we plan your room?", "First, let’s measure.", "Then I’ll draw it for you."]

// The designer on stage, with a speech bubble that changes as they wave.
export function DesignerHero() {
  const moving = useMotionEnabled()
  const [line, setLine] = useState(0)
  const { scrollY } = useScroll()
  const wordY = useTransform(scrollY, [0, 700], [0, 220])
  const bubbleFade = useTransform(scrollY, [0, 140], [1, 0]) // they have left the platform
  const bubbleY = useTransform(scrollY, [0, 700], [0, -130])
  useEffect(() => {
    if (!moving) return
    const timer = setInterval(() => setLine(i => (i + 1) % lines.length), 3000)
    return () => clearInterval(timer)
  }, [moving])

  return (
    <div className="relative size-full">
      <motion.p aria-hidden style={{ y: moving ? wordY : 0 }}
        className="pointer-events-none absolute inset-x-0 top-[18%] text-center text-[22vw] font-semibold leading-none tracking-tighter text-foreground/[.05] md:text-[11vw]">
        Design
      </motion.p>
      <div className="relative size-full">
        <DesignerScene />
      </div>
      <motion.div aria-hidden style={{ y: moving ? bubbleY : 0, opacity: moving ? bubbleFade : 1 }} className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center">
        <AnimatePresence mode="wait">
          <motion.p key={line} className="rounded-full bg-white px-5 py-2.5 text-sm font-medium shadow-(--lift)"
            initial={moving ? { opacity: 0, y: 10, scale: .85 } : false} animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: .9 }} transition={{ duration: .3 }}>
            {lines[line]}
          </motion.p>
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
