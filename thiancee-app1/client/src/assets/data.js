const images = {
  soups: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
  rice: "https://images.unsplash.com/photo-1603133872878-684f208fb84b",
  swallow: "https://images.unsplash.com/photo-1625944230969-7c0b6c2b5f2a",
  grills: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
  drinks: "https://images.unsplash.com/photo-1582450871972-ab5ca641643d",
  breakfast: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d",
  snacks: "https://images.unsplash.com/photo-1600891963935-c9e5f8b5f6c6",
  seafood: "https://images.unsplash.com/photo-1562967916-eb82221dfb92",
  desserts: "https://images.unsplash.com/photo-1551024506-0bccd828d307",
  specials: "https://images.unsplash.com/photo-1600891963930-0e98d9b6c66d"
};

const generateItems = (category, image) =>
  Array.from({ length: 10 }).map((_, i) => ({
    id: `${category}-${i}`,
    name: `${category} Special ${i + 1}`,
    description: `Delicious ${category.toLowerCase()} prepared fresh`,
    price: 1500 + i * 200,
    image
  }));

export const foodData = [
  { category: "Soups", items: generateItems("Soup", images.soups) },
  { category: "Rice", items: generateItems("Rice", images.rice) },
  { category: "Swallow", items: generateItems("Swallow", images.swallow) },
  { category: "Grills", items: generateItems("Grill", images.grills) },
  { category: "Drinks", items: generateItems("Drink", images.drinks) },
  { category: "Breakfast", items: generateItems("Breakfast", images.breakfast) },
  { category: "Snacks", items: generateItems("Snack", images.snacks) },
  { category: "Seafood", items: generateItems("Seafood", images.seafood) },
  { category: "Desserts", items: generateItems("Dessert", images.desserts) },
  { category: "Specials", items: generateItems("Special", images.specials) }
];