interface Item {
  id: number;
  name: string;
  image: string;
  price: number;
  description: string;
  // unit: "Kg" | "Ltr";
}

interface Category {
  id: number;
  name: string;
  image: string;
  items: Item[];
}

const categories: Category[] = [
  {
    id: 1,
    name: "Men",
    image: "/demo-images/men.jpg",
    items: [
      {
        id: 1,
        name: "Men's T-Shirt",
        price: 19.99,
        image: "/demo-images/t-shirt.png",
        description: "A comfortable cotton t-shirt for everyday wear.",
      },
      {
        id: 2,
        name: "Men's Jeans",
        price: 49.99,
        image: "/demo-images/m-jeans.jpg",
        description: "Classic blue jeans with a modern fit.",
      },
      {
        id: 3,
        name: "Men's Jacket",
        price: 89.99,
        image: "/demo-images/m-jacket.png",
        description: "Stylish jacket perfect for chilly days.",
      },
      {
        id: 4,
        name: "Men's Sneakers",
        price: 74.99,
        image: "/demo-images/sneakers.png",
        description: "Comfortable sneakers for all-day wear.",
      },
      {
        id: 5,
        name: "Men's Watch",
        price: 199.99,
        image: "/demo-images/watch.jpg",
        description: "A sleek watch to elevate your style.",
      },
      {
        id: 6,
        name: "Men's Polo Shirt",
        price: 29.99,
        image: "/demo-images/polo-shirt.jpg",
        description: "A versatile polo shirt for casual outings.",
      },
      {
        id: 7,
        name: "Men's Shorts",
        price: 34.99,
        image: "/demo-images/m-shorts.png",
        description: "Lightweight shorts for warm weather.",
      },
      {
        id: 8,
        name: "Men's Cap",
        price: 14.99,
        image: "/demo-images/cap.png",
        description: "A trendy cap to complete your look.",
      },
      {
        id: 9,
        name: "Men's Belt",
        price: 24.99,
        image: "/demo-images/belt.png",
        description: "Durable leather belt with a classic design.",
      },
      {
        id: 10,
        name: "Men's Sunglasses",
        price: 49.99,
        image: "/demo-images/sunglasess.png",
        description: "Stylish sunglasses for sunny days.",
      },
    ],
  },
  {
    id: 2,
    name: "Women",
    image: "/demo-images/women.jpg",
    items: [
      {
        id: 11,
        name: "Women's Dress",
        price: 39.99,
        image: "/demo-images/dress.jpg",
        description: "A chic dress perfect for any occasion.",
      },
      {
        id: 12,
        name: "Women's Blouse",
        price: 29.99,
        image: "/demo-images/blouse.png",
        description: "Elegant blouse with a comfortable fit.",
      },
      {
        id: 13,
        name: "Women's Jeans",
        price: 59.99,
        image: "/demo-images/w-jeans.png",
        description: "Stylish jeans with a flattering silhouette.",
      },
      {
        id: 14,
        name: "Women's Heels",
        price: 79.99,
        image: "/demo-images/heels.jpg",
        description: "Sophisticated heels for a polished look.",
      },
      {
        id: 15,
        name: "Women's Handbag",
        price: 119.99,
        image: "/demo-images/handbag.png",
        description: "A spacious handbag with a trendy design.",
      },
      {
        id: 16,
        name: "Women's Scarf",
        price: 19.99,
        image: "/demo-images/scarf.jpg",
        description: "Soft scarf to add a touch of elegance.",
      },
      {
        id: 17,
        name: "Women's Jacket",
        price: 99.99,
        image: "/demo-images/w-jacket.png",
        description: "Warm jacket with a stylish cut.",
      },
      {
        id: 18,
        name: "Women's Skirt",
        price: 34.99,
        image: "/demo-images/skirt.png",
        description: "Flared skirt for a feminine look.",
      },
      {
        id: 19,
        name: "Women's Sunglasses",
        price: 49.99,
        image: "/demo-images/w-sunglass.png",
        description: "Trendy sunglasses to protect your eyes.",
      },
      {
        id: 20,
        name: "Women's Watch",
        price: 199.99,
        image: "/demo-images/women-watch.png",
        description: "Elegant watch to complement any outfit.",
      },
    ],
  },
];

export default categories;
