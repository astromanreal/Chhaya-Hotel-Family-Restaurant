export type PageRoute = '/' | '/menu' | '/gallery' | '/about' | '/contact';

export const BUSINESS = {
  name: 'Chhaya Hotel & Family Restaurant',
  shortName: 'Chhaya Hotel',
  category: 'Hotel & Family Restaurant',
  tagline: 'Warm Hospitality & Homestyle Flavors',
  address: 'Pirtand block, Chirki, Jharkhand 825108',
  locality: 'Pirtand block, Chirki',
  region: 'Jharkhand 825108',
  phoneDisplay: '+91 96931 44192',
  phoneLocalDisplay: '096931 44192',
  phoneHref: 'tel:+919693144192',
  whatsappHref: 'https://wa.me/919693144192?text=Hello%20Chhaya%20Hotel%20%26%20Family%20Restaurant%2C%20I%20would%20like%20to%20inquire%20about%20a%20table%20or%20room.',
  rating: 4.5,
  reviewCount: 10,
  coordinates: {
    lat: 24.0406857,
    lng: 86.1589127,
    label: '24.0406857, 86.1589127',
  },
  satelliteMapEmbedUrl:
    'https://maps.google.com/maps?q=24.0406857,86.1589127&t=k&z=18&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=24.0406857,86.1589127',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=24.0406857,86.1589127',
  hoursPlaceholder: 'Open Daily · 7:00 AM – 10:30 PM (Confirm by phone)',
};

export const IMAGES = {
  heroSpread: '/src/assets/images/hero_dining_spread_1798623554071.jpg',
  paneerHandi: '/src/assets/images/signature_paneer_handi_1798623555044.jpg',
  dumBiryani: '/src/assets/images/signature_dum_biryani_1798623556472.jpg',
  interiorHall: '/src/assets/images/restaurant_interior_hall_1798623556590.jpg',
  ownerPortrait: '/src/assets/images/owner_host_portrait_1798623557771.jpg',
  exteriorGolden: '/src/assets/images/hotel_exterior_golden_1798623557682.jpg',
};

export const NAV_LINKS: { route: PageRoute; label: string }[] = [
  { route: '/', label: 'Home' },
  { route: '/menu', label: 'Menu' },
  { route: '/gallery', label: 'Gallery' },
  { route: '/about', label: 'About' },
  { route: '/contact', label: 'Contact' },
];

export type MenuCategory =
  | 'Starters'
  | 'Indian Main Course'
  | 'Tandoor & Breads'
  | 'Rice & Biryani'
  | 'Fast Food / Chinese'
  | 'Beverages & Desserts';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Indian Main Course',
  'Tandoor & Breads',
  'Rice & Biryani',
  'Fast Food / Chinese',
  'Beverages & Desserts',
];

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: number;
  diet: 'veg' | 'non-veg';
  featured?: boolean;
  image?: string;
  note?: string;
}

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'st-1',
    name: 'Paneer Tikka',
    category: 'Starters',
    description: 'Charcoal-grilled cottage cheese cubes marinated in hung curd, roasted cumin, and Kashmiri chili.',
    price: 240,
    diet: 'veg',
    featured: true,
    image: IMAGES.paneerHandi,
    note: 'House favorite',
  },
  {
    id: 'st-2',
    name: 'Crispy Corn Salt & Pepper',
    category: 'Starters',
    description: 'Golden-fried sweet corn tossed with crushed black pepper, green chilies, and fresh spring onion.',
    price: 180,
    diet: 'veg',
  },
  {
    id: 'st-3',
    name: 'Hara Bhara Kabab',
    category: 'Starters',
    description: 'Pan-seared spinach, green pea, and potato patties spiced with ginger and served with mint chutney.',
    price: 190,
    diet: 'veg',
  },
  {
    id: 'st-4',
    name: 'Chicken Tikka',
    category: 'Starters',
    description: 'Tender boneless chicken skewers roasted in the clay tandoor with smoky mustard-yogurt spice.',
    price: 280,
    diet: 'non-veg',
  },
  {
    id: 'st-5',
    name: 'Chicken Pakora',
    category: 'Starters',
    description: 'Crisp spiced gram-flour battered chicken bites — a classic evening stop alongside hot masala chai.',
    price: 220,
    diet: 'non-veg',
  },
  {
    id: 'st-6',
    name: 'Peanut Masala',
    category: 'Starters',
    description: 'Roasted peanuts folded with chopped onions, tomatoes, coriander, lime juice, and chaat masala.',
    price: 110,
    diet: 'veg',
  },

  // Indian Main Course (Veg & Non-Veg)
  {
    id: 'mc-1',
    name: 'Paneer Butter Masala',
    category: 'Indian Main Course',
    description: 'Soft paneer simmered in a velvety tomato, cashew, and butter gravy finished with fenugreek leaves.',
    price: 260,
    diet: 'veg',
    featured: true,
    image: IMAGES.paneerHandi,
    note: 'Chef signature',
  },
  {
    id: 'mc-2',
    name: 'Yellow Dal Tadka',
    category: 'Indian Main Course',
    description: 'Homestyle toor and moong lentils tempered with desi ghee, garlic, cumin seeds, and whole red chilies.',
    price: 160,
    diet: 'veg',
    featured: true,
    image: IMAGES.heroSpread,
  },
  {
    id: 'mc-3',
    name: 'Kadhai Paneer',
    category: 'Indian Main Course',
    description: 'Paneer cubes sautéed with crunchy bell peppers, onions, and freshly pounded coriander seeds.',
    price: 250,
    diet: 'veg',
  },
  {
    id: 'mc-4',
    name: 'Seasonal Mix Veg',
    category: 'Indian Main Course',
    description: 'Fresh market vegetables cooked slowly with homestyle onion-tomato masala and mild whole spices.',
    price: 190,
    diet: 'veg',
  },
  {
    id: 'mc-5',
    name: 'Desi Chicken Curry',
    category: 'Indian Main Course',
    description: 'Traditional Jharkhand-style bone-in chicken slow-cooked with ginger, garlic, and aromatic garam masala.',
    price: 300,
    diet: 'non-veg',
    featured: true,
    image: IMAGES.heroSpread,
    note: 'Homestyle recipe',
  },
  {
    id: 'mc-6',
    name: 'Butter Chicken',
    category: 'Indian Main Course',
    description: 'Tandoor-roasted chicken tikka simmered in a mildly sweet, creamy smoked tomato gravy.',
    price: 330,
    diet: 'non-veg',
  },
  {
    id: 'mc-7',
    name: 'Mutton Handi Masala',
    category: 'Indian Main Course',
    description: 'Slow-braised tender mutton in an earthy handi gravy steeped with black cardamom, clove, and bay leaf.',
    price: 420,
    diet: 'non-veg',
  },
  {
    id: 'mc-8',
    name: 'Egg Curry (2 Eggs)',
    category: 'Indian Main Course',
    description: 'Golden-seared boiled eggs gently simmered in a comforting spiced onion and tomato curry.',
    price: 170,
    diet: 'non-veg',
  },

  // Tandoor & Breads
  {
    id: 'tb-1',
    name: 'Garlic Butter Naan',
    category: 'Tandoor & Breads',
    description: 'Soft leavened clay-oven flatbread brushed with melted butter, roasted garlic, and fresh coriander.',
    price: 65,
    diet: 'veg',
    featured: true,
    image: IMAGES.paneerHandi,
  },
  {
    id: 'tb-2',
    name: 'Tandoori Roti (Plain / Butter)',
    category: 'Tandoor & Breads',
    description: 'Whole-wheat dough baked crisp against the walls of our hot clay tandoor.',
    price: 25,
    diet: 'veg',
  },
  {
    id: 'tb-3',
    name: 'Plain Naan',
    category: 'Tandoor & Breads',
    description: 'Classic pillowy tandoori flatbread with light charred blisters, ideal for rich curries.',
    price: 45,
    diet: 'veg',
  },
  {
    id: 'tb-4',
    name: 'Lachha Paratha',
    category: 'Tandoor & Breads',
    description: 'Flaky, multi-layered whole-wheat bread cooked crisp with golden ghee.',
    price: 55,
    diet: 'veg',
  },
  {
    id: 'tb-5',
    name: 'Aloo / Paneer Stuffed Kulcha',
    category: 'Tandoor & Breads',
    description: 'Warm tandoori bread stuffed with spiced mashed potato or crumbled cottage cheese.',
    price: 85,
    diet: 'veg',
  },
  {
    id: 'tb-6',
    name: 'Tawa Chapati (Desi Ghee)',
    category: 'Tandoor & Breads',
    description: 'Light, hand-rolled homestyle wheat roti cooked on a flat iron griddle.',
    price: 20,
    diet: 'veg',
  },

  // Rice & Biryani
  {
    id: 'rb-1',
    name: 'Chicken Dum Biryani',
    category: 'Rice & Biryani',
    description: 'Fragrant long-grain basmati rice layered with spiced chicken, saffron, mint, and golden fried onions. Served with raita.',
    price: 290,
    diet: 'non-veg',
    featured: true,
    image: IMAGES.dumBiryani,
    note: 'Most ordered',
  },
  {
    id: 'rb-2',
    name: 'Hyderabadi Veg Biryani',
    category: 'Rice & Biryani',
    description: 'Aromatic basmati rice slow-steamed with garden vegetables, paneer, kewra, and caramelized onions.',
    price: 220,
    diet: 'veg',
  },
  {
    id: 'rb-3',
    name: 'Mutton Handi Biryani',
    category: 'Rice & Biryani',
    description: 'Slow-cooked mutton pieces sealed in a clay handi with aged basmati rice and warm whole spices.',
    price: 380,
    diet: 'non-veg',
  },
  {
    id: 'rb-4',
    name: 'Jeera Rice',
    category: 'Rice & Biryani',
    description: 'Fluffy steamed basmati rice lightly tossed with ghee-roasted cumin seeds and coriander.',
    price: 140,
    diet: 'veg',
  },
  {
    id: 'rb-5',
    name: 'Peas Pulao',
    category: 'Rice & Biryani',
    description: 'Mildly fragrant rice studded with sweet green peas, whole cardamom, and bay leaf.',
    price: 160,
    diet: 'veg',
  },
  {
    id: 'rb-6',
    name: 'Steamed Plain Rice',
    category: 'Rice & Biryani',
    description: 'Freshly steamed everyday basmati rice suited for dal tadka and homestyle curries.',
    price: 110,
    diet: 'veg',
  },

  // Fast Food / Chinese
  {
    id: 'fc-1',
    name: 'Veg Hakka Noodles',
    category: 'Fast Food / Chinese',
    description: 'Wok-tossed noodles with crisp cabbage, carrots, capsicum, soy sauce, and subtle white pepper.',
    price: 150,
    diet: 'veg',
  },
  {
    id: 'fc-2',
    name: 'Paneer Chilli (Dry / Gravy)',
    category: 'Fast Food / Chinese',
    description: 'Lightly battered paneer tossed in garlic, green chilies, bell peppers, and tangy Indo-Chinese sauce.',
    price: 220,
    diet: 'veg',
  },
  {
    id: 'fc-3',
    name: 'Veg Manchurian',
    category: 'Fast Food / Chinese',
    description: 'Crisp vegetable dumplings coated in a savory ginger-garlic soy glaze.',
    price: 190,
    diet: 'veg',
  },
  {
    id: 'fc-4',
    name: 'Chilli Chicken',
    category: 'Fast Food / Chinese',
    description: 'Classic highway-favorite diced chicken seared with onions, green chilies, and smoky soy-chili glaze.',
    price: 250,
    diet: 'non-veg',
  },
  {
    id: 'fc-5',
    name: 'Chicken Fried Rice',
    category: 'Fast Food / Chinese',
    description: 'High-flame fried rice with shredded chicken, scrambled egg, spring onions, and garlic.',
    price: 210,
    diet: 'non-veg',
  },
  {
    id: 'fc-6',
    name: 'Masala Maggi & Omelette Combo',
    category: 'Fast Food / Chinese',
    description: 'Quick comforting traveler snack prepared fresh to order with vegetables and masala toast.',
    price: 120,
    diet: 'non-veg',
  },

  // Beverages & Desserts
  {
    id: 'bd-1',
    name: 'Kulhad Masala Chai',
    category: 'Beverages & Desserts',
    description: 'Freshly brewed Assam tea infused with crushed ginger, green cardamom, and hot milk.',
    price: 30,
    diet: 'veg',
  },
  {
    id: 'bd-2',
    name: 'Sweet Punjabi Lassi',
    category: 'Beverages & Desserts',
    description: 'Thick chilled yogurt drink churned smooth with a touch of cardamom and malai.',
    price: 80,
    diet: 'veg',
  },
  {
    id: 'bd-3',
    name: 'Fresh Lime Soda (Sweet / Salted)',
    category: 'Beverages & Desserts',
    description: 'Chilled sparkling citrus refresher with hand-squeezed lime and roasted cumin pinch.',
    price: 60,
    diet: 'veg',
  },
  {
    id: 'bd-4',
    name: 'Hot Filter Coffee',
    category: 'Beverages & Desserts',
    description: 'Rich, frothy milk coffee served piping hot for early morning and late-evening stops.',
    price: 50,
    diet: 'veg',
  },
  {
    id: 'bd-5',
    name: 'Warm Gulab Jamun (2 Pcs)',
    category: 'Beverages & Desserts',
    description: 'Soft golden milk dumplings steeped in rose and green-cardamom sugar syrup.',
    price: 75,
    diet: 'veg',
  },
  {
    id: 'bd-6',
    name: 'Homestyle Kheer',
    category: 'Beverages & Desserts',
    description: 'Slow-reduced milk rice pudding finished with saffron strands, raisins, and sliced almonds.',
    price: 90,
    diet: 'veg',
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  origin: string;
  rating: number;
  date: string;
  visitType: string;
  comment: string;
}

export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Rajesh Verma',
    origin: 'Giridih, Jharkhand',
    rating: 5,
    date: 'Sample review · Editable',
    visitType: 'Family Dinner',
    comment:
      'Stopped with my parents on the way toward Pirtand. The Paneer Butter Masala and garlic naan felt genuinely freshly cooked — not overly oily, and the seating was calm and clean for elders and kids.',
  },
  {
    id: 'rev-2',
    author: 'Priya Kumari',
    origin: 'Dhanbad, Jharkhand',
    rating: 5,
    date: 'Sample review · Editable',
    visitType: 'Highway Lunch Stop',
    comment:
      'We appreciated having proper parking right outside and courteous staff who did not rush our lunch. Yellow Dal Tadka, jeera rice, and masala chai tasted just like a careful home kitchen.',
  },
  {
    id: 'rev-3',
    author: 'Santosh Mahato',
    origin: 'Chirki, Pirtand',
    rating: 4,
    date: 'Sample review · Editable',
    visitType: 'Group Meal',
    comment:
      'Reliable local family hotel in Chirki with reasonable prices and generous portions. Chicken Dum Biryani came out piping hot with crisp onions and fresh raita.',
  },
  {
    id: 'rev-4',
    author: 'Ankita Sinha',
    origin: 'Hazaribagh, Jharkhand',
    rating: 5,
    date: 'Sample review · Editable',
    visitType: 'Evening Tea & Snacks',
    comment:
      'Warm hospitality right from the entrance. We had Chilli Paneer, Hakka Noodles, and hot tea during our return drive — clean washrooms, polite service, and peaceful ambience.',
  },
];

export type GalleryCategory =
  | 'All'
  | 'Interior & Seating'
  | 'Food & Dishes'
  | 'Exterior & Parking'
  | 'Family Events';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Interior & Seating',
  'Food & Dishes',
  'Exterior & Parking',
  'Family Events',
];

export interface GalleryPhoto {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  src: string;
  aspect: 'wide' | 'square' | 'tall';
  objectPosition?: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Main Family Dining Hall',
    category: 'Interior & Seating',
    caption: 'Sunlit solid-wood seating arranged comfortably for families, travelers, and small group meals.',
    src: IMAGES.interiorHall,
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Evening Table Spread',
    category: 'Food & Dishes',
    caption: 'Signature copper handi curries, blistered garlic naan, saffron rice, and mint chutney served warm.',
    src: IMAGES.heroSpread,
    aspect: 'wide',
  },
  {
    id: 'gal-3',
    title: 'Paneer Butter Masala & Dal Tadka',
    category: 'Food & Dishes',
    caption: 'Our classic North Indian vegetarian pairing served straight from the kitchen with tandoori naan.',
    src: IMAGES.paneerHandi,
    aspect: 'square',
  },
  {
    id: 'gal-4',
    title: 'Golden-Hour Exterior & Parking',
    category: 'Exterior & Parking',
    caption: 'Easy-access roadside frontage in Pirtand block, Chirki with spacious guest parking and veranda seating.',
    src: IMAGES.exteriorGolden,
    aspect: 'square',
  },
  {
    id: 'gal-5',
    title: 'Clay Handi Dum Biryani',
    category: 'Food & Dishes',
    caption: 'Slow-steamed basmati rice layered with aromatic spices, mint, caramelized onions, and chilled raita.',
    src: IMAGES.dumBiryani,
    aspect: 'square',
  },
  {
    id: 'gal-6',
    title: 'Welcoming Family Gatherings',
    category: 'Family Events',
    caption: 'Warm evening lighting and attentive table service tailored for birthdays, anniversaries, and highway reunions.',
    src: IMAGES.heroSpread,
    aspect: 'square',
    objectPosition: 'center 25%',
  },
  {
    id: 'gal-7',
    title: 'Daytime Seating Arrangements',
    category: 'Interior & Seating',
    caption: 'Well-spaced tables with forest green cushioned chairs overlooking surrounding greenery in Chirki.',
    src: IMAGES.interiorHall,
    aspect: 'square',
    objectPosition: 'left center',
  },
  {
    id: 'gal-8',
    title: 'Hosted by Family, For Families',
    category: 'Family Events',
    caption: 'Every celebration and everyday stop is personally welcomed with genuine Jharkhand hospitality.',
    src: IMAGES.ownerPortrait,
    aspect: 'tall',
    objectPosition: '35% 18%',
  },
];

export const HIGHLIGHTS = [
  {
    value: '4.5 / 5',
    label: 'Google Rating',
    detail: 'Based on 10 verified guest reviews',
  },
  {
    value: 'Family',
    label: 'Friendly Seating',
    detail: 'Clean, spacious hall for elders & children',
  },
  {
    value: 'Fresh',
    label: 'Cooked to Order',
    detail: 'Homestyle curries, tandoor & quick snacks',
  },
  {
    value: 'Easy Stop',
    label: 'Chirki Highway Access',
    detail: 'Convenient parking in Pirtand block',
  },
];

export const VALUES = [
  {
    index: '01',
    title: 'Freshly Cooked Homestyle Meals',
    description:
      'Every gravy, dal tadka, and tandoori roti is prepared fresh after you order—never overly heavy, always balanced with real spices suited for family dining.',
  },
  {
    index: '02',
    title: 'Spotless Comfort for Travelers & Families',
    description:
      'Whether pausing on a long drive through Giridih district or visiting from Pirtand block, guests can expect neat tables, clean surroundings, and attentive service.',
  },
  {
    index: '03',
    title: 'Honest Prices & Warm Welcomes',
    description:
      'Hospitality in Jharkhand means making every guest feel at home. We keep our portions generous, our menu straightforward, and our doors welcoming every day.',
  },
];
