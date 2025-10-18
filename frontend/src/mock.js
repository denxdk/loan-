// Mock data for ZEUS STORE

export const products = [
  {
    id: 1,
    name: "NEON THUNDER HOODIE",
    category: "Oversized",
    price: 1499,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
    description: "Premium oversized hoodie with neon accents. Built for street dominance.",
    featured: true,
    stock: 45
  },
  {
    id: 2,
    name: "TECH JOGGERS PRO",
    category: "Regular",
    price: 1099,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=500&fit=crop",
    description: "Futuristic fabric with moisture-wicking technology.",
    featured: true,
    stock: 32
  },
  {
    id: 3,
    name: "FEATHER LIGHT TEE",
    category: "Slim",
    price: 799,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
    description: "Ultra-lightweight performance tee. Breathable excellence.",
    featured: true,
    stock: 78
  },
  {
    id: 4,
    name: "POWER STORM JACKET",
    category: "Oversized",
    price: 2399,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
    description: "Weather-resistant jacket with bold design. Command attention.",
    featured: true,
    stock: 18
  },
  {
    id: 5,
    name: "CYBER SWEATPANTS",
    category: "Regular",
    price: 1299,
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=500&fit=crop",
    description: "Next-gen comfort meets street style.",
    featured: false,
    stock: 55
  },
  {
    id: 6,
    name: "APEX BOMBER",
    category: "Regular",
    price: 1899,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop",
    description: "Classic bomber with modern edge. Timeless power.",
    featured: false,
    stock: 28
  },
  {
    id: 7,
    name: "NEON PULSE SHORTS",
    category: "Slim",
    price: 899,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=500&fit=crop",
    description: "Summer essential with neon detailing.",
    featured: false,
    stock: 92
  },
  {
    id: 8,
    name: "URBAN CARGO PANTS",
    category: "Oversized",
    price: 1599,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=500&fit=crop",
    description: "Multiple pockets, maximum utility. Street-ready design.",
    featured: false,
    stock: 41
  }
];

export const filters = [
  { id: 'oversized', label: 'Oversized', category: 'fit' },
  { id: 'regular', label: 'Regular', category: 'fit' },
  { id: 'slim', label: 'Slim', category: 'fit' },
];

export const sortOptions = [
  { id: 'price-low', label: 'Price: Low → High' },
  { id: 'price-high', label: 'Price: High → Low' },
  { id: 'featured', label: 'Featured' },
];

export const chatbotResponses = [
  { trigger: 'hello', response: 'Welcome to ZEUS STORE! How can I help you dominate your style today?' },
  { trigger: 'hi', response: 'Hey there! Looking for something powerful? Let me know!' },
  { trigger: 'recommend', response: 'Check out our NEON THUNDER HOODIE - it\'s our bestseller this season!' },
  { trigger: 'size', response: 'We offer sizes from S to XXL. Our oversized collection runs large for that signature street look.' },
  { trigger: 'shipping', response: 'Free shipping on orders over ₹1999! Orders usually arrive in 3-5 business days.' },
  { trigger: 'default', response: 'I\'m ZEUS Bot! Ask me about products, sizes, or shipping.' }
];

export const membershipTiers = [
  {
    id: 'elite',
    name: 'ZEUS Elite',
    benefits: ['Free shipping on all orders', 'Early access to drops', 'Exclusive discounts', '24/7 priority support'],
    price: 0,
    description: 'Join for free and unlock exclusive perks'
  }
];