"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const panels = [
  {
    src: "/images/hero-interior-left-1.png",
    alt: "Warm contemporary living room interior",
    position: "outer-left",
  },
  {
    src: "/images/hero-interior-left-2.png",
    alt: "Dining table by terrace doors",
    position: "inner-left",
  },
  {
    src: "/images/hero-sajawat.jpg",
    alt: "Contemporary living room with sculptural seating, indoor trees, and built-in shelving",
    position: "center",
  },
  {
    src: "/images/hero-interior-right-1.png",
    alt: "Pale oak kitchen with stone island",
    position: "inner-right",
  },
  {
    src: "/images/hero-interior-right-2.png",
    alt: "Bedroom with a linen duvet in morning light",
    position: "outer-right",
  },
] as const;

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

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
                sizes={panel.position === "center" ? "100vw" : "20vw"}
                quality={panel.position === "center" ? 90 : 75}
                priority={panel.position === "center"}
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="h-[110svh] md:h-[150svh] motion-reduce:hidden" />
    </section>
  );
}
