"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"

// WebGL only exists in the browser.
const DesignerScene = dynamic(() => import("./designer-scene"), { ssr: false })

const lines = ["Namaste!", "Shall we plan your room?", "First, let’s measure.", "Then I’ll draw it for you."]

// The designer on stage, with a speech bubble that changes as they wave.
// The platform and its pieces wait for `ready`, so the designer is drawn first.
export function DesignerHero({ ready }: { ready: boolean }) {
  const moving = useMotionEnabled()
  const [line, setLine] = useState(0)
  const { scrollY } = useScroll()
  const wordY = useTransform(scrollY, [0, 700], [0, 110])
  const archY = useTransform(scrollY, [0, 700], [0, 30])
  const bubbleFade = useTransform(scrollY, [0, 140], [1, 0]) // they have left the platform
  const bubbleY = useTransform(scrollY, [0, 700], [0, -130])
  useEffect(() => {
    if (!moving) return
    const timer = setInterval(() => setLine(i => (i + 1) % lines.length), 3000)
    return () => clearInterval(timer)
  }, [moving])

  return (
    // --u is one unit of the 3D scene, so the arch and the lettering line up with the platform.
    <div className="relative size-full [container-type:size] [--u:min(21.46cqh,20.4cqw)]">
      <div aria-hidden className="pointer-events-none absolute -inset-[9%] bg-[radial-gradient(closest-side,#e0d9ce_30%,transparent)]" />
      <motion.div aria-hidden style={{ y: moving ? archY : 0, borderRadius: "calc(var(--u) * 1.6) calc(var(--u) * 1.6) 0 0" }}
        className="designer-arch pointer-events-none absolute bottom-[calc(50%-var(--u)*1.75)] left-1/2 h-[calc(var(--u)*3.75)] w-[calc(var(--u)*3.2)] -translate-x-1/2" />
      <motion.p aria-hidden style={{ y: moving ? wordY : 0 }}
        className="designer-word pointer-events-none absolute inset-x-0 top-[calc(50%-var(--u)*1.25)] text-center text-[calc(var(--u)*1.5)] font-semibold leading-none tracking-tight">
        Design
      </motion.p>
      <div className="relative size-full">
        {ready && <DesignerScene />}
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
