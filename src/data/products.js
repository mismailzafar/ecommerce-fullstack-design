// Fake product data — stands in for the backend until Week 2
// Once Express + MongoDB are ready, this file gets deleted and
// pages will fetch this same shape of data from the API instead.
//
// `image` uses LoremFlickr — a free placeholder-photo service made for
// developers, pulling real (but not product-specific) photos by keyword.
// No copyright risk since it's built for exactly this use case. Swap
// these for real product photos once you have them from your friend.

const products = [
  {
    id: 1,
    name: "Classic Sneaker",
    category: "Footwear",
    price: 59,
    stock: 12,
    image: "https://loremflickr.com/500/500/sneakers?lock=1",
    description:
      "A clean, everyday sneaker built with breathable canvas and a cushioned sole. Pairs with anything.",
  },
  {
    id: 2,
    name: "Canvas Tote",
    category: "Bags",
    price: 34,
    stock: 20,
    image: "https://loremflickr.com/500/500/totebag?lock=2",
    description:
      "Durable canvas tote with reinforced handles. Fits a laptop, notebooks, and everyday essentials.",
  },
  {
    id: 3,
    name: "Leather Watch",
    category: "Accessories",
    price: 89,
    stock: 8,
    image: "https://loremflickr.com/500/500/wristwatch?lock=3",
    description:
      "Minimalist leather-strap watch with a stainless steel case. Water-resistant up to 30m.",
  },
  {
    id: 4,
    name: "Everyday Hoodie",
    category: "Apparel",
    price: 45,
    stock: 15,
    image: "https://loremflickr.com/500/500/hoodie?lock=4",
    description:
      "Heavyweight cotton hoodie with a relaxed fit. Pre-shrunk fabric, holds its shape wash after wash.",
  },
  {
    id: 5,
    name: "Wireless Earbuds",
    category: "Electronics",
    price: 79,
    stock: 25,
    image: "https://loremflickr.com/500/500/earbuds?lock=5",
    description:
      "Compact wireless earbuds with 20-hour battery life and noise isolation.",
  },
  {
    id: 6,
    name: "Ceramic Mug Set",
    category: "Home",
    price: 24,
    stock: 30,
    image: "https://loremflickr.com/500/500/ceramicmug?lock=6",
    description:
      "Set of two matte-finish ceramic mugs. Microwave and dishwasher safe.",
  },
  {
    id: 7,
    name: "Denim Jacket",
    category: "Apparel",
    price: 68,
    stock: 10,
    image: "https://loremflickr.com/500/500/denimjacket?lock=7",
    description:
      "Classic mid-wash denim jacket with a slightly boxy cut. Built to be lived in.",
  },
  {
    id: 8,
    name: "Desk Lamp",
    category: "Home",
    price: 39,
    stock: 18,
    image: "https://loremflickr.com/500/500/desklamp?lock=8",
    description:
      "Adjustable LED desk lamp with three brightness settings and a USB charging port.",
  },
];

export default products;
