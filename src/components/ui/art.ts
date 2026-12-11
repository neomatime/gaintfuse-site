import type { ArtKey } from "@/content/types";

/**
 * Photography supplied for the project. Web copies are made by scripts/prepare-photos.mjs from the
 * originals in assets/photography. Origin and usage rights are still to be confirmed (spec 06 §6).
 */
export const art: Record<ArtKey, { src: string; alt: string; position: string }> = {
  peaks: { src: "/images/photos/peaks.webp", alt: "Mountain peaks catching the sunrise above low cloud", position: "72% 50%" },
  ridge: { src: "/images/photos/ridge.webp", alt: "A golden ridge above misty mountains", position: "70% 50%" },
  clouds: { src: "/images/photos/clouds.webp", alt: "Sunlit ridges rising above the clouds", position: "65% 50%" },
  layers: { src: "/images/photos/layers.webp", alt: "Layered mountain ranges at sunrise", position: "65% 50%" },
  dawn: { src: "/images/photos/dawn.webp", alt: "Rugged mountain ridges at dawn", position: "70% 50%" },
  summit: { src: "/images/photos/summit.webp", alt: "A summit in golden light above misty ridges", position: "70% 50%" },
  valleys: { src: "/images/photos/valleys.webp", alt: "Mist lying across mountain valleys", position: "60% 50%" },
  cliffs: { src: "/images/photos/cliffs.webp", alt: "Rugged cliffs wrapped in golden mist", position: "70% 50%" },
  highlands: { src: "/images/photos/highlands.webp", alt: "Highland ridges and mist in the late light", position: "60% 50%" },
  horizon: { src: "/images/photos/horizon.webp", alt: "Hazy mountain layers at sunset", position: "65% 50%" },
  mine: { src: "/images/photos/mine.webp", alt: "An open-pit mine at golden hour", position: "55% 50%" },
  quarry: { src: "/images/photos/quarry.webp", alt: "Metallic seams in rock at the edge of a quarry", position: "70% 50%" },
  stone: { src: "/images/photos/stone.webp", alt: "Golden veins running through jagged stone", position: "65% 50%" },
  overlook: { src: "/images/photos/overlook.webp", alt: "A cantilevered concrete overlook at sunrise", position: "70% 50%" },
  glass: { src: "/images/photos/glass.webp", alt: "A modern glass facade at golden hour", position: "70% 50%" },
  arc: { src: "/images/photos/arc.webp", alt: "A sweeping concrete arc at sunset", position: "72% 50%" },
  curves: { src: "/images/photos/curves.webp", alt: "Curved concrete architecture at golden hour", position: "68% 50%" },
  concrete: { src: "/images/photos/concrete.webp", alt: "Sculptural concrete planes in teal light", position: "68% 50%" },
  sail: { src: "/images/photos/sail.webp", alt: "Sail-like concrete forms catching the sun", position: "70% 50%" },
  city: { src: "/images/photos/city.webp", alt: "A city skyline at sunset beside a glass office building", position: "68% 50%" },
  markets: { src: "/images/photos/markets.webp", alt: "A globe overlaid with market price charts", position: "65% 50%" },
  logistics: { src: "/images/photos/logistics.webp", alt: "A rail and port terminal moving mined material", position: "60% 50%" },
  alpine: { src: "/images/photos/alpine.webp", alt: "A snow-covered summit above the clouds", position: "55% 50%" },
  ore: { src: "/images/photos/ore.webp", alt: "Ore on a conveyor at a processing plant", position: "35% 50%" },
  energy: { src: "/images/photos/energy.webp", alt: "Solar panels and wind turbines at sunset", position: "60% 50%" },
};
