export const featuredDishes = [
  {
    id: "neon-tuna-tartare",
    title: "NEON TUNA TARTARE",
    price: "$24",
    description: "Bluefin tuna, yuzu kosho, black garlic ponzu, and an electric hit of chili oil. Served over crispy rice.",
    fullDescription: "Hand-cut Bluefin tuna marinated in yuzu kosho and black garlic ponzu, flash-seared and served over a bed of crispy sushi rice. Finished with a drizzle of neon chili oil, micro shiso, and crispy shallots for an electric umami bomb.",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2070&auto=format&fit=crop",
    span: "md:col-span-8",
    height: "h-[500px]",
    tags: ["RAW"],
    featured: true,
    ingredients: ["Bluefin Tuna", "Yuzu Kosho", "Black Garlic Ponzu", "Crispy Rice", "Neon Chili Oil", "Micro Shiso"],
    rating: "4.8",
    reviews: "98",
    badges: [{ label: "Gluten-Free", color: "#10b981" }],
  },
  {
    id: "wagyu-bites",
    title: "WAGYU BITES",
    price: "$38",
    description: "A5 Wagyu seared on binchotan, topped with a smoked orange glaze.",
    fullDescription: "Premium A5 Japanese Wagyu beef, seared to perfection on binchotan charcoal. Glazed with a house-made smoked orange reduction and garnished with black sea salt and edible gold leaf. Served with a side of yuzu-pepper aioli.",
    image: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=1931&auto=format&fit=crop",
    span: "md:col-span-4",
    height: "h-[500px]",
    tags: ["SIGNATURE"],
    featured: false,
    ingredients: ["A5 Wagyu Beef", "Binchotan Charcoal", "Smoked Orange Glaze", "Black Sea Salt", "Yuzu-Pepper Aioli"],
    rating: "4.9",
    reviews: "156",
    badges: [{ label: "Premium", color: "#f59e0b" }],
  },
  {
    id: "cyber-spritz",
    title: "CYBER SPRITZ",
    price: "$16",
    description: "Blood orange, gin, elderflower, and an activated charcoal float.",
    fullDescription: "A neon-bright signature cocktail featuring blood orange juice, premium gin, St-Germain elderflower liqueur, and a dramatic activated charcoal float. Served in a geometric highball glass with a dehydrated orange wheel and edible glitter rim.",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop",
    span: "md:col-span-4",
    height: "h-[400px]",
    tags: ["COCKTAIL"],
    featured: false,
    ingredients: ["Blood Orange", "Premium Gin", "Elderflower Liqueur", "Activated Charcoal", "Edible Glitter"],
    rating: "4.6",
    reviews: "72",
    badges: [],
  },
  {
    id: "void-sphere",
    title: "VOID SPHERE",
    price: "$18",
    description: "Valrhona dark chocolate shell hiding a passionfruit and orange core. Served with theatrical warm caramel pour.",
    fullDescription: "A dramatic dark chocolate sphere made with Valrhona 70% cocoa, encasing a passionfruit and orange gel core. Served tableside with a warm caramel pour that melts the shell, revealing the vibrant center. Finished with gold leaf and black sesame crumb.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1974&auto=format&fit=crop",
    span: "md:col-span-8",
    height: "h-[400px]",
    tags: ["SWEET"],
    featured: false,
    reverse: true,
    ingredients: ["Valrhona Chocolate", "Passionfruit", "Orange Gel", "Warm Caramel", "Gold Leaf", "Black Sesame"],
    rating: "4.7",
    reviews: "88",
    badges: [{ label: "Vegetarian", color: "#10b981" }, { label: "Tableside", color: "#f59e0b" }],
  },
];

const extraMenuDetails = {
  "ramen-bowl": {
    fullDescription: "Rich tonkotsu broth simmered for 18 hours, served with hand-pulled noodles, chashu pork, seasoned soft egg, nori, and a drizzle of black garlic oil. Topped with sesame and scallions.",
    ingredients: ["Tonkotsu Broth", "Hand-Pulled Noodles", "Chashu Pork", "Soft Egg", "Nori", "Black Garlic Oil"],
    rating: "4.7", reviews: "134", badges: [{ label: "Popular", color: "#ef4444" }],
  },
  "crispy-calamari": {
    fullDescription: "Tender calamari rings coated in a dramatic black squid ink batter, flash-fried to golden perfection. Served with house-made sriracha aioli, pickled daikon, and fresh lime.",
    ingredients: ["Calamari", "Squid Ink Batter", "Sriracha Aioli", "Pickled Daikon", "Lime"],
    rating: "4.5", reviews: "67", badges: [{ label: "Crispy", color: "#f59e0b" }],
  },
  "black-truffle-pasta": {
    fullDescription: "House-made tagliatelle tossed in a luxurious black truffle cream sauce, finished with shaved Parmigiano-Reggiano and a drizzle of truffle oil. A true indulgence.",
    ingredients: ["Fresh Tagliatelle", "Black Truffle", "Truffle Cream", "Parmigiano-Reggiano", "Truffle Oil"],
    rating: "4.8", reviews: "112", badges: [{ label: "Chef's Pick", color: "#8b5cf6" }],
  },
  "matcha-tiramisu": {
    fullDescription: "A Japanese-Italian fusion dessert with layers of coconut-infused mascarpone, ceremonial-grade matcha, and ladyfingers soaked in matcha latte. Topped with a black sesame crumb and white chocolate shards.",
    ingredients: ["Coconut Mascarpone", "Matcha", "Ladyfingers", "Black Sesame", "White Chocolate"],
    rating: "4.6", reviews: "91", badges: [{ label: "Vegetarian", color: "#10b981" }],
  },
};

export const menuItems = [
  { id: "neon-tuna-tartare", name: "NEON TUNA TARTARE", price: "$24", desc: "Bluefin tuna, yuzu kosho, chili oil, crispy rice", tag: "RAW", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=200&h=200&fit=crop&auto=format" },
  { id: "wagyu-bites", name: "WAGYU BITES", price: "$38", desc: "A5 Wagyu, binchotan seared, smoked orange glaze", tag: "SIGNATURE", image: "https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=200&h=200&fit=crop&auto=format" },
  { id: "ramen-bowl", name: "RAMEN BOWL", price: "$22", desc: "Tonkotsu broth, chashu, soft egg, nori, black garlic oil", tag: "HOT", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=200&h=200&fit=crop&auto=format" },
  { id: "cyber-spritz", name: "CYBER SPRITZ", price: "$16", desc: "Blood orange, gin, elderflower, charcoal float", tag: "COCKTAIL", image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=200&h=200&fit=crop&auto=format" },
  { id: "void-sphere", name: "VOID SPHERE", price: "$18", desc: "Valrhona chocolate, passionfruit, orange caramel", tag: "SWEET", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=200&h=200&fit=crop&auto=format" },
  { id: "crispy-calamari", name: "CRISPY CALAMARI", price: "$19", desc: "Squid ink batter, sriracha aioli, pickled daikon", tag: "APPETIZER", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=200&h=200&fit=crop&auto=format" },
  { id: "black-truffle-pasta", name: "BLACK TRUFFLE PASTA", price: "$34", desc: "Fresh tagliatelle, truffle cream, parmesan", tag: "PASTA", image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=200&h=200&fit=crop&auto=format" },
  { id: "matcha-tiramisu", name: "MATCHA TIRAMISU", price: "$15", desc: "Coconut mascarpone, matcha, black sesame crumb", tag: "SWEET", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=200&h=200&fit=crop&auto=format" },
];

const allDishDetails = {};

featuredDishes.forEach((d) => {
  allDishDetails[d.id] = d;
});

menuItems.forEach((m) => {
  if (!allDishDetails[m.id]) {
    allDishDetails[m.id] = {
      id: m.id,
      title: m.name,
      price: m.price,
      description: m.desc,
      image: m.image.replace("w=200&h=200&fit=crop", "w=2070&fit=crop"),
      tags: [m.tag],
      featured: false,
      ...(extraMenuDetails[m.id] || {}),
    };
  }
});

export function getDishById(id) {
  return allDishDetails[id] || null;
}
