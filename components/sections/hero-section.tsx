"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

type CaptionPosition = {
  position: "fixed" | "absolute";
  top: number;
  left: number;
  color: string;
};

type CaptionPath = {
  startX: number;
  startY: number;
};

const panels = [
  {
    src: "/images/work/bedroom-03.jpg",
    alt: "Cream bedroom with a padded headboard",
    position: "outer-left",
  },
  {
    src: "/images/work/hero-side.jpg",
    alt: "White television unit with lit shelves and a chandelier",
    position: "inner-left",
  },
  {
    src: "/images/hero-sajawat.jpg",
    alt: "Contemporary living room with sculptural seating, indoor trees, and built-in shelving",
    position: "center",
  },
  {
    src: "/images/work/kitchen-02.jpg",
    alt: "Grey kitchen counter with pendant lights",
    position: "inner-right",
  },
  {
    src: "/images/work/bedroom-01.jpg",
    alt: "Bedroom with a wave-shaped light above a grey headboard",
    position: "outer-right",
  },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [captionPosition, setCaptionPosition] = useState<CaptionPosition | null>(null);
  const scrollProgressRef = useRef(scrollProgress);
  const captionPathRef = useRef<CaptionPath | null>(null);
  scrollProgressRef.current = scrollProgress;

  const measureCaptionPosition = useCallback((remeasureStart = false) => {
    const section = sectionRef.current;
    const button = buttonRef.current;
    const caption = captionRef.current;
    const sticky = section?.firstElementChild;
    const target = document.querySelector<HTMLElement>("[data-hero-transition-target]");
    if (!section || !sticky || !button || !caption || !target) return;

    const sectionRect = section.getBoundingClientRect();
    const stickyRect = sticky.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const captionRect = caption.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const mosaic = section.querySelector<HTMLElement>(".hero-mosaic");
    const rootFontSize = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
    const gap = Number.parseFloat(getComputedStyle(caption).getPropertyValue("--caption-gap")) * rootFontSize;
    const progress = Math.max(0, Math.min(1, scrollProgressRef.current));
    if (remeasureStart || !captionPathRef.current || progress === 0) {
      let startButtonRect = buttonRect;
      if (mosaic) {
        const reveal = mosaic.style.getPropertyValue("--reveal");
        const priority = mosaic.style.getPropertyPriority("--reveal");
        mosaic.style.setProperty("--reveal", "0");
        startButtonRect = button.getBoundingClientRect();
        if (reveal) mosaic.style.setProperty("--reveal", reveal, priority);
        else mosaic.style.removeProperty("--reveal");
      }

      captionPathRef.current = {
        startX: sectionRect.left + window.scrollX + startButtonRect.left - stickyRect.left + startButtonRect.width / 2,
        startY: sectionRect.top + window.scrollY + startButtonRect.bottom - stickyRect.top + gap,
      };
    }

    const { startX, startY } = captionPathRef.current;
    const endX = targetRect.left + targetRect.width / 2 + window.scrollX;
    const endY = targetRect.top + window.scrollY - captionRect.height - gap;
    const documentX = startX + (endX - startX) * progress;
    const documentY = startY + (endY - startY) * progress;
    const red = Math.round(255 * (1 - progress));
    const isInWhiteSection = progress >= 1;

    setCaptionPosition({
      position: isInWhiteSection ? "absolute" : "fixed",
      top: isInWhiteSection
        ? documentY - sectionRect.top - window.scrollY
        : documentY - window.scrollY,
      left: isInWhiteSection
        ? documentX - sectionRect.left - window.scrollX
        : documentX - window.scrollX,
      color: `rgb(255, ${red}, ${red})`,
    });
  }, []);

  useLayoutEffect(() => {
    measureCaptionPosition();
  }, [measureCaptionPosition, scrollProgress]);

  useEffect(() => {
    const handleResize = () => measureCaptionPosition(true);
    const observer = new ResizeObserver(handleResize);
    if (buttonRef.current) observer.observe(buttonRef.current);
    if (captionRef.current) observer.observe(captionRef.current);
    const target = document.querySelector<HTMLElement>("[data-hero-transition-target]");
    if (target) observer.observe(target);
    const ctaGroup = buttonRef.current?.parentElement;
    ctaGroup?.addEventListener("animationend", handleResize);
    window.addEventListener("resize", handleResize);

    return () => {
      observer.disconnect();
      ctaGroup?.removeEventListener("animationend", handleResize);
      window.removeEventListener("resize", handleResize);
    };
  }, [measureCaptionPosition]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleScroll = () => {
      if (reduced.matches) return setScrollProgress(1);
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const scrollableHeight = Math.max(1, sectionRef.current.offsetHeight - sectionRef.current.firstElementChild!.clientHeight);
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    reduced.addEventListener("change", handleScroll);
    handleScroll();

    return () => {
      reduced.removeEventListener("change", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const innerProgress = Math.max(0, Math.min(1, (scrollProgress - 0.12) / 0.88));

  return (
    <section
      data-hero="light"
      id="hero"
      ref={sectionRef}
      className="relative bg-transparent"
    >
      <div className="sticky top-0 h-svh overflow-hidden bg-white">
        <div
          className="hero-mosaic relative size-full overflow-hidden"
          style={{
            "--reveal": scrollProgress,
            "--inner-reveal": innerProgress,
          } as React.CSSProperties}
        >
          {panels.map(panel => (
            <div
              key={panel.position}
              className={`hero-panel hero-panel-${panel.position}`}
            >
              <Image
                src={panel.src}
                alt={panel.alt}
                fill
                sizes={panel.position === "center" ? "(orientation: portrait) 250vw, 100vw" : "25vw"}
                quality={panel.position === "center" ? 90 : 75}
                priority={panel.position === "center"}
                className="object-cover"
              />
              {panel.position === "center" && (
                <div className="hero-cta-group hero-caption-reveal">
                  <Link
                    ref={buttonRef}
                    href="/contact"
                    className="flex min-h-11 items-center bg-[#e99816] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white hover:bg-[#d8890b] hover:scale-105 whitespace-nowrap md:px-7 md:py-3.5"
                  >
                    Start your project
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="h-[110svh] md:h-[150svh] motion-reduce:hidden" />
      <p
        ref={captionRef}
        className={`hero-nepali-caption ${captionPosition?.position === "fixed" ? "hero-nepali-caption-over-image" : ""}`}
        lang="ne"
        style={
          captionPosition
            ? {
                position: captionPosition.position,
                top: captionPosition.top,
                left: captionPosition.left,
                color: captionPosition.color,
                visibility: "visible",
              }
            : { visibility: "hidden" }
        }
      >
        मायाले सजिएको घर
      </p>
    </section>
  );
}
