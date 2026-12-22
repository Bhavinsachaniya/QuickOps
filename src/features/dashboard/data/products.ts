export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  accent: "lavender" | "peach" | "mint" | "blue" | "yellow" | "rose";
};

export const products: Product[] = [
  { id: "PRD-001", name: "Studio Headphones", category: "Audio", price: 149, stock: 42, accent: "lavender" },
  { id: "PRD-002", name: "Desk Lamp", category: "Home", price: 89, stock: 18, accent: "peach" },
  { id: "PRD-003", name: "Wireless Keyboard", category: "Accessories", price: 119, stock: 0, accent: "mint" },
  { id: "PRD-004", name: "Travel Tumbler", category: "Lifestyle", price: 35, stock: 76, accent: "blue" },
  { id: "PRD-005", name: "Minimal Notebook", category: "Stationery", price: 24, stock: 12, accent: "yellow" },
  { id: "PRD-006", name: "Portable Speaker", category: "Audio", price: 79, stock: 29, accent: "rose" },
];

