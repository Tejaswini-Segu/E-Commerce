export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  category: string;
  image: string;
  description: string;
  specifications: { [key: string]: string };
  inStock: boolean;
  tags?: string[];
}

export interface Review {
  id: number;
  productId: number;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export const categories = [
  { id: 1, name: "Electronics", icon: "Smartphone" },
  { id: 2, name: "Fashion", icon: "Shirt" },
  { id: 3, name: "Home & Living", icon: "Home" },
  { id: 4, name: "Books", icon: "BookOpen" },
  { id: 5, name: "Sports", icon: "Dumbbell" },
  { id: 6, name: "Beauty", icon: "Sparkles" },
  { id: 7, name: "Toys", icon: "GamepadIcon" },
  { id: 8, name: "Automotive", icon: "Car" },
];

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 79.99,
    originalPrice: 129.99,
    rating: 4.5,
    reviews: 328,
    category: "Electronics",
    image: "/images/product1.svg",
    description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and professionals.",
    specifications: {
      "Battery Life": "30 hours",
      "Connectivity": "Bluetooth 5.0",
      "Noise Cancellation": "Active ANC",
      "Weight": "250g",
      "Warranty": "1 year"
    },
    inStock: true,
    tags: ["Trending", "Best Seller"]
  },
  {
    id: 2,
    name: "Smart Watch Series 7",
    price: 299.99,
    originalPrice: 399.99,
    rating: 4.8,
    reviews: 512,
    category: "Electronics",
    image: "/images/product2.svg",
    description: "Advanced smartwatch with health monitoring, GPS tracking, and seamless smartphone integration. Water resistant up to 50 meters.",
    specifications: {
      "Display": "1.9 inch AMOLED",
      "Battery": "48 hours",
      "Water Resistant": "50m",
      "Sensors": "Heart Rate, SpO2, GPS",
      "Compatibility": "iOS & Android"
    },
    inStock: true,
    tags: ["New Arrival"]
  },
  {
    id: 3,
    name: "Leather Crossbody Bag",
    price: 89.99,
    rating: 4.3,
    reviews: 156,
    category: "Fashion",
    image: "/images/product3.svg",
    description: "Elegant genuine leather crossbody bag with adjustable strap. Perfect for everyday use with multiple compartments for organization.",
    specifications: {
      "Material": "Genuine Leather",
      "Dimensions": "25x20x8 cm",
      "Strap": "Adjustable",
      "Compartments": "3 main + 2 pockets",
      "Color": "Brown"
    },
    inStock: true,
    tags: []
  },
  {
    id: 4,
    name: "Running Shoes - Pro Series",
    price: 119.99,
    originalPrice: 159.99,
    rating: 4.7,
    reviews: 892,
    category: "Sports",
    image: "/images/shoes.svg",
    description: "Professional running shoes with advanced cushioning technology and breathable mesh upper. Designed for maximum comfort and performance.",
    specifications: {
      "Upper Material": "Breathable Mesh",
      "Sole": "EVA Cushioning",
      "Weight": "280g per shoe",
      "Sizes": "US 6-13",
      "Purpose": "Running, Training"
    },
    inStock: true,
    tags: ["Best Seller"]
  },
  {
    id: 5,
    name: "Organic Cotton T-Shirt",
    price: 24.99,
    rating: 4.4,
    reviews: 234,
    category: "Fashion",
    image: "/images/tshirt.svg",
    description: "Comfortable organic cotton t-shirt available in multiple colors. Eco-friendly and soft on skin.",
    specifications: {
      "Material": "100% Organic Cotton",
      "Fit": "Regular",
      "Sizes": "XS-XXL",
      "Care": "Machine Washable",
      "Origin": "Made in USA"
    },
    inStock: true,
    tags: []
  },
  {
    id: 6,
    name: "Ceramic Coffee Mug Set",
    price: 34.99,
    rating: 4.6,
    reviews: 445,
    category: "Home & Living",
    image: "/images/mugs.svg",
    description: "Set of 4 handcrafted ceramic coffee mugs. Microwave and dishwasher safe. Each mug holds 12oz.",
    specifications: {
      "Quantity": "4 mugs",
      "Capacity": "12oz each",
      "Material": "Ceramic",
      "Microwave Safe": "Yes",
      "Dishwasher Safe": "Yes"
    },
    inStock: true,
    tags: []
  },
  {
    id: 7,
    name: "Yoga Mat Premium",
    price: 49.99,
    rating: 4.8,
    reviews: 678,
    category: "Sports",
    image: "/images/yoga.svg",
    description: "Extra thick yoga mat with non-slip surface. Includes carrying strap. Perfect for yoga, pilates, and home workouts.",
    specifications: {
      "Thickness": "6mm",
      "Dimensions": "183cm x 61cm",
      "Material": "TPE",
      "Non-Slip": "Yes",
      "Includes": "Carrying strap"
    },
    inStock: true,
    tags: ["Trending"]
  },
  {
    id: 8,
    name: "Wireless Phone Charger",
    price: 29.99,
    originalPrice: 49.99,
    rating: 4.2,
    reviews: 567,
    category: "Electronics",
    image: "/images/charger.svg",
    description: "Fast wireless charging pad compatible with all Qi-enabled devices. Sleek design with LED indicator.",
    specifications: {
      "Power": "15W Fast Charging",
      "Compatibility": "Qi-enabled devices",
      "Cable": "USB-C included",
      "Safety": "Overcharge protection",
      "Design": "Aluminum body"
    },
    inStock: true,
    tags: []
  },
  {
    id: 9,
    name: "Bestseller Novel Collection",
    price: 39.99,
    rating: 4.9,
    reviews: 1203,
    category: "Books",
    image: "/images/books.svg",
    description: "Collection of 3 award-winning contemporary novels. Perfect for book lovers and gift giving.",
    specifications: {
      "Quantity": "3 books",
      "Format": "Paperback",
      "Language": "English",
      "Total Pages": "~1200",
      "Genre": "Contemporary Fiction"
    },
    inStock: true,
    tags: ["Best Seller"]
  },
  {
    id: 10,
    name: "Stainless Steel Water Bottle",
    price: 27.99,
    rating: 4.5,
    reviews: 890,
    category: "Sports",
    image: "/images/bottle.svg",
    description: "Insulated stainless steel water bottle keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and leak-proof.",
    specifications: {
      "Capacity": "750ml",
      "Material": "Stainless Steel",
      "Insulation": "Double-walled",
      "Cold": "24 hours",
      "Hot": "12 hours"
    },
    inStock: true,
    tags: []
  },
  {
    id: 11,
    name: "LED Desk Lamp",
    price: 45.99,
    rating: 4.4,
    reviews: 342,
    category: "Home & Living",
    image: "/images/lamp.svg",
    description: "Modern LED desk lamp with adjustable brightness and color temperature. USB charging port included.",
    specifications: {
      "Power": "12W LED",
      "Brightness": "5 levels",
      "Color Temp": "3 modes",
      "USB Port": "1A charging",
      "Material": "Aluminum alloy"
    },
    inStock: true,
    tags: []
  },
  {
    id: 12,
    name: "Natural Skincare Set",
    price: 64.99,
    originalPrice: 89.99,
    rating: 4.7,
    reviews: 523,
    category: "Beauty",
    image: "/images/skincare.svg",
    description: "Complete skincare routine with cleanser, toner, serum, and moisturizer. All natural ingredients suitable for all skin types.",
    specifications: {
      "Products": "4-piece set",
      "Ingredients": "Natural & Organic",
      "Skin Type": "All types",
      "Cruelty-Free": "Yes",
      "Volume": "100ml each"
    },
    inStock: true,
    tags: ["Trending"]
  },
  {
    id: 13,
    name: "Mechanical Keyboard RGB",
    price: 89.99,
    rating: 4.6,
    reviews: 756,
    category: "Electronics",
    image: "/images/keyboard.svg",
    description: "Mechanical gaming keyboard with RGB backlighting and programmable keys. Cherry MX switches for superior typing experience.",
    specifications: {
      "Switches": "Cherry MX Red",
      "Backlighting": "RGB customizable",
      "Layout": "Full-size 104 keys",
      "Connection": "USB-C wired",
      "Software": "Programmable"
    },
    inStock: true,
    tags: []
  },
  {
    id: 14,
    name: "Canvas Backpack",
    price: 54.99,
    rating: 4.3,
    reviews: 289,
    category: "Fashion",
    image: "/images/backpack.svg",
    description: "Vintage-style canvas backpack with leather accents. Spacious main compartment and padded laptop sleeve.",
    specifications: {
      "Material": "Canvas + Leather",
      "Laptop": "Up to 15.6 inch",
      "Capacity": "20L",
      "Pockets": "Multiple compartments",
      "Straps": "Padded adjustable"
    },
    inStock: true,
    tags: []
  },
  {
    id: 15,
    name: "Essential Oil Diffuser",
    price: 38.99,
    rating: 4.5,
    reviews: 612,
    category: "Home & Living",
    image: "/images/diffuser.svg",
    description: "Ultrasonic aromatherapy diffuser with 7 LED color options. Whisper-quiet operation with auto shut-off.",
    specifications: {
      "Capacity": "300ml",
      "Run Time": "Up to 10 hours",
      "LED": "7 color options",
      "Coverage": "30-40 sqm",
      "Auto Shutoff": "Yes"
    },
    inStock: true,
    tags: []
  },
  {
    id: 16,
    name: "Bluetooth Speaker Portable",
    price: 59.99,
    originalPrice: 79.99,
    rating: 4.7,
    reviews: 834,
    category: "Electronics",
    image: "/images/speaker.svg",
    description: "Waterproof portable Bluetooth speaker with 360° sound. 20-hour battery life and built-in microphone.",
    specifications: {
      "Battery": "20 hours",
      "Bluetooth": "5.0",
      "Waterproof": "IPX7",
      "Power": "20W output",
      "Features": "Built-in mic"
    },
    inStock: true,
    tags: ["Best Seller"]
  }
];

export const reviews: Review[] = [
  {
    id: 1,
    productId: 1,
    userName: "Sarah M.",
    rating: 5,
    comment: "Amazing sound quality! The noise cancellation works perfectly on my daily commute.",
    date: "2026-03-10"
  },
  {
    id: 2,
    productId: 1,
    userName: "John D.",
    rating: 4,
    comment: "Great headphones, but the ear cups could be a bit more comfortable for extended wear.",
    date: "2026-03-08"
  },
  {
    id: 3,
    productId: 2,
    userName: "Emily R.",
    rating: 5,
    comment: "This smartwatch is incredible! Tracks everything I need and the battery lasts longer than advertised.",
    date: "2026-03-12"
  },
  {
    id: 4,
    productId: 2,
    userName: "Mike T.",
    rating: 5,
    comment: "Best smartwatch I've owned. The health features are very accurate.",
    date: "2026-03-05"
  },
  {
    id: 5,
    productId: 4,
    userName: "Jessica L.",
    rating: 5,
    comment: "Perfect running shoes! Very comfortable and great support for long runs.",
    date: "2026-03-14"
  }
];
