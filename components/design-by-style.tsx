"use client";

import {
  Sparkles,
  Home,
  Compass,
  Palette,
  Globe,
  Leaf,
  Gem,
  Building2,
} from "lucide-react";
import { ExpandingCards, CardItem } from "@/components/ui/expanding-cards";

const designStyles: CardItem[] = [
  {
    id: "modern",
    title: "Modern",
    description:
      "Clean lines, neutral colors, and sophisticated minimalism create spaces that feel both contemporary and timeless.",
    imgSrc:
      "/images/work/living-06.jpg",
    icon: <Home size={24} />,
    linkHref: "/design-ideas?tab=style&style=modern",
  },
  {
    id: "traditional",
    title: "Traditional",
    description:
      "Classic elegance with rich textures, warm colors, and timeless elements that bring comfort and sophistication to any space.",
    imgSrc:
      "/images/work/bedroom-03.jpg",
    icon: <Gem size={24} />,
    linkHref: "/design-ideas?tab=style&style=traditional",
  },
  {
    id: "contemporary",
    title: "Contemporary",
    description:
      "Current design trends blended with comfort and functionality for fresh, modern living spaces that reflect today's lifestyle.",
    imgSrc:
      "/images/work/bedroom-01.jpg",
    icon: <Sparkles size={24} />,
    linkHref: "/design-ideas?tab=style&style=contemporary",
  },
  {
    id: "minimalist",
    title: "Minimalist",
    description:
      "Less is more with decluttered spaces, simple forms, and a focus on essential elements that create calm, organized environments.",
    imgSrc:
      "/images/work/living-08.jpg",
    icon: <Compass size={24} />,
    linkHref: "/design-ideas?tab=style&style=minimalist",
  },
  {
    id: "industrial",
    title: "Industrial",
    description:
      "Raw materials, exposed elements, and urban aesthetics create bold, edgy spaces with character and modern appeal.",
    imgSrc:
      "/images/work/living-09.jpg",
    icon: <Building2 size={24} />,
    linkHref: "/design-ideas?tab=style&style=industrial",
  },
  {
    id: "scandinavian",
    title: "Scandinavian",
    description:
      "Simple, functional designs with natural materials, light colors, and cozy elements that create warm, inviting spaces.",
    imgSrc:
      "/images/work/living-10.jpg",
    icon: <Leaf size={24} />,
    linkHref: "/design-ideas?tab=style&style=scandinavian",
  },
  {
    id: "bohemian",
    title: "Bohemian",
    description:
      "Eclectic, free-spirited designs with vibrant colors, patterns, and global influences that create unique, personalized spaces.",
    imgSrc:
      "/images/work/living-11.jpg",
    icon: <Palette size={24} />,
    linkHref: "/design-ideas?tab=style&style=bohemian",
  },
  {
    id: "coastal",
    title: "Coastal",
    description:
      "Light, airy designs inspired by the sea with soft colors, natural textures, and relaxed vibes for a beach-inspired atmosphere.",
    imgSrc:
      "/images/work/living-01.jpg",
    icon: <Globe size={24} />,
    linkHref: "/design-ideas?tab=style&style=coastal",
  },
];

export default function DesignByStyle() {
  return (
    <div className="flex w-full flex-col items-center justify-center space-y-8 bg-background p-4 md:p-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Design by Style
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Explore different interior design styles and find the perfect aesthetic that matches your personality and lifestyle.
        </p>
      </div>
      <ExpandingCards items={designStyles} defaultActiveIndex={0} />
    </div>
  );
}
