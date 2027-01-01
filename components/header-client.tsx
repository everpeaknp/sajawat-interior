"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, ChevronDown, Menu, UserRound, X } from "lucide-react"
import { PhotoTransition } from "./photo-transition"
import type { NavItem } from "./nav-types"

export function HeaderClient({ navItems }: { navItems: NavItem[] }) {
  const pathname = usePathname()
  const [preview, setPreview] = useState<string>()
  const [open, setOpen] = useState<string | null>(null)
  const [mobile, setMobile] = useState(false)
  const [pastHero, setPastHero] = useState(false)
  const [pastHeroPath, setPastHeroPath] = useState(pathname)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const hover = useRef<string | null>(null)

  const [signedIn, setSignedIn] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    async function refresh() {
      try {
        const response = await fetch("/api/customer", { cache: "no-store", signal: controller.signal })
        if (response.ok) {
          const status = await response.json()
          if (!controller.signal.aborted) setSignedIn(status.signedIn === true)
        }
      } catch {
        // The login and account pages always check the session on the server.
      }
    }
    void refresh()
    window.addEventListener("focus", refresh)
    return () => {
      controller.abort()
      window.removeEventListener("focus", refresh)
    }
  }, [pathname])

  function close() {
    hover.current = null
    setPreview(undefined)
    setOpen(null)
    setMobile(false)
  }

  useEffect(close, [pathname])
  useEffect(() => {
    setPastHeroPath(pathname)
    setPastHero(false)
    if (pathname !== "/") return
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname])

  useEffect(() => {
    if (pathname !== "/") return
    const hero = document.getElementById("hero")
    const bar = header.current
    if (!hero || !bar) return

    // Keep the full navbar over the photograph, including during the sticky scroll.
    let observer: IntersectionObserver
    const resize = new ResizeObserver(() => {
      observer?.disconnect()
      observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), {
        rootMargin: `-${bar.offsetHeight}px 0px 0px`,
      })
      observer.observe(hero)
    })
    resize.observe(bar)
    return () => {
      resize.disconnect()
      observer?.disconnect()
    }
  }, [pathname])

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)")
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) close()
    }
    desktop.addEventListener("change", close)
    document.addEventListener("pointerdown", outside)
    return () => {
      desktop.removeEventListener("change", close)
      document.removeEventListener("pointerdown", outside)
    }
  }, [])

  useEffect(() => {
    if (!open && !mobile) return
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      if (open) {
        header.current?.querySelector<HTMLButtonElement>('nav button[aria-expanded="true"]')?.focus()
        setOpen(null)
      } else {
        close()
        toggle.current?.focus()
      }
    }
    document.addEventListener("keydown", escape)
    return () => document.removeEventListener("keydown", escape)
  }, [mobile, open])

  if (pathname === "/login" || pathname === "/register") return null

  return (
    <header ref={header} className="site-header fixed inset-x-0 top-0 z-50"
      data-solid={pathname !== "/" || (pastHeroPath === pathname && pastHero) || mobile}
      onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close() }}
      onPointerLeave={event => {
        if (event.pointerType === "mouse" && !mobile && !header.current?.matches(":has(:focus-visible)")) {
          hover.current = null
          setOpen(null)
        }
      }}
      onClick={event => { if ((event.target as Element).closest("a")) close() }}>
      <div className="header-bar site-width flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-3" aria-label="Sajawat Interiors home"
          onPointerEnter={() => { if (!mobile) setOpen(null) }}>
          <Image src="/images/sajawat-logo.png" width={42} height={39} alt="" className="w-9 lg:w-10" />
          <span className="flex flex-col gap-1 uppercase leading-none">
            <span className="text-base font-semibold tracking-[.14em]">Sajawat</span>
            <span className="text-[10px] tracking-[.32em]">Interiors</span>
          </span>
        </Link>
        <button ref={toggle} className="order-last -mr-2 ml-3 grid size-11 place-items-center lg:hidden"
          aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile}
          aria-controls="navigation" onClick={() => mobile ? close() : setMobile(true)}>
          {mobile ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main navigation" data-lenis-prevent=""
          className={`navigation ${mobile ? "block" : "hidden"} lg:flex`}>
          {navItems.map(item => {
            const expanded = open === item.href
            const id = "menu-" + item.href.slice(1)
            return (
              <div key={item.href} className="nav-group" onPointerEnter={event => {
                if (event.pointerType === "mouse" && !mobile && window.matchMedia("(min-width: 64rem)").matches) {
                  setPreview(undefined)
                  hover.current = item.href
                  setOpen(item.href)
                }
              }} onBlur={event => {
                if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && expanded) setOpen(null)
              }}>
                <div className="nav-row">
                  <Link href={item.href} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>
                  <button aria-label={item.label + " menu"} aria-expanded={expanded} aria-controls={expanded ? id : undefined}
                    onClick={() => {
                      setPreview(undefined)
                      setOpen(expanded && hover.current !== item.href ? null : item.href)
                      hover.current = null
                    }}>
                    <ChevronDown aria-hidden size={16} className={expanded ? "rotate-180" : ""} />
                  </button>
                </div>
                {expanded && (
                  <div className="mega-menu" id={id} data-lenis-prevent="">
                    <div className={`site-width grid gap-7 ${item.columns.length === 2 ? "lg:grid-cols-[1fr_1fr_1.2fr]" : "lg:grid-cols-[1fr_1fr_1fr_1.2fr]"}`}>
                      {item.columns.map(column => (
                        <div key={column.heading}>
                          <p className="eyebrow mb-3 text-muted-foreground">{column.heading}</p>
                          <ul>
                            {column.links.map(link => (
                              <li key={link.href}>
                                <Link href={link.href} onMouseEnter={() => setPreview(link.image)} onFocus={() => setPreview(link.image)}
                                  aria-current={pathname === link.href ? "page" : undefined}
                                  className="inline-block py-2 hover:underline underline-offset-4">{link.label}</Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <Link href={item.href} className="group">
                        <div className="relative mb-4 hidden aspect-[1.8] w-full overflow-hidden lg:block">
                          <PhotoTransition src={preview || item.image} sizes="330px" alt="" wipe />
                        </div>
                        <span className="flex items-center justify-between gap-3 font-medium">
                          {item.overview} <ArrowRight size={18} />
                        </span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
          <Link href="/about" className="nav-row" aria-current={pathname === "/about" ? "page" : undefined}
            onPointerEnter={() => { if (!mobile) setOpen(null) }}>About</Link>
          <Link href={signedIn ? "/profile" : "/login"} prefetch={false} className="flex h-15 items-center border-b text-lg lg:hidden">{signedIn ? "My profile" : "Log in"}</Link>
          <Link href="/contact" className="button-primary header-booking-mobile mt-6 w-full lg:hidden">Book consultation <ArrowRight size={17} /></Link>
        </nav>
        <div className="ml-auto flex items-center gap-3 lg:ml-0 xl:gap-6" onPointerEnter={() => { if (!mobile) setOpen(null) }}>
          <Link href={signedIn ? "/profile" : "/login"} prefetch={false}
            aria-label={signedIn ? "My profile" : "Log in"}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-sm hover:underline underline-offset-4">
            <UserRound size={19} aria-hidden />
            <span className="hidden xl:inline">{signedIn ? "My profile" : "Log in"}</span>
          </Link>
          <Link href="/contact" className="header-booking hidden items-center gap-5 px-5 py-3 text-sm font-medium lg:flex">
            Book consultation <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </header>
  )
}
