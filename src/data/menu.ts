export type MenuCategory = 'All' | 'Grill' | 'Rice & Stews' | 'Small Plates' | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  dietary?: string;
  price: number;
  description: string;
  ingredients: string;
  spiceLevel: 'Mild' | 'Medium' | 'Warm Heat';
  prepNote: string;
  image?: string;
  imageAlt?: string;
  featured: boolean;
  isSharingBox?: boolean;
  includedItems?: string[];
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_feast_spread_1798225393256.jpg',
  alt: 'Rabiu Hassan dining spread featuring smoky jollof rice, charred beef suya skewers with red onions, caramelized sweet plantains, and herb flatbread on dark slate',
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'smoky-jollof-chicken',
    name: 'Smoky Jollof & Fire-Grilled Chicken',
    category: 'Rice & Stews',
    dietary: 'Halal',
    price: 19.50,
    description: 'Long-grain parboiled rice simmered over reduced plum tomato, red bell pepper, thyme, and bay leaf, served with a flame-charred chicken thigh and sweet plantains.',
    ingredients: 'Parboiled rice, roasted plum tomatoes, scotch bonnet, ginger, garlic, thyme, bone-in chicken thigh, ripe plantain.',
    spiceLevel: 'Medium',
    prepNote: 'Cooked in cast-iron pots twice daily',
    image: '/src/assets/images/dish_jollof_chicken_1798225394009.jpg',
    imageAlt: 'Smoky jollof rice in a matte ceramic bowl with charred spiced chicken thigh and caramelized plantains',
    featured: true,
  },
  {
    id: 'beef-suya-plate',
    name: 'Charcoal Beef Suya Platter',
    category: 'Grill',
    dietary: 'Signature',
    price: 22.00,
    description: 'Thinly sliced sirloin marinated in roasted peanut yaji, ground ginger, and clove, seared over hardwood charcoal with crisp red onions and blistered tomatoes.',
    ingredients: 'Beef sirloin, toasted peanut cake (kuli-kuli), dried ginger, cayenne, clove, red onion, heirloom tomatoes, fresh lime.',
    spiceLevel: 'Warm Heat',
    prepNote: 'Marinated 48 hours before grilling',
    image: '/src/assets/images/dish_beef_suya_1798225394170.jpg',
    imageAlt: 'Sliced charcoal-grilled beef suya skewers dusted with yaji spice alongside red onions, lime, and charred tomatoes',
    featured: true,
  },
  {
    id: 'wood-fired-lamb-chops',
    name: 'Spiced Lamb Chops & Pepper Jus',
    category: 'Grill',
    dietary: 'Gluten-Free',
    price: 28.00,
    description: 'Double-cut lamb chops rubbed with fennel, black pepper, and grains of paradise, grilled until tender and glazed with roasted red pepper reduction and charred scallions.',
    ingredients: 'Halal lamb chops, fennel seed, grains of paradise, black pepper, roasted tatashe pepper, garlic, scallions.',
    spiceLevel: 'Medium',
    prepNote: 'Finished to order over open flame',
    image: '/src/assets/images/dish_grilled_lamb_1798225395189.jpg',
    imageAlt: 'Wood-fired spiced lamb chops glazed in roasted pepper jus with charred scallions on a matte charcoal plate',
    featured: true,
  },
  {
    id: 'masa-roasted-pepper-stew',
    name: 'Golden Masa & Roasted Pepper Stew',
    category: 'Small Plates',
    dietary: 'Vegetarian',
    price: 14.50,
    description: 'Four crisp-edged fermented rice cakes griddled in clarified butter, paired with a bright slow-simmered tomato, charred onion, and herb stew.',
    ingredients: 'Short-grain white rice, natural yeast, plum tomatoes, red bell peppers, onions, fresh parsley, herb oil.',
    spiceLevel: 'Mild',
    prepNote: 'Fermented overnight for soft centers',
    image: '/src/assets/images/dish_masa_stew_1798225394741.jpg',
    imageAlt: 'Stack of golden fermented rice cakes beside a stoneware bowl of roasted pepper and tomato stew',
    featured: true,
  },
  {
    id: 'spiced-hibiscus-zobo',
    name: 'Chilled Spiced Hibiscus (Zobo)',
    category: 'Drinks',
    dietary: 'Vegan',
    price: 7.50,
    description: 'House-steeped dried hibiscus blossoms brewed slowly with fresh pineapple rind, crushed ginger root, whole cloves, and a sprig of garden mint.',
    ingredients: 'Dried hibiscus calyces, fresh pineapple, ginger root, clove, cinnamon bark, orange peel, garden mint.',
    spiceLevel: 'Mild',
    prepNote: 'Cold-steeped 18 hours, lightly sweetened',
    image: '/src/assets/images/dish_hibiscus_zobo_1798225394672.jpg',
    imageAlt: 'Chilled ruby-red spiced hibiscus tea with ice, dehydrated pineapple wheel, ginger slice, and mint in a cut-glass tumbler',
    featured: true,
  },
  {
    id: 'rabiu-family-table-box',
    name: 'The Family Table Sharing Box',
    category: 'Rice & Stews',
    dietary: 'Serves 4',
    price: 78.00,
    description: 'Designed for weekend dinners and small gatherings. Complete table spread packed hot with our house sides and sauces ready to serve.',
    ingredients: 'Combines our Smoky Jollof, Charcoal Beef Suya, Golden Masa, Sweet Plantains, Pepper Sauce, and 4 Chilled Hibiscus tumblers.',
    spiceLevel: 'Medium',
    prepNote: 'Packed hot in insulated family trays',
    featured: true,
    isSharingBox: true,
    includedItems: [
      'Full tray Smoky Jollof Rice & 4 Grilled Chicken Thighs',
      'Charcoal Beef Suya Platter with onions & yaji dust',
      '8 Golden Fermented Masa cakes & Roasted Pepper Stew',
      'Caramelized Sweet Plantains & 4 Spiced Hibiscus bottles',
    ],
  },
  // Secondary ledger items (no duplicate image placeholders — rendered in refined typographic ledger)
  {
    id: 'smoked-pepper-soup',
    name: 'Aromatic Goat Pepper Soup',
    category: 'Rice & Stews',
    dietary: 'Gluten-Free',
    price: 17.50,
    description: 'Clear, restorative broth simmered with bone-in goat, uda pods, ehuru seeds, fresh scent leaves, and gentle scotch bonnet warmth.',
    ingredients: 'Bone-in goat, calabash nutmeg, grains of selim, scent leaves, ginger, scotch bonnet.',
    spiceLevel: 'Warm Heat',
    prepNote: 'Slow-simmered 4 hours daily',
    featured: false,
  },
  {
    id: 'sweet-fried-plantains',
    name: 'Caramelized Sweet Plantains (Dodo)',
    category: 'Small Plates',
    dietary: 'Vegan',
    price: 8.50,
    description: 'Ripe sweet plantains sliced on the bias and fried golden, finished with flaky sea salt and a pinch of toasted ginger dust.',
    ingredients: 'Ripe yellow plantains, sunflower oil, sea salt, ground ginger.',
    spiceLevel: 'Mild',
    prepNote: 'Fried fresh to order',
    featured: false,
  },
  {
    id: 'spiced-yam-fries',
    name: 'Crisp Yaji Yam Fries',
    category: 'Small Plates',
    dietary: 'Vegan',
    price: 9.50,
    description: 'Hand-cut white yam batons parboiled and crisped until fluffy inside, tossed with aromatic house yaji and served with lime aioli.',
    ingredients: 'West African white yam, roasted peanut yaji, sea salt, lime herb dipping sauce.',
    spiceLevel: 'Medium',
    prepNote: 'Served crisp with house dipping sauce',
    featured: false,
  },
  {
    id: 'sweet-coconut-puff-puff',
    name: 'Warm Cardamom Puff-Puff',
    category: 'Small Plates',
    dietary: 'Vegetarian',
    price: 8.00,
    description: 'Six airy golden dough fritters delicately perfumed with freshly grated nutmeg and green cardamom, lightly dusted with raw cane sugar.',
    ingredients: 'Wheat flour, yeast, fresh nutmeg, cardamom, cane sugar.',
    spiceLevel: 'Mild',
    prepNote: 'Rolled and fried in four daily batches',
    featured: false,
  },
  {
    id: 'tamarind-ginger-cooler',
    name: 'Kunu & Ginger Tamarind Cooler',
    category: 'Drinks',
    dietary: 'Vegan',
    price: 7.00,
    description: 'Bright tart tamarind steeped with fresh pressed ginger, roasted clove, and a hint of citrus peel poured over crushed ice.',
    ingredients: 'Tamarind pulp, cold-pressed ginger, clove, lemon peel, sparkling water.',
    spiceLevel: 'Mild',
    prepNote: 'Zero artificial syrups',
    featured: false,
  },
  {
    id: 'spiced-millet-kunu',
    name: 'Traditional Roasted Millet Kunu',
    category: 'Drinks',
    dietary: 'Dairy-Free',
    price: 7.50,
    description: 'Silky chilled grain beverage made from stone-ground millet, sweet potato, crushed ginger, and black peppercorn.',
    ingredients: 'Pearl millet, sweet potato, ginger, clove, black peppercorn.',
    spiceLevel: 'Mild',
    prepNote: 'Chilled daily in glass carafes',
    featured: false,
  },
];

export const KITCHEN_METRICS = [
  { value: '14+', label: 'House-ground spice blends roasted weekly' },
  { value: '48 hrs', label: 'Slow dry-brine & yaji marinade for grill cuts' },
  { value: '4', label: 'Fresh masa & puff-puff batches baked daily' },
  { value: '120', label: 'Maximum guest capacity for private catering' },
];

export const CRAFT_PILLARS = [
  {
    number: '01.',
    title: 'Whole-Spice Roasting',
    description: 'Every batch of yaji, suya rub, and stew base begins with whole peanuts, dried ginger, cloves, and grains of paradise toasted dry each morning before grinding.',
  },
  {
    number: '02.',
    title: 'Open-Fire Suya Grill',
    description: 'Our cuts are skewered by hand and turned over seasoned hardwood embers rather than gas, giving each plate clean smokiness and crisp caramelized edges.',
  },
  {
    number: '03.',
    title: 'Small-Batch Hospitality',
    description: 'From weeknight family takeout trays to corporate lunches and full weekend wedding receptions, our team cooks every event tray from scratch the day you serve.',
  },
];

export const TESTIMONIALS = [
  {
    quote: 'Rabiu Hassan catered our annual summit lunch for 85 guests. Every tray of jollof and beef suya arrived steaming on time, and the chilled hibiscus bottles disappeared in twenty minutes.',
    author: 'Amina Bello',
    role: 'Operations Director, Meridian Trade Group',
  },
  {
    quote: 'The masa and roasted pepper stew taste exactly like Sunday mornings at home, served with remarkable precision and warmth. Our team orders the Family Table Box every Friday.',
    author: 'David Okafor',
    role: 'Principal Architect, Northbridge Studio',
  },
];

export const STORE_INFO = {
  addressLine1: '248 Broadstone Avenue, Ground Floor',
  addressLine2: 'Civic Quarter · Complimentary evening parking',
  phone: '+1 (555) 294-8810',
  email: 'kitchen@rabiuhassan.com',
  hours: [
    { days: 'Monday – Thursday', time: '11:30 AM – 9:30 PM' },
    { days: 'Friday – Saturday', time: '11:30 AM – 10:30 PM' },
    { days: 'Sunday', time: '12:00 PM – 8:30 PM' },
  ],
};
