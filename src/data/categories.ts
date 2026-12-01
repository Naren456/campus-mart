export type Category = {
  id: string;
  name: string;
  image: string;
};

export const CATEGORIES: Category[] = [
  {
    id: "stationery",
    name: "Stationery",
    image:
      "https://placehold.co/150x150/5B21B6/FFFFFF?text=Stationery&font=roboto",
  },
  {
    id: "snacks",
    name: "Snacks",
    image: "https://placehold.co/150x150/D97706/FFFFFF?text=Snacks&font=roboto",
  },
  {
    id: "study-gear",
    name: "Study Gear",
    image:
      "https://placehold.co/150x150/059669/FFFFFF?text=Study+Gear&font=roboto",
  },
  {
    id: "bottles",
    name: "Bottles",
    image: "https://placehold.co/150x150/2563EB/FFFFFF?text=Bottles&font=roboto",
  },
  {
    id: "room-essentials",
    name: "Room Essentials",
    image:
      "https://placehold.co/150x150/7C3AED/FFFFFF?text=Room+Essentials&font=roboto",
  },
];
