"use client"

import { useLayoutEffect, useRef, useState } from "react"
import Image from "next/image"
import { gsap } from "gsap"
import { ImageIcon, PencilRuler } from "lucide-react"

// Coordinates follow the original photograph so drawing and room share the same crop.
function RoomDrawing() {
  return (
    <svg aria-hidden viewBox="0 0 1376 768" preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full bg-[#f2eee4]" fill="none" stroke="#655744"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <g strokeWidth="1.2" opacity=".5">
        <path d="M0 727 453 498H1189L1376 598M0 372 357 349V393M0 385 349 360"/>
        <path d="M0 22H1310M0 510H1376M347 0V768M715 0V768M1205 0V768M94 768 420 501M1225 768 1011 505M55 349H1208"/>
        <path d="M105 768 465 508M241 768 513 508M376 768 555 508M1090 768 914 506M1356 768 1069 506"/>
      </g>
      <path d="M277 0 415 94H715V62H1096V516M415 94V383M348 53V350M364 64V382M1205 0V562L1376 640"/>
      <path d="M346 0V22H1183V0M392 24V60H1125V24M434 63V91H715M434 352H714V92M516 182H630"/>
      <path d="M901 405V88H1095M906 350H1011M914 496H1010V91M1024 93L1006 506H1096M1056 95L1050 481"/>
      <path d="M757 175 808 143 862 175ZM758 176H859V304H758ZM767 185H850V294H767ZM774 239 808 206 843 239 808 272Z"/>
      <path d="M1110 503V80L1205 22M1113 176 1205 141M1113 260 1205 246M1114 348 1205 354M1112 443 1205 458M1236 374 1376 382M1236 374V543L1376 600M1248 391V533L1368 580V402Z"/>
      <path d="M393 748 546 537H852L995 747ZM438 730 556 550H837L957 733ZM898 564H1090L1296 693H998Z"/>
      <path d="M584 545 620 476H774L810 545ZM584 545V555H810V545M625 555V650H769V555M694 555V650"/>
      <path d="M54 458 102 650H375L524 505V459M63 459 108 618H359V531M379 620 522 485M374 647V705H386L389 640M122 650V703H134L146 649M498 531 502 560H510V522"/>
      <path d="M110 523 86 445Q85 426 107 423L365 380Q391 378 397 401L424 464M94 528H361Q378 528 378 541V642M90 514H352L510 459Q523 459 524 475M115 537V601Q115 618 134 618H355M379 532 520 479"/>
      <path d="M192 441 261 425 303 509H230ZM355 406 449 390 474 462 386 482ZM236 400 320 388 361 481 309 503ZM174 517 160 691 305 694 326 516ZM171 566H317M168 605H313"/>
      <path d="M770 434 833 431 840 382Q878 371 915 389L910 448 919 540H910L900 494 881 500 874 556H867L867 501 788 492M777 435V461M830 453 908 465M883 441 922 434M890 442V495"/>
      <path d="M106 524H144M1033 470H1094L1084 513Q1060 523 1044 515ZM1061 466Q1060 402 997 423Q1022 441 1053 434M1057 462Q1069 412 1119 434Q1097 455 1068 445M1062 445Q1098 403 1058 394Q1035 407 1062 445"/>
      <path d="M466 347V238H517V347M550 316 563 305V294H584V304L593 315 588 347H555ZM615 320A28 28 0 1 1 671 320 28 28 0 1 1 615 320M650 470H678L674 488H655ZM726 458H744L749 498H721Z"/>
    </svg>
  )
}

export function RoomStudy() {
  const frame = useRef<HTMLDivElement>(null)
  const drawing = useRef<HTMLDivElement>(null)
  const [sketch, setSketch] = useState(false)
  const intro = useRef<gsap.core.Timeline | null>(null)

  useLayoutEffect(() => {
    const media = gsap.matchMedia()
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const paths = frame.current!.querySelectorAll("path")
      paths.forEach(path => {
        const length = path.getTotalLength()
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
      })
      const timeline = gsap.timeline()
      intro.current = timeline
      timeline.set(drawing.current, { clipPath: "inset(0 0% 0 0)" })
        .to(paths, { strokeDashoffset: 0, duration: .84, stagger: .026, ease: "power2.out" })
        .to(drawing.current, { clipPath: "inset(0 100% 0 0)", duration: 1.05, ease: "power3.inOut" }, 1.06)
      return () => { intro.current = null }
    }, frame)
    const layer = drawing.current
    return () => {
      gsap.killTweensOf(layer)
      media.revert()
    }
  }, [])

  function toggle() {
    intro.current?.progress(1)
    gsap.to(drawing.current, {
      clipPath: sketch ? "inset(0 100% 0 0)" : "inset(0 0% 0 0)",
      duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : .82,
      ease: "power3.inOut", overwrite: true,
    })
    setSketch(!sketch)
  }

  return (
    <div className="relative isolate overflow-hidden bg-(--paper)">
      <div className="relative aspect-[4/3] w-full" ref={frame}>
        <Image src="/design-ideas/mongolian-modern.jpg" alt="Living room with timber ceiling and woven textiles"
          priority fill sizes="(min-width: 768px) 46vw, 90vw" className="object-cover" />
        <div ref={drawing} className="absolute inset-0" style={{ clipPath: "inset(0 100% 0 0)" }}>
          <RoomDrawing />
        </div>
      </div>
      <button type="button" onClick={toggle}
        className="absolute right-4 bottom-4 flex items-center gap-2 bg-white/95 px-4 py-3 text-sm hover:bg-white">
        {sketch ? <ImageIcon size={16} /> : <PencilRuler size={16} />}
        {sketch ? "View room" : "View sketch"}
      </button>
    </div>
  )
}
