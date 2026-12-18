"use client"

import { useState, type ComponentPropsWithoutRef } from "react"

type InteriorImageProps = ComponentPropsWithoutRef<"img"> & {
  src: string
  alt: string
  fallback: string
}

// Keep gallery layouts intact when an external photo is unavailable.
export function InteriorImage({ src, alt, fallback, ...props }: InteriorImageProps) {
  const [failed, setFailed] = useState<string>()
  const useFallback = failed === src
  return (
    <img {...props} src={useFallback ? fallback : src} alt={useFallback ? "Interior inspiration" : alt}
      onError={() => setFailed(src)}
      ref={image => {
        if (image?.complete && !image.naturalWidth && !useFallback) setFailed(src)
      }} />
  )
}
