import truffleImg from "@/assets/product-truffle.jpg";
import milkchocImg from "@/assets/product-milkchoc.jpg";
import whitechocImg from "@/assets/product-whitechoc.jpg";
import giftboxImg from "@/assets/product-giftbox.jpg";
import hazelnutImg from "@/assets/product-hazelnut.jpg";
import caramelImg from "@/assets/product-caramel.jpg";
import mintImg from "@/assets/product-mint.jpg";
import strawberryImg from "@/assets/product-strawberry.jpg";
import espressoImg from "@/assets/product-espresso.jpg";
import pistachioImg from "@/assets/product-pistachio.jpg";
import macaronsImg from "@/assets/product-macarons.jpg";
import hotchocImg from "@/assets/product-hotchoc.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  weight: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Gold Dust Truffle",
    price: 24.99,
    image: truffleImg,
    category: "Truffles",
    description: "Hand-rolled dark chocolate truffle dusted with 24k gold cocoa powder. Single-origin Venezuelan cacao.",
    weight: "6 pieces",
    badge: "Bestseller",
  },
  {
    id: "2",
    name: "Velvet Milk Bar",
    price: 12.99,
    image: milkchocImg,
    category: "Bars",
    description: "Creamy 42% milk chocolate bar made with Alpine milk and Ghanaian cocoa beans.",
    weight: "100g",
  },
  {
    id: "3",
    name: "Raspberry Blanc",
    price: 18.99,
    image: whitechocImg,
    category: "Pralines",
    description: "White chocolate pralines filled with tangy raspberry coulis and vanilla cream.",
    weight: "9 pieces",
  },
  {
    id: "4",
    name: "Grand Collection",
    price: 49.99,
    image: giftboxImg,
    category: "Gift Boxes",
    description: "An opulent assortment of 24 hand-crafted chocolates in a ribbon-tied keepsake box.",
    weight: "24 pieces",
    badge: "Premium",
  },
  {
    id: "5",
    name: "Hazelnut Crunch",
    price: 15.99,
    image: hazelnutImg,
    category: "Bars",
    description: "Dark chocolate layered with roasted Piedmont hazelnuts and gianduja praline.",
    weight: "85g",
  },
  {
    id: "6",
    name: "Sea Salt Caramel",
    price: 14.99,
    image: caramelImg,
    category: "Bars",
    description: "Milk chocolate bar with a flowing salted caramel centre and Maldon sea salt flakes.",
    weight: "90g",
  },
  {
    id: "7",
    name: "Midnight Mint",
    price: 13.99,
    image: mintImg,
    category: "Bars",
    description: "70% dark chocolate infused with natural peppermint oil. Cool, intense, and deeply satisfying.",
    weight: "80g",
    badge: "New",
  },
  {
    id: "8",
    name: "Golden Strawberry",
    price: 28.99,
    image: strawberryImg,
    category: "Dipped Fruits",
    description: "Fresh strawberries hand-dipped in dark Belgian chocolate with 24k gold drizzle.",
    weight: "8 pieces",
  },
  {
    id: "9",
    name: "Espresso Bonbons",
    price: 22.99,
    image: espressoImg,
    category: "Truffles",
    description: "Silky dark chocolate shells filled with espresso ganache made from Ethiopian single-origin coffee.",
    weight: "8 pieces",
  },
  {
    id: "10",
    name: "Pistachio Dream",
    price: 16.99,
    image: pistachioImg,
    category: "Bars",
    description: "Milk chocolate bar with a creamy Sicilian pistachio paste filling and roasted pistachio pieces.",
    weight: "90g",
    badge: "New",
  },
  {
    id: "11",
    name: "Velvo Macarons",
    price: 32.99,
    image: macaronsImg,
    category: "Confections",
    description: "Chocolate macarons in assorted flavours: dark ganache, salted caramel, and vanilla bean.",
    weight: "12 pieces",
  },
  {
    id: "12",
    name: "Royal Hot Chocolate",
    price: 19.99,
    image: hotchocImg,
    category: "Beverages",
    description: "Premium hot chocolate flakes made from single-origin cacao. Rich, velvety, and deeply indulgent.",
    weight: "250g",
  },
];
