export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  title: string;
  priority?: boolean;
}

// Full gallery images
export const galleryImages: GalleryImage[] = [
  { id: 1, src: "/images/red.webp", alt: "Abstract red composition", title: "Crimson Flow" },
  { id: 2, src: "/images/red-orange.webp", alt: "Abstract red-orange gradient", title: "Ember Glow" },
  { id: 3, src: "/images/orange-yellow.webp", alt: "Abstract orange-yellow blend", title: "Sunset Haze" },
  { id: 4, src: "/images/yellow.webp", alt: "Abstract yellow tones", title: "Golden Light" },
  { id: 5, src: "/images/couch.webp", alt: "Minimalist couch in modern interior", title: "Still Life" },
  { id: 6, src: "/images/hotel.webp", alt: "Modern hotel interior with warm lighting", title: "Urban Retreat" },
  { id: 7, src: "/images/car.webp", alt: "Classic car in cinematic lighting", title: "Road Story" },
  { id: 8, src: "/images/blue.webp", alt: "Abstract blue depth composition", title: "Deep Blue" },
];

// Hero images derived from gallery to prevent data drift
const HERO_IDS = [1, 2, 4, 6, 7];
export const heroImages: GalleryImage[] = HERO_IDS.map((id, i) => {
  const img = galleryImages.find((g) => g.id === id)!;
  return i === 0 ? { ...img, priority: true } : img;
});
