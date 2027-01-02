"use client"

import { motion, type Variants } from "framer-motion"

// Bold rounded line icons, after the moving line icons shown on bencho.dev. Drawn for this
// page; each one moves its own way while an ancestor's variant is "move".
const Frame = ({ size, className, children }: { size: number; className?: string; children: React.ReactNode }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>{children}</svg>
)
type Props = { size?: number; className?: string }

// Draws itself in, holds, then starts again.
const draw = (delay: number): Variants => ({
  rest: { pathLength: 1, opacity: 1 },
  move: {
    pathLength: [0, 1], opacity: [0, 1],
    transition: { duration: .45, delay, ease: "easeOut", opacity: { duration: .05, delay, repeat: Infinity, repeatDelay: 2.95 }, repeat: Infinity, repeatDelay: 2.55 },
  },
})
const Line = ({ d, delay }: { d: string; delay: number }) => <motion.path d={d} variants={draw(delay)} />

// The speech bubble writes its lines.
export const ListenIcon = ({ size = 32, className }: Props) => (
  <Frame size={size} className={className}>
    <path d="M7 3.5h10a4 4 0 0 1 4 4v5.5a4 4 0 0 1-4 4h-4.5L8 21v-4H7a4 4 0 0 1-4-4V7.5a4 4 0 0 1 4-4Z" />
    <Line d="M8 8.5h8" delay={0} />
    <Line d="M8 12.25h4.5" delay={.3} />
  </Frame>
)

// The ruler counts out its marks.
export const MeasureIcon = ({ size = 32, className }: Props) => (
  <Frame size={size} className={className}>
    <path d="M4.5 7h15A2.5 2.5 0 0 1 22 9.5v5a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 14.5v-5A2.5 2.5 0 0 1 4.5 7Z" />
    <Line d="M6.5 7.5v3" delay={0} />
    <Line d="M10.17 7.5v5" delay={.15} />
    <Line d="M13.83 7.5v3" delay={.3} />
    <Line d="M17.5 7.5v5" delay={.45} />
  </Frame>
)

// The plan puts up its walls.
export const LayoutIcon = ({ size = 32, className }: Props) => (
  <Frame size={size} className={className}>
    <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z" />
    <Line d="M12.5 3.5v8" delay={0} />
    <Line d="M3.5 11.5h9" delay={.3} />
    <Line d="M20.5 15.5h-5" delay={.6} />
  </Frame>
)

// The house gets its tick.
export const FittingIcon = ({ size = 32, className }: Props) => (
  <Frame size={size} className={className}>
    <path d="M3 10.7a3 3 0 0 1 1.1-2.3l6-4.9a3 3 0 0 1 3.8 0l6 4.9a3 3 0 0 1 1.1 2.3V17a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
    <Line d="m8.3 13.3 2.7 2.7 4.8-5.2" delay={0} />
  </Frame>
)

export const ArrowIcon = ({ size = 18, className }: Props) => (
  <Frame size={size} className={className}><path d="M4 12h15.5M13.5 6l6 6-6 6" /></Frame>
)

export const InstagramIcon = ({ size = 18, className }: Props) => (
  <Frame size={size} className={className}>
    <path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z" />
    <path d="M12 8.25a3.75 3.75 0 1 1 0 7.5 3.75 3.75 0 0 1 0-7.5Z" />
    <path d="M17 7h.01" />
  </Frame>
)
