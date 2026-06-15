export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  isLarge?: boolean;
}

export const galleryData: GalleryItem[] = [
  {
    id: "g1",
    src: "/images/gallery/gallery-01.webp",
    alt: "Cold coffee and dosa at Indian Coffee House",
    caption: "Our signature Cold Coffee — made to order",
    isLarge: true,
  },
  {
    id: "g2",
    src: "/images/gallery/gallery-02.webp",
    alt: "Cafe interior",
    caption: "The counter at 9am — before the rush.",
  },
  {
    id: "g3",
    src: "/images/gallery/gallery-03.webp",
    alt: "Fresh chole bhature",
    caption: "Priya ordered this every Sunday for two years.",
  },
  {
    id: "g4",
    src: "/images/gallery/gallery-04.webp",
    alt: "Happy customers",
    caption: "Where Unchahar meets for coffee.",
  },
  {
    id: "g5",
    src: "/images/gallery/gallery-05.webp",
    alt: "Cake slice",
    caption: "Baked fresh this morning.",
  },
];
