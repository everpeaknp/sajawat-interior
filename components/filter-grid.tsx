"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useMotionEnabled } from "@/hooks/use-motion-enabled"
import type { ReactElement } from "react"

export function FilterGrid({ children, className }: { children: ReactElement[]; className: string }) {
  const enabled = useMotionEnabled()
  return (
    <div className={"relative grid " + className}>
      <AnimatePresence initial={false} mode="popLayout">
        {children.map((child, i) => (
          <motion.div key={child.key} className="min-w-0"
            layout={enabled ? "position" : false}
            initial={enabled ? { y: 14, opacity: 0 } : false}
            animate={{ y: 0, opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: "none", transition: { duration: enabled ? .13 : 0 } }}
            transition={{ duration: enabled ? .38 : 0, delay: enabled ? Math.min(i, 5) * .035 : 0, ease: [.22, 1, .36, 1] }}>
            {child}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
