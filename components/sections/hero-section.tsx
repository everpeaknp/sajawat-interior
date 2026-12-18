"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const sideImages = [
  {
    src: "/images/hero-interior-left-1.png",
    alt: "Warm contemporary living room interior",
    position: "left",
    span: 1,
  },
  {
    src: "/images/hero-interior-left-2.png",
    alt: "Dining table by terrace doors",
    position: "left",
    span: 1,
  },
  {
    src: "/images/hero-interior-right-1.png",
    alt: "Pale oak kitchen with stone island",
    position: "right",
    span: 1,
  },
  {
    src: "/images/hero-interior-right-2.png",
    alt: "Bedroom with a linen duvet in morning light",
    position: "right",
    span: 1,
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleScroll = () => {
      if (reduced.matches) return setScrollProgress(0);
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const scrollableHeight = window.innerHeight * 2;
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

  const imageProgress = Math.max(0, Math.min(1, (scrollProgress - 0.2) / 0.8));

  // Smooth interpolations - More balanced distribution
  const centerWidth = 100 - (imageProgress * 80); // 100% to 20% (same as each side image)
  const centerHeight = 100; // Always 100% height
  const sideWidth = imageProgress * 40; // 0% to 40% (20% per image, 2 images = 40%)
  const sideOpacity = imageProgress;
  const sideTranslateLeft = -100 + (imageProgress * 100); // -100% to 0%
  const sideTranslateRight = 100 - (imageProgress * 100); // 100% to 0%
  const borderRadius = 0; // No border radius
  const gap = imageProgress * 8; // 0px to 8px

  // Vertical offset for side columns to move them up on mobile
  const sideTranslateY = -(imageProgress * 15); // Move up by 15% when fully expanded

  return (
    <section data-hero="light" id="hero" ref={sectionRef} className="relative bg-transparent">
      {/* Sticky container for scroll animation */}
      <div className="sticky top-0 h-svh min-h-140">
        <div className="hero-photos relative flex h-full w-full items-center justify-center overflow-hidden">
          {/* Bento Grid Container */}
          <div
            className="relative flex h-full w-full items-stretch justify-center"
            style={{ gap: `${gap}px` }}
          >

            {/* Left Column */}
            <div
              className="flex h-full flex-row will-change-transform"
              style={{
                width: `${sideWidth}%`,
                gap: `${gap}px`,
                transform: `translateX(${sideTranslateLeft}%) translateY(${sideTranslateY}%)`,
                opacity: sideOpacity,
              }}
            >
              {sideImages.filter(img => img.position === "left").map((img, idx) => (
                <div
                  key={idx}
                  className="relative h-full overflow-hidden will-change-transform"
                  style={{
                    flex: img.span,
                    borderRadius: `${borderRadius}px`,
                  }}
                >
                  <Image
                    src={img.src || "/placeholder.svg"}
                    alt={img.alt}
                    fill
                    sizes="145vh"
                    quality={75}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Main Hero Image - Center */}
            <div
              className="relative overflow-hidden will-change-transform"
              style={{
                width: `${centerWidth}%`,
                height: `${centerHeight}%`,
                flex: "0 0 auto",
                borderRadius: 0,
              }}
            >
              <Image
                src="/images/hero-living-room.jpg"
                alt="Contemporary living room with sculptural seating, indoor trees, and built-in shelving"
                style={{ filter: "drop-shadow(0 24px 28px rgba(0,0,0,0.18))" }}
                fill
                sizes="(max-aspect-ratio: 16/9) 178vh, 100vw"
                quality={75}
                className="hero-image-reveal object-cover object-center opacity-100"
                priority
              />
              <div
                className="hero-caption-reveal absolute inset-0 z-10 bg-linear-to-t from-black/50 via-transparent to-transparent pointer-events-none transition-opacity duration-300"
                style={{ opacity: Math.max(0, 1 - scrollProgress * 3) }}
              />

            </div>

            {/* Right Column */}
            <div
              className="flex h-full flex-row will-change-transform"
              style={{
                width: `${sideWidth}%`,
                gap: `${gap}px`,
                transform: `translateX(${sideTranslateRight}%) translateY(${sideTranslateY}%)`,
                opacity: sideOpacity,
              }}
            >
              {sideImages.filter(img => img.position === "right").map((img, idx) => (
                <div
                  key={idx}
                  className="relative h-full overflow-hidden will-change-transform"
                  style={{
                    flex: img.span,
                    borderRadius: `${borderRadius}px`,
                  }}
                >
                  <Image
                    src={img.src || "/placeholder.svg"}
                    alt={img.alt}
                    fill
                    sizes="145vh"
                    quality={75}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* CTA Button */}
        <div
          className="hero-caption-reveal absolute left-0 right-0 z-30 flex justify-center pointer-events-none transition-opacity duration-300"
          style={{
            opacity: Math.max(0, 1 - scrollProgress * 3),
            bottom: "16%" // Keeping original positioning
          }}
        >
          <Link
            href="/contact"
            className="group flex items-center gap-2 bg-white/90 px-6 py-3 text-[10px] md:px-7 md:py-3.5 md:text-xs font-semibold uppercase tracking-[0.15em] text-black backdrop-blur-md transition-all hover:bg-white hover:scale-105 pointer-events-auto whitespace-nowrap"
          >
            Start your project
          </Link>
        </div>

        {/* Traveling Text */}
        <div
          className="hero-caption-reveal absolute left-0 right-0 z-20 flex justify-center pointer-events-none"
          style={{
            bottom: `calc(12% - ${scrollProgress * 12}% - ${scrollProgress * 68}px)`,
          }}
        >
          <p
             className="text-sm tracking-[0.2em] transition-colors duration-500"
             style={{
               color: scrollProgress > 0.8 ? '#c0392b' : '#f0b38b',
               textShadow: scrollProgress < 0.5 ? '0 2px 4px rgba(0,0,0,0.5)' : 'none'
             }}
             lang="ne"
          >
            मायाले सजिएको घर
          </p>
        </div>
      </div>

      {/* Scroll space to enable animation */}
      <div className="h-[150vh] motion-reduce:hidden" />
    </section>
  );
}
