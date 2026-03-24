// All nutritional values are per 100g unless otherwise specified
// Prices are per serving (default grams shown)

export const proteins = [
  {
    id: 'chicken-breast',
    name: 'Roasted Chicken Breast',
    image: '🍗',
    imageUrl: 'https://picsum.photos/seed/chicken-breast/400/300',
    pricePerServing: 7.70,
    defaultGrams: 150,
    per100g: { calories: 165, protein: 31, fats: 3.6, carbs: 0, fiber: 0 },
    badges: ['GF'],
    description: 'Antibiotic-free, herb-roasted'
  },
  {
    id: 'grass-fed-meatballs',
    name: 'Grass-Fed Meatballs',
    image: '🍖',
    imageUrl: 'https://picsum.photos/seed/meatballs/400/300',
    pricePerServing: 8.70,
    defaultGrams: 170,
    per100g: { calories: 227, protein: 17, fats: 17, carbs: 2, fiber: 0 },
    badges: ['GF'],
    description: '90/10 grass-fed beef'
  },
  {
    id: 'crispy-tofu',
    name: 'Crispy Tofu',
    image: '🧈',
    imageUrl: 'https://picsum.photos/seed/crispy-tofu/400/300',
    pricePerServing: 4.20,
    defaultGrams: 120,
    per100g: { calories: 156, protein: 17, fats: 9, carbs: 3, fiber: 2 },
    badges: ['GF', 'P', 'V', 'VG'],
    description: 'Organic, pressed & pan-fried'
  },
  {
    id: 'wild-salmon',
    name: 'Wild-Caught Salmon',
    image: '🐟',
    imageUrl: 'https://picsum.photos/seed/wild-salmon/400/300',
    pricePerServing: 10.00,
    defaultGrams: 140,
    per100g: { calories: 186, protein: 25, fats: 9, carbs: 0, fiber: 0 },
    badges: ['GF', 'P'],
    description: 'Wild-caught Coho, pan-seared'
  },
  {
    id: 'spicy-chicken',
    name: 'Spicy Pulled Chicken',
    image: '🌶️',
    imageUrl: 'https://picsum.photos/seed/spicy-chicken/400/300',
    pricePerServing: 5.60,
    defaultGrams: 130,
    per100g: { calories: 183, protein: 28, fats: 7, carbs: 2, fiber: 0 },
    badges: ['GF'],
    description: 'Slow-cooked with chipotle'
  },
];

export const bases = [
  {
    id: 'jasmine-rice',
    name: 'Jasmine Rice',
    image: '🍚',
    imageUrl: 'https://picsum.photos/seed/jasmine-rice/400/300',
    pricePerServing: 1.00,
    defaultGrams: 150,
    per100g: { calories: 130, protein: 2.7, fats: 0.3, carbs: 28, fiber: 0.4 },
    badges: ['GF', 'VG', 'V'],
    description: 'Organic Thai jasmine'
  },
  {
    id: 'quinoa',
    name: 'Quinoa',
    image: '🌾',
    imageUrl: 'https://picsum.photos/seed/quinoa/400/300',
    pricePerServing: 1.50,
    defaultGrams: 120,
    per100g: { calories: 120, protein: 4.4, fats: 1.9, carbs: 21, fiber: 2.8 },
    badges: ['GF', 'VG', 'V'],
    description: 'Tri-color organic quinoa'
  },
  {
    id: 'baby-kale',
    name: 'Organic Baby Kale',
    image: '🥬',
    imageUrl: 'https://picsum.photos/seed/baby-kale/400/300',
    pricePerServing: 1.10,
    defaultGrams: 60,
    per100g: { calories: 35, protein: 2.9, fats: 0.6, carbs: 4.4, fiber: 4.1 },
    badges: ['GF', 'VG', 'V', 'P'],
    description: 'Local organic farm'
  },
  {
    id: 'mixed-greens',
    name: 'Mixed Greens',
    image: '🥗',
    imageUrl: 'https://picsum.photos/seed/mixed-greens/400/300',
    pricePerServing: 1.80,
    defaultGrams: 80,
    per100g: { calories: 20, protein: 1.5, fats: 0.2, carbs: 3.5, fiber: 2 },
    badges: ['GF', 'VG', 'V', 'P'],
    description: 'Spring mix blend'
  },
  {
    id: 'cauliflower-rice',
    name: 'Cauliflower Rice',
    image: '🥦',
    imageUrl: 'https://picsum.photos/seed/cauliflower-rice/400/300',
    pricePerServing: 1.40,
    defaultGrams: 130,
    per100g: { calories: 25, protein: 2, fats: 0.3, carbs: 5, fiber: 2 },
    badges: ['GF', 'VG', 'V', 'P'],
    description: 'Low-carb alternative'
  },
];

export const veggies = [
  {
    id: 'avocado',
    name: 'Avocado',
    image: '🥑',
    imageUrl: 'https://picsum.photos/seed/avocado/400/300',
    pricePerServing: 0.90,
    defaultGrams: 50,
    per100g: { calories: 160, protein: 2, fats: 15, carbs: 9, fiber: 7 },
    badges: ['GF', 'VG', 'V', 'P'],
    description: 'Ripe Hass avocado'
  },
  {
    id: 'charred-broccoli',
    name: 'Charred Broccoli',
    image: '🥦',
    imageUrl: 'https://picsum.photos/seed/charred-broccoli/400/300',
    pricePerServing: 2.40,
    defaultGrams: 100,
    per100g: { calories: 55, protein: 3.7, fats: 0.6, carbs: 11, fiber: 5.1 },
    badges: ['GF', 'VG', 'V', 'P'],
    description: 'Flame-kissed with garlic'
  },
  {
    id: 'roasted-cauliflower',
    name: 'Roasted Cauliflower',
    image: '🥬',
    imageUrl: 'https://picsum.photos/seed/roasted-cauliflower/400/300',
    pricePerServing: 4.55,
    defaultGrams: 120,
    per100g: { calories: 40, protein: 2, fats: 0.3, carbs: 8, fiber: 2 },
    badges: ['GF', 'VG', 'V', 'P'],
    description: 'Golden roasted florets'
  },
  {
    id: 'harissa-carrots',
    name: 'Harissa Glazed Carrots',
    image: '🥕',
    imageUrl: 'https://picsum.photos/seed/harissa-carrots/400/300',
    pricePerServing: 3.00,
    defaultGrams: 90,
    per100g: { calories: 65, protein: 1, fats: 2, carbs: 12, fiber: 3 },
    badges: ['GF', 'VG', 'V'],
    description: 'Spiced and caramelized'
  },
  {
    id: 'sweet-potato',
    name: 'Tershi Sweet Potato',
    image: '🍠',
    imageUrl: 'https://picsum.photos/seed/sweet-potato/400/300',
    pricePerServing: 1.80,
    defaultGrams: 100,
    per100g: { calories: 90, protein: 2, fats: 0.1, carbs: 21, fiber: 3 },
    badges: ['GF', 'VG', 'V', 'P'],
    description: 'Spiced and roasted'
  },
];

export const sauces = [
  {
    id: 'cilantro-lime',
    name: 'Cilantro Lime Yogurt',
    image: '🫙',
    imageUrl: 'https://picsum.photos/seed/cilantro-lime/400/300',
    pricePerServing: 0.90,
    defaultGrams: 30,
    per100g: { calories: 80, protein: 3, fats: 6, carbs: 4, fiber: 0 },
    badges: ['GF', 'V'],
    description: 'Creamy herb sauce'
  },
  {
    id: 'tahini-amba',
    name: 'Tahini Amba',
    image: '🥣',
    imageUrl: 'https://picsum.photos/seed/tahini-amba/400/300',
    pricePerServing: 0.90,
    defaultGrams: 30,
    per100g: { calories: 307, protein: 9, fats: 28, carbs: 8, fiber: 4 },
    badges: ['GF', 'VG', 'V', 'P'],
    description: 'Middle Eastern classic'
  },
  {
    id: 'green-sauce',
    name: 'Green Sauce',
    image: '🌿',
    imageUrl: 'https://picsum.photos/seed/green-sauce/400/300',
    pricePerServing: 0.70,
    defaultGrams: 25,
    per100g: { calories: 80, protein: 1, fats: 8, carbs: 2, fiber: 1 },
    badges: ['GF', 'V', 'P'],
    description: 'Herb-forward chimichurri'
  },
  {
    id: 'japanese-bbq',
    name: 'Japanese BBQ',
    image: '🍯',
    imageUrl: 'https://picsum.photos/seed/japanese-bbq/400/300',
    pricePerServing: 0.60,
    defaultGrams: 25,
    per100g: { calories: 128, protein: 2, fats: 0, carbs: 30, fiber: 0 },
    badges: ['GF', 'V'],
    description: 'Sweet and savory glaze'
  },
  {
    id: 'harissa-yogurt',
    name: 'Harissa Yogurt',
    image: '🌶️',
    imageUrl: 'https://picsum.photos/seed/harissa-yogurt/400/300',
    pricePerServing: 0.85,
    defaultGrams: 30,
    per100g: { calories: 75, protein: 3, fats: 5, carbs: 5, fiber: 1 },
    badges: ['GF', 'V'],
    description: 'Spicy and cooling'
  },
];

export const garnishes = [
  {
    id: 'feta',
    name: 'Feta Cheese',
    image: '🧀',
    imageUrl: 'https://picsum.photos/seed/feta-cheese/400/300',
    pricePerServing: 0.20,
    defaultGrams: 15,
    per100g: { calories: 264, protein: 14, fats: 21, carbs: 4, fiber: 0 },
    badges: ['GF', 'V'],
    description: 'Greek style crumbles'
  },
  {
    id: 'pico',
    name: 'Pico de Gallo',
    image: '🍅',
    imageUrl: 'https://picsum.photos/seed/pico-gallo/400/300',
    pricePerServing: 1.00,
    defaultGrams: 40,
    per100g: { calories: 25, protein: 1, fats: 0.2, carbs: 5, fiber: 1.5 },
    badges: ['GF', 'VG', 'V', 'P'],
    description: 'Fresh tomato salsa'
  },
  {
    id: 'marinated-egg',
    name: 'Marinated Egg',
    image: '🥚',
    imageUrl: 'https://picsum.photos/seed/marinated-egg/400/300',
    pricePerServing: 2.00,
    defaultGrams: 50,
    per100g: { calories: 155, protein: 13, fats: 11, carbs: 1, fiber: 0 },
    badges: ['GF', 'V'],
    description: 'Soy-marinated soft egg'
  },
  {
    id: 'edamame',
    name: 'Edamame',
    image: '🫛',
    imageUrl: 'https://picsum.photos/seed/edamame/400/300',
    pricePerServing: 0.80,
    defaultGrams: 40,
    per100g: { calories: 121, protein: 11, fats: 5, carbs: 9, fiber: 5 },
    badges: ['GF', 'VG', 'V'],
    description: 'Lightly salted'
  },
  {
    id: 'pickled-onion',
    name: 'Pickled Red Onion',
    image: '🧅',
    imageUrl: 'https://picsum.photos/seed/pickled-onion/400/300',
    pricePerServing: 0.50,
    defaultGrams: 20,
    per100g: { calories: 30, protein: 0.5, fats: 0, carbs: 7, fiber: 1 },
    badges: ['GF', 'VG', 'V', 'P'],
    description: 'Tangy and crunchy'
  },
];

// Smoothie ingredients
export const smoothieFruits = [
  {
    id: 'banana',
    name: 'Banana',
    image: '🍌',
    imageUrl: 'https://picsum.photos/seed/banana-fruit/400/300',
    pricePerServing: 1.00,
    defaultGrams: 100,
    per100g: { calories: 89, protein: 1.1, fats: 0.3, carbs: 23, fiber: 2.6 },
    badges: ['GF', 'VG', 'V', 'P'],
  },
  {
    id: 'blueberry',
    name: 'Organic Blueberry',
    image: '🫐',
    imageUrl: 'https://picsum.photos/seed/blueberry/400/300',
    pricePerServing: 1.50,
    defaultGrams: 80,
    per100g: { calories: 57, protein: 0.7, fats: 0.3, carbs: 14, fiber: 2.4 },
    badges: ['GF', 'VG', 'V', 'P'],
  },
  {
    id: 'strawberry',
    name: 'Organic Strawberry',
    image: '🍓',
    imageUrl: 'https://picsum.photos/seed/strawberry/400/300',
    pricePerServing: 1.50,
    defaultGrams: 100,
    per100g: { calories: 32, protein: 0.7, fats: 0.3, carbs: 8, fiber: 2 },
    badges: ['GF', 'VG', 'V', 'P'],
  },
  {
    id: 'mango',
    name: 'Mango',
    image: '🥭',
    imageUrl: 'https://picsum.photos/seed/mango-fruit/400/300',
    pricePerServing: 1.35,
    defaultGrams: 80,
    per100g: { calories: 60, protein: 0.8, fats: 0.4, carbs: 15, fiber: 1.6 },
    badges: ['GF', 'VG', 'V', 'P'],
  },
  {
    id: 'pineapple',
    name: 'Pineapple',
    image: '🍍',
    imageUrl: 'https://picsum.photos/seed/pineapple/400/300',
    pricePerServing: 0.90,
    defaultGrams: 80,
    per100g: { calories: 50, protein: 0.5, fats: 0.1, carbs: 13, fiber: 1.4 },
    badges: ['GF', 'VG', 'V', 'P'],
  },
];

export const smoothieProteins = [
  {
    id: 'whey-protein',
    name: 'Grass-Fed Whey Isolate',
    image: '💪',
    imageUrl: 'https://picsum.photos/seed/whey-protein/400/300',
    pricePerServing: 2.40,
    defaultGrams: 25,
    per100g: { calories: 370, protein: 90, fats: 1, carbs: 2, fiber: 0 },
    badges: ['GF', 'V'],
  },
  {
    id: 'pea-protein',
    name: 'Organic Pea Protein',
    image: '🌱',
    imageUrl: 'https://picsum.photos/seed/pea-protein/400/300',
    pricePerServing: 3.00,
    defaultGrams: 25,
    per100g: { calories: 380, protein: 80, fats: 7, carbs: 4, fiber: 6 },
    badges: ['GF', 'VG', 'V', 'P'],
  },
  {
    id: 'collagen',
    name: 'Grass-Fed Collagen',
    image: '✨',
    imageUrl: 'https://picsum.photos/seed/collagen/400/300',
    pricePerServing: 2.50,
    defaultGrams: 15,
    per100g: { calories: 340, protein: 90, fats: 0, carbs: 0, fiber: 0 },
    badges: ['GF'],
  },
];

export const smoothieSupplements = [
  {
    id: 'creatine',
    name: 'Creatine Monohydrate',
    image: '⚡',
    imageUrl: 'https://picsum.photos/seed/creatine/400/300',
    pricePerServing: 1.80,
    defaultGrams: 5,
    per100g: { calories: 0, protein: 0, fats: 0, carbs: 0, fiber: 0 },
    badges: ['GF', 'VG', 'V'],
  },
  {
    id: 'mct-oil',
    name: 'MCT Oil',
    image: '🥥',
    imageUrl: 'https://picsum.photos/seed/mct-oil/400/300',
    pricePerServing: 0.60,
    defaultGrams: 10,
    per100g: { calories: 860, protein: 0, fats: 100, carbs: 0, fiber: 0 },
    badges: ['GF', 'VG', 'V', 'P'],
  },
  {
    id: 'omega3',
    name: 'Omega-3',
    image: '🐟',
    imageUrl: 'https://picsum.photos/seed/omega3/400/300',
    pricePerServing: 0.80,
    defaultGrams: 5,
    per100g: { calories: 900, protein: 0, fats: 100, carbs: 0, fiber: 0 },
    badges: ['GF'],
  },
];

export const smoothieSuperfoods = [
  {
    id: 'cacao',
    name: 'Raw Cacao',
    image: '🍫',
    imageUrl: 'https://picsum.photos/seed/raw-cacao/400/300',
    pricePerServing: 0.20,
    defaultGrams: 10,
    per100g: { calories: 228, protein: 20, fats: 14, carbs: 58, fiber: 33 },
    badges: ['GF', 'VG', 'V', 'P'],
  },
  {
    id: 'chia',
    name: 'Chia Seeds',
    image: '🌰',
    imageUrl: 'https://picsum.photos/seed/chia-seeds/400/300',
    pricePerServing: 0.50,
    defaultGrams: 15,
    per100g: { calories: 486, protein: 17, fats: 31, carbs: 42, fiber: 34 },
    badges: ['GF', 'VG', 'V', 'P'],
  },
  {
    id: 'spirulina',
    name: 'Spirulina',
    image: '🌊',
    imageUrl: 'https://picsum.photos/seed/spirulina/400/300',
    pricePerServing: 0.70,
    defaultGrams: 5,
    per100g: { calories: 290, protein: 57, fats: 8, carbs: 24, fiber: 4 },
    badges: ['GF', 'VG', 'V'],
  },
  {
    id: 'beet-root',
    name: 'Organic Beet Root',
    image: '🍠',
    imageUrl: 'https://picsum.photos/seed/beet-root/400/300',
    pricePerServing: 0.50,
    defaultGrams: 10,
    per100g: { calories: 43, protein: 1.6, fats: 0.2, carbs: 10, fiber: 2.8 },
    badges: ['GF', 'VG', 'V', 'P'],
  },
];

// Chef's signature plates
export const chefPlates = [
  {
    id: 'mediterranean-chicken',
    name: 'Mediterranean Chicken',
    image: '/plates/mediterranean.jpg',
    imageUrl: 'https://picsum.photos/seed/mediterranean-chicken/600/400',
    price: 14.95,
    description: 'Herb-roasted chicken, quinoa, charred broccoli, harissa carrots, tahini amba',
    macros: { calories: 728, protein: 48, fats: 39, carbs: 52, fiber: 8 },
    badges: ['GF'],
  },
  {
    id: 'power-bowl',
    name: 'Power Bowl',
    image: '/plates/power.jpg',
    imageUrl: 'https://picsum.photos/seed/power-bowl/600/400',
    price: 16.50,
    description: 'Wild salmon, brown rice, avocado, edamame, green sauce',
    macros: { calories: 685, protein: 42, fats: 32, carbs: 58, fiber: 12 },
    badges: ['GF', 'P'],
  },
  {
    id: 'plant-warrior',
    name: 'Plant Warrior',
    image: '/plates/plant.jpg',
    imageUrl: 'https://picsum.photos/seed/plant-warrior/600/400',
    price: 13.25,
    description: 'Crispy tofu, cauliflower rice, roasted vegetables, harissa yogurt',
    macros: { calories: 520, protein: 28, fats: 24, carbs: 48, fiber: 14 },
    badges: ['GF', 'VG', 'V'],
  },
];

// Signature smoothies
export const signatureSmoothies = [
  {
    id: 'protein-berry',
    name: 'Protein Berry',
    image: '/smoothies/berry.jpg',
    imageUrl: 'https://picsum.photos/seed/protein-berry/600/400',
    price: 12.55,
    description: 'Organic blueberry, strawberry, banana, spinach, whey protein, whole milk',
    macros: { calories: 270, protein: 33, fats: 6, carbs: 29, fiber: 4 },
    badges: ['GF', 'V'],
  },
  {
    id: 'green-machine',
    name: 'Green Machine',
    image: '/smoothies/green.jpg',
    imageUrl: 'https://picsum.photos/seed/green-machine/600/400',
    price: 11.95,
    description: 'Spinach, banana, mango, pea protein, spirulina, coconut water',
    macros: { calories: 245, protein: 24, fats: 4, carbs: 32, fiber: 6 },
    badges: ['GF', 'VG', 'V'],
  },
  {
    id: 'recovery-blend',
    name: 'Recovery Blend',
    image: '/smoothies/recovery.jpg',
    imageUrl: 'https://picsum.photos/seed/recovery-blend/600/400',
    price: 13.75,
    description: 'Banana, cacao, almond butter, whey protein, creatine, oat milk',
    macros: { calories: 385, protein: 38, fats: 14, carbs: 35, fiber: 5 },
    badges: ['GF', 'V'],
  },
];

// Helper to calculate macros based on grams
export function calculateMacros(item, grams) {
  const multiplier = grams / 100;
  return {
    calories: Math.round(item.per100g.calories * multiplier),
    protein: Math.round(item.per100g.protein * multiplier * 10) / 10,
    fats: Math.round(item.per100g.fats * multiplier * 10) / 10,
    carbs: Math.round(item.per100g.carbs * multiplier * 10) / 10,
    fiber: Math.round(item.per100g.fiber * multiplier * 10) / 10,
  };
}

// Helper to calculate price based on grams
export function calculatePrice(item, grams) {
  const pricePerGram = item.pricePerServing / item.defaultGrams;
  return Math.round(pricePerGram * grams * 100) / 100;
}
