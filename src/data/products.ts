export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "prod-notebook",
    categoryId: "stationery",
    name: "Ruled Notebook Pack",
    price: 120,
    quantity: "100 pages",
    image:
      "https://placehold.co/180x180/5B21B6/FFFFFF?text=Notebook+Pack&font=roboto",
  },
  {
    id: "prod-gel-pens",
    categoryId: "stationery",
    name: "Gel Pens Set",
    price: 60,
    quantity: "5 pens",
    image:
      "https://placehold.co/180x180/5B21B6/FFFFFF?text=Gel+Pens&font=roboto",
  },
  {
    id: "prod-sticky-notes",
    categoryId: "stationery",
    name: "Sticky Notes",
    price: 40,
    quantity: "3 pads",
    image:
      "https://placehold.co/180x180/5B21B6/FFFFFF?text=Sticky+Notes&font=roboto",
  },
  {
    id: "prod-granola",
    categoryId: "snacks",
    name: "Granola Bars",
    price: 90,
    quantity: "6 bars",
    image:
      "https://placehold.co/180x180/D97706/FFFFFF?text=Granola+Bars&font=roboto",
  },
  {
    id: "prod-chickpeas",
    categoryId: "snacks",
    name: "Roasted Chickpeas",
    price: 50,
    quantity: "200 g",
    image:
      "https://placehold.co/180x180/D97706/FFFFFF?text=Chickpeas&font=roboto",
  },
  {
    id: "prod-noodles",
    categoryId: "snacks",
    name: "Instant Noodles Cup",
    price: 35,
    quantity: "1 cup",
    image:
      "https://placehold.co/180x180/D97706/FFFFFF?text=Noodles+Cup&font=roboto",
  },
  {
    id: "prod-desk-organizer",
    categoryId: "study-gear",
    name: "Desk Organizer",
    price: 299,
    quantity: "1 piece",
    image:
      "https://placehold.co/180x180/059669/FFFFFF?text=Desk+Organizer&font=roboto",
  },
  {
    id: "prod-table-lamp",
    categoryId: "study-gear",
    name: "LED Table Lamp",
    price: 599,
    quantity: "1 piece",
    image:
      "https://placehold.co/180x180/059669/FFFFFF?text=Table+Lamp&font=roboto",
  },
  {
    id: "prod-steel-bottle",
    categoryId: "bottles",
    name: "Steel Water Bottle",
    price: 349,
    quantity: "750 ml",
    image:
      "https://placehold.co/180x180/2563EB/FFFFFF?text=Steel+Bottle&font=roboto",
  },
  {
    id: "prod-sipper",
    categoryId: "bottles",
    name: "Sipper Bottle",
    price: 249,
    quantity: "500 ml",
    image:
      "https://placehold.co/180x180/2563EB/FFFFFF?text=Sipper&font=roboto",
  },
  {
    id: "prod-extension-board",
    categoryId: "room-essentials",
    name: "Extension Board",
    price: 449,
    quantity: "1 piece",
    image:
      "https://placehold.co/180x180/7C3AED/FFFFFF?text=Extension+Board&font=roboto",
  },
  {
    id: "prod-laundry-basket",
    categoryId: "room-essentials",
    name: "Laundry Basket",
    price: 399,
    quantity: "1 piece",
    image:
      "https://placehold.co/180x180/7C3AED/FFFFFF?text=Laundry+Basket&font=roboto",
  },
];
