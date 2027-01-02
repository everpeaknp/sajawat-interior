"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  // Scroll to top on page change
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  // Show button on scroll
  useEffect(() => {
    const small = window.matchMedia("(width < 64rem)");
    let last = window.scrollY;
    const toggleVisibility = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6 && y > 300) return;
      // On phones and tablets it would cover what is being read, so it only comes out on the way back up.
      setIsVisible(y > 300 && (!small.matches || y < last));
      last = y;
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
    });
  };

  return (
    <button
      type="button"
      disabled={!isVisible}
      onClick={scrollToTop}
      className={`scroll-to-top fixed bottom-8 right-6 md:right-10 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#e99816] text-white transition-all duration-300 hover:bg-[#d8890b] focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-2 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      }`}
      aria-label="Scroll to top"
    >
      <ArrowUp size={20} />
    </button>
  );
}