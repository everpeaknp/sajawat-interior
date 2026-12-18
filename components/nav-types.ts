export type MegaMenuColumn = {
  heading: string
  links: { label: string; href: string; image?: string }[]
}

export type NavItem = {
  label: string
  href: string
  image: string
  overview: string
  columns: MegaMenuColumn[]
}
