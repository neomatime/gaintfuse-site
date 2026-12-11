import type { ArtKey } from "@/content/types";

/**
 * Photography supplied for the project. Web copies are made by scripts/prepare-photos.mjs from the
 * originals in assets/photography. Origin and usage rights are still to be confirmed (spec 06 §6).
 */
export const art: Record<ArtKey, { src: string; alt: string; position: string }> = {
  peaks: { src: "/images/photos/peaks.webp", alt: "Mountain peaks catching the sunrise above low cloud", position: "72% 50%" },
  turbines: { src: "/images/photos/turbines.webp", alt: "Wind turbines along a hillside under a broad evening sky", position: "40% 50%" },
  executive: { src: "/images/photos/executive.webp", alt: "A professional at a desk reviewing a market chart above the city", position: "45% 50%" },
  corridor: { src: "/images/photos/corridor.webp", alt: "Two colleagues walking through a concrete and glass office", position: "68% 50%" },
  documents: { src: "/images/photos/documents.webp", alt: "A hand marking up printed investment charts at a desk", position: "30% 50%" },
  meeting: { src: "/images/photos/meeting.webp", alt: "Colleagues discussing reports around a boardroom table", position: "50% 50%" },
  skyline: { src: "/images/photos/skyline.webp", alt: "A professional looking out over a city from a high office", position: "65% 50%" },
  plaza: { src: "/images/photos/plaza.webp", alt: "Stone and glass architecture rising above wide steps", position: "70% 50%" },
  facade: { src: "/images/photos/facade.webp", alt: "A glass facade reflecting a cloudy sky", position: "70% 50%" },
  coast: { src: "/images/photos/coast.webp", alt: "A rocky coastline meeting a wide, calm sea", position: "55% 50%" },
  mist: { src: "/images/photos/mist.webp", alt: "Mist settling between layered mountain ridges", position: "55% 50%" },
  mine: { src: "/images/photos/mine.webp", alt: "An open-pit mine with its processing plant", position: "55% 50%" },
  farm: { src: "/images/photos/farm.webp", alt: "Rows of crops across rolling farmland below distant mountains", position: "60% 50%" },
};
