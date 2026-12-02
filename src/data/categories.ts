export type Category = {
  id: string;
  name: string;
  image: string;
};


export const CATEGORIES = [
  {
    id: "stationery",
    name: "Stationery",
    image: require("@/assets/category/stationery.png"),
    backgroundColor: "#EEE4FF",
  },
  {
    id: "snacks",
    name: "Snacks",
    image: require("@/assets/category/snacks.png"),
    backgroundColor: "#FFECE8",
  },
  {
    id: "study-gear",
    name: "Study Gear",
    image: require("@/assets/category/study-gear.png"),
    backgroundColor: "#E5F3F1",
  },
  {
    id: "bottles",
    name: "Bottles",
    image: require("@/assets/category/bottles.png"),
    backgroundColor: "#F9E7F5",
  },
  {
    id: "room-essentials",
    name: "Room Essentials",
    image: require("@/assets/category/room-essentials.png"),
    backgroundColor: "#FFF0DF",
  },
  {
    id: "books",
    name: "Books",
    image: require("@/assets/category/books.png"),
    backgroundColor: "#E9EAFE",
  },
];
