export interface OriginEstate {
  id: string;
  name: string;
  region: string;
  altitude: string;
  notes: string;
  highlight: string;
}

export interface VillaLevel {
  id: 'ground' | 'balcony' | 'rooftop';
  number: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  accentHex: string;
}

export interface MenuItem {
  name: string;
  description: string;
  tag?: string;
  note?: string;
  priceGuide?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  subtitle: string;
  items: MenuItem[];
}

export interface ReviewItem {
  id: string;
  author: string;
  badge: string;
  rating: number;
  timeAgo: string;
  quote: string;
  highlightDish?: string;
  topicTags: string[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  span: 'tall' | 'wide' | 'square';
  category: 'Architecture' | 'Interiors' | 'Terrace' | 'Coffee & Table';
  objectPosition?: string;
}

export interface OutletLocation {
  id: string;
  name: string;
  area: string;
  format: 'Experience Centre' | 'Cafe' | 'Mall Outlet';
  address: string;
  note: string;
  mapsUrl: string;
}

export const BUSINESS = {
  name: 'Craft Coffee Experience Centre',
  branch: 'Salt Lake',
  fullName: 'Craft Coffee Experience Centre - Salt Lake',
  category: 'Specialty Coffee House & Experience Centre',
  address: 'FD-368, FD Block, Sector 3, Bidhannagar, Kolkata, West Bengal 700106',
  shortAddress: 'FD-368, Sector 3, Salt Lake, Kolkata 700106',
  plusCode: 'HCM7+95 Kolkata, West Bengal',
  mapsUrl: 'https://maps.app.goo.gl/xr3kCmnfC58ktN9n8',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=FD-368,+FD+Block,+Sector+3,+Bidhannagar,+Kolkata,+West+Bengal+700106&output=embed',
  /** Secondary directory-verified contact (not listed directly on Google Business Profile) */
  phoneDisplay: '+91 87770 66605',
  phoneHref: 'tel:+918777066605',
  whatsappHref:
    'https://wa.me/918777066605?text=Hello%20Craft%20Coffee%20Experience%20Centre%20Salt%20Lake%2C%20I%20would%20like%20to%20enquire%20about%20a%20table%20or%20visit.',
  email: 'abhinavkumar@craftcoffeeindia.com',
  instagramUrl: 'https://www.instagram.com/craftcoffeeindia/',
  instagramHandle: '@craftcoffeeindia',
  storeUrl: 'https://craftcoffeebox.in',
  rating: 4.5,
  totalReviews: 2872,
  priceNote: 'Approx. ₹800–1,000 per person',
  hoursSummary: 'Open Daily · 8:00 AM – 10:30 PM',
  openHour24: 8,
  closeHour24: 22.5,
  weeklyHours: [
    { day: 'Monday', hours: '8:00 AM – 10:30 PM' },
    { day: 'Tuesday', hours: '8:00 AM – 10:30 PM' },
    { day: 'Wednesday', hours: '8:00 AM – 10:30 PM' },
    { day: 'Thursday', hours: '8:00 AM – 10:30 PM' },
    { day: 'Friday', hours: '8:00 AM – 10:30 PM' },
    { day: 'Saturday', hours: '8:00 AM – 10:30 PM' },
    { day: 'Sunday', hours: '8:00 AM – 10:30 PM' },
  ],
  bookingLinks: [
    {
      label: 'EazyDiner',
      role: 'Table Booking',
      href: 'https://www.eazydiner.com/kolkata/craft-coffee-experience-centre-sector-3-salt-lake-689643',
    },
    {
      label: 'Swiggy Dineout',
      role: 'Table Booking',
      href: 'https://www.swiggy.com/restaurants/craft-coffee-experience-centre-sector-3-salt-lake-kolkata',
    },
    {
      label: 'Zomato',
      role: 'Reserve & Delivery',
      href: 'https://www.zomato.com/kolkata/craft-coffee-experience-centre-sector-3-salt-lake',
    },
    {
      label: 'District Dining',
      role: 'Reserve a Table',
      href: 'https://www.district.in/dining/',
    },
  ],
  ratingBreakdown: [
    { stars: 5, count: 2099 },
    { stars: 4, count: 488 },
    { stars: 3, count: 103 },
    { stars: 2, count: 40 },
    { stars: 1, count: 142 },
  ],
  topicChips: [
    { label: 'ambience', count: 570 },
    { label: 'staff behavior', count: 47 },
    { label: 'outdoor seating', count: 35 },
    { label: 'pet friendly', count: 34 },
    { label: 'craft coffee', count: 26 },
    { label: 'fish and chips', count: 14 },
    { label: 'cheesecake', count: 10 },
    { label: 'tiramisu', count: 7 },
    { label: 'balcony seating', count: 4 },
  ],
  accessibilityNotes: [
    { label: 'Wheelchair-accessible seating', available: true },
    { label: 'Wheelchair-accessible restroom', available: true },
    { label: 'No step-free entrance (steps at gate)', available: false },
  ],
};

export const ORIGINS: OriginEstate[] = [
  {
    id: 'nandipura',
    name: 'Nandipura Estate',
    region: 'Mudigere, Chikmagalur',
    altitude: '2,200 FT',
    notes: 'Roasted almond · Cocoa nib · Warm spice',
    highlight: 'Signature Chandragiri Arabica',
  },
  {
    id: 'salawara',
    name: 'Salawara Estate',
    region: 'Chikmagalur, Karnataka',
    altitude: '3,400 FT',
    notes: 'Dark caramel · Stone fruit · Clean finish',
    highlight: 'Micro-lot seasonal pour-over',
  },
  {
    id: 'ratnagiri',
    name: 'Ratnagiri Estate',
    region: 'Bababudangiri Hills',
    altitude: '4,200 FT',
    notes: 'Candied orange · Honey · Floral acidity',
    highlight: 'Experimental fermentation',
  },
  {
    id: 'koraput',
    name: 'Koraput Highlands',
    region: 'Eastern Ghats, Odisha',
    altitude: '3,000 FT',
    notes: 'Toasted hazelnut · Jaggery · Soft citrus',
    highlight: 'Tribal-farmed single origin',
  },
];

export const VILLA_LEVELS: VillaLevel[] = [
  {
    id: 'ground',
    number: '01',
    label: 'Espresso & Gourmet Bar',
    title: 'Espresso Bar, Terrazzo Hall & Retail Shelf',
    subtitle: 'Orange geometric tile · Retail whole beans · Pour-over gear',
    description:
      'Step beneath hanging trailing greens and warm dome pendants into our espresso & manual brew counter, glass pastry showcase, warm teak tables, and Craft Coffee Gourmet retail shelves stocked with fresh single-estate beans and brewing gear.',
    features: [
      'Signature orange-and-white tiled espresso & manual bar',
      'Craft Coffee Gourmet shelf: roasted beans & pour-over gear',
      'Pet-friendly garden courtyard & glass doors where available',
      'Speckled terrazzo floors & warm wooden café seating',
    ],
    accentHex: '#C65A32',
  },
  {
    id: 'balcony',
    number: '02',
    label: 'Arched Balcony Lounge',
    title: 'Ornate Wrought-Iron Arches & Quiet Corners',
    subtitle: 'Filigree arches · Natural light · Intimate seating',
    description:
      'Inspired by classic Kolkata bungalow architecture, our lounge levels pair bright limewashed plaster with sweeping white wrought-iron filigree arches and colourful mosaic borders — built for long conversations, small group lunches, and unhurried afternoons.',
    features: [
      'Arched balcony bays with filigree iron scrollwork',
      'Colourful geometric diamond mosaic window & parapet trims',
      'Intimate indoor lounge suitable for dates or small groups',
      'Warm evening lighting & soft botanical cross-breeze',
    ],
    accentHex: '#1D4278',
  },
  {
    id: 'rooftop',
    number: '03',
    label: 'Open-Air Terrace',
    title: 'Bamboo Pergola Canopy & Rooftop Seating',
    subtitle: 'Slatted shade · White wicker chairs · Potted palms',
    description:
      'High above the quiet lane, open-air terrace spaces shelter guests under a rustic bamboo pergola surrounded by potted areca palms. White woven wicker armchairs and glass-topped tables catch dappled afternoon sun and golden dusk light.',
    features: [
      'Slatted bamboo pergola canopy & open sky vistas',
      'White woven wicker patio seating & potted tropical palms',
      'Breezy evening hangout setting with warm pendant lights',
      'Relaxed outdoor atmosphere designed for unhurried pours',
    ],
    accentHex: '#2E4A36',
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'signature-brews',
    label: 'Manual & Hot Brews',
    subtitle: 'Single-estate Indian Arabica roasted in-house and brewed to order',
    items: [
      {
        name: 'Pour-Over (Single Estate)',
        description: 'Hand-poured extraction highlighting delicate floral, citrus, and stone-fruit notes from our rotating micro-lots.',
        tag: 'Manual Bar',
      },
      {
        name: 'Syphon Brew',
        description: 'Theatrical vacuum-driven brewing method delivering an exceptionally clean, aromatic, tea-like cup.',
        tag: 'Slow Coffee',
      },
      {
        name: 'French Press',
        description: 'Full-bodied immersion brew praised by regulars for its rounded warmth and rich texture.',
        note: 'Guest Favourite',
      },
      {
        name: 'Craft Classic Cappuccino',
        description: 'Balanced double espresso folded into velvety steamed micro-foam, served in our signature cobalt-blue stoneware with shortbread.',
        tag: 'Espresso',
      },
      {
        name: 'Saffron Affogato',
        description: 'House espresso poured over saffron-infused creamy gelato — an unmistakable Kolkata-meets-Italy signature.',
        note: 'Highlighted in Google Reviews',
      },
      {
        name: 'Turkish Coffee',
        description: 'Finely ground dark roast simmered slowly for an intense, lingering finish and velvety crema.',
      },
    ],
  },
  {
    id: 'coffucha-cold',
    label: 'Cold Brews & Coffucha',
    subtitle: 'Chilled experimental infusions, raw coffee kombucha & house blends',
    items: [
      {
        name: 'Coffucha — Classic',
        description: 'Our signature house-fermented, lightly effervescent cold coffee kombucha with crisp botanical tang.',
        tag: 'Signature',
      },
      {
        name: 'Coffucha — Mango Chilli',
        description: 'Bright tropical mango paired with gentle warmth of chilli over fizzy fermented coffee.',
        tag: 'Experimental',
      },
      {
        name: 'Coffucha — Cranberry Lime',
        description: 'Tart cranberry and zesty lime lifted by delicate cold-brewed coffee aromatics.',
      },
      {
        name: 'Mango Coffee Blend',
        description: 'Silky cold espresso layered with lush mango character — frequently spotlighted by Kolkata regulars.',
        note: 'Guest Favourite',
      },
      {
        name: 'Vanilla Iced Latte',
        description: 'Smooth double-shot espresso poured over chilled milk, subtle vanilla, and crystal ice.',
        note: 'Guest Favourite',
      },
      {
        name: 'Peanut Blend Cold Coffee',
        description: 'Indulgent roasted-peanut richness blended with chilled espresso and cream.',
      },
      {
        name: 'Cold Brew Cascara',
        description: 'Sun-dried coffee cherry skins steeped cold for natural rosehip, hibiscus, and honey undertones.',
        tag: 'Botanical',
      },
      {
        name: 'Iced Americano',
        description: 'Crisp, clean, and refreshing double espresso over ice highlighting our medium roast clarity.',
      },
    ],
  },
  {
    id: 'mains',
    label: 'All-Day Mains & Plates',
    subtitle: 'Thoughtfully paired continental plates & generous vegetarian options',
    items: [
      {
        name: 'Chicken Steak in Red Wine Jus',
        description: 'Succulent, herb-rubbed chicken steak glazed in aromatic red wine jus, served alongside fragrant herb rice.',
        note: '5★ Review Favourite',
      },
      {
        name: 'Mini Chicken Schnitzel',
        description: 'Crisp golden-crusted chicken medallions served with our house signature dip.',
        note: 'Guest Favourite',
      },
      {
        name: 'Chicken Roulade',
        description: 'Tender rolled chicken entrée cooked gently and plated for balanced savory depth.',
      },
      {
        name: 'Fish Fingers (Basa) & Fries',
        description: 'Six crisp golden basa fingers paired with seasoned fries — praised as a standout comfort plate.',
        note: '14 Review Mentions',
      },
      {
        name: 'BBQ Shredded Chicken & Cheese Sandwich',
        description: 'Smoky barbecue-glazed shredded chicken folded with melted cheese between crisp toasted bread.',
      },
      {
        name: 'Peri Peri Jalapeño Risotto',
        description: 'Creamy arborio risotto lifted with vibrant peri peri warmth and jalapeños, finished with garlic bread.',
        tag: 'Vegetarian',
      },
      {
        name: 'Classic Full Breakfast Platter',
        description: 'Sunny-side-up eggs, sautéed mushrooms, hash browns, baked beans, sausages, fresh fruit & toasted buttered bread on stoneware.',
        tag: 'Morning',
      },
    ],
  },
  {
    id: 'pizza-pasta',
    label: 'Pizzas & Pasta',
    subtitle: 'Thin-crust artisan pies and bright Italian-inspired bowls',
    items: [
      {
        name: 'Pesto Chicken Pizza',
        description: 'Hand-stretched thin crust layered with vibrant basil pesto, tender chicken, and melted mozzarella.',
        note: 'Guest Favourite',
      },
      {
        name: 'Pesto Veg Pizza',
        description: 'Fresh basil pesto base topped with sautéed mushrooms and crisp exotic vegetables.',
        tag: 'Vegetarian',
      },
      {
        name: 'Spaghetti Aglio e Olio',
        description: 'Al dente spaghetti tossed simply with golden garlic, extra-virgin olive oil, chilli flakes, and herbs.',
        note: 'Guest Favourite',
      },
      {
        name: 'Ham, Salami & Egg Pizza',
        description: 'Hearty savory pie balancing cured meats, rich cheese, and a delicately baked egg.',
      },
      {
        name: 'Creamy Alfredo Pasta',
        description: 'Velvety parmesan cream sauce enveloping warm pasta with fresh herbs and cracked black pepper.',
        tag: 'Vegetarian',
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Bakery & Desserts',
    subtitle: 'Crafted in-house to pair cleanly with medium & dark roasts',
    items: [
      {
        name: 'House Tiramisu',
        description: 'Delicate espresso-soaked layers folded with mascarpone cream and a dusting of bittersweet cocoa.',
        note: '7 Review Mentions',
      },
      {
        name: 'Biscoff Cheesecake',
        description: 'Velvety baked cheesecake crowned with caramelized spiced biscuit spread and crisp crumble.',
        tag: 'Bestseller',
      },
      {
        name: 'Classic Cheesecake',
        description: 'Pure, balanced cream-cheese slice on a buttery biscuit crust — clean pairing for pour-overs.',
        note: '10 Review Mentions',
      },
      {
        name: 'Chocolate Orange Dense Slice',
        description: 'Intense dark chocolate ganache balanced by bright candied orange peel.',
      },
      {
        name: 'Rich Choco Raspberry Mousse',
        description: 'Light, silky dark chocolate mousse cut through with bright tart raspberry notes.',
      },
    ],
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'facade-tree',
    src: '/images/facade-tree.jpg',
    alt: 'Craft Coffee Experience Centre white villa exterior behind a frangipani tree',
    title: 'White Villa Exterior',
    caption: 'Experience Centre residence shaded by mature frangipani trees and cascading vines.',
    span: 'wide',
    category: 'Architecture',
    objectPosition: 'center 35%',
  },
  {
    id: 'gate',
    src: '/images/gate.jpg',
    alt: 'White arched entrance gate draped in climbing greenery leading into the warm ground-floor interior',
    title: 'The Jasmine Arch Gate',
    caption: 'Climbing greenery frames the arched picket entrance and terrazzo steps into the warmly lit hall.',
    span: 'tall',
    category: 'Architecture',
    objectPosition: 'center center',
  },
  {
    id: 'latte-cobalt',
    src: '/images/latte-cobalt.jpg',
    alt: 'Five specialty lattes with rosetta and heart latte art served in cobalt-blue ceramic cups and saucers',
    title: 'Cobalt Ceramic Pours',
    caption: 'Silky micro-foam rosetta and heart pours served on slate-blue stoneware alongside square shortbread.',
    span: 'tall',
    category: 'Coffee & Table',
    objectPosition: 'center center',
  },
  {
    id: 'interior-retail',
    src: '/images/interior-retail.jpg',
    alt: 'Ground-floor interior with speckled terrazzo floor, orange geometric tiled espresso counter, and coffee bean retail shelves',
    title: 'Espresso Bar & Gourmet Shelf',
    caption: 'Speckled terrazzo floors, orange-and-white triangular counter tile, and single-estate bags on teak shelves.',
    span: 'wide',
    category: 'Interiors',
    objectPosition: 'center center',
  },
  {
    id: 'terrace',
    src: '/images/terrace.jpg',
    alt: 'Rooftop terrace under bamboo pergola canopy with white woven wicker chairs and potted areca palms',
    title: 'Bamboo Pergola Rooftop',
    caption: 'Sun-dappled third-floor terrace framed by tropical areca palms and crisp white wicker seating.',
    span: 'tall',
    category: 'Terrace',
    objectPosition: 'center center',
  },
  {
    id: 'brunch-flatlay',
    src: '/images/brunch-flatlay.jpg',
    alt: 'All-day breakfast plates served on matte slate-blue stoneware with terracotta rims alongside a warm latte',
    title: 'Morning Table on Stoneware',
    caption: 'All-day breakfast plates served on matte blue-and-terracotta stoneware beneath the open sky.',
    span: 'square',
    category: 'Coffee & Table',
    objectPosition: 'center center',
  },
  {
    id: 'facade-sign',
    src: '/images/facade-sign.jpg',
    alt: 'Craft Coffee carved wooden medallion sign and Experience Centre lettering along the white balustraded wall',
    title: 'The Sign at Sector 3',
    caption: 'Carved wooden medallion signage, red-and-white striped awning, and ornate filigree arches overhead.',
    span: 'wide',
    category: 'Architecture',
    objectPosition: 'center 48%',
  },
  {
    id: 'menu-cover',
    src: '/images/menu-cover.jpg',
    alt: 'Craft Coffee printed menu cover featuring colorful diamond mosaic spine and harvest artwork',
    title: 'The Printed Monograph',
    caption: 'Our signature diamond mosaic tile motif echoing across the rooftop parapet, window trims, and menu spine.',
    span: 'square',
    category: 'Interiors',
    objectPosition: 'center top',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'baisakhi',
    author: 'Baisakhi Ghosh',
    badge: 'Local Guide · 38 reviews',
    rating: 5,
    timeAgo: '2 months ago',
    quote:
      'The ambience is absolutely beautiful! It’s a three-storied space with a classic, elegant interior, and the lighting adds a warm, festive charm. Loved the warm hospitality, quick service and overall ambience — the chicken steak was soft, juicy, cheesy and beautifully aromatic with the red wine jus.',
    highlightDish: 'Chicken Steak in Red Wine Jus · Mini Chicken Schnitzel',
    topicTags: ['ambience', 'staff behavior', 'outdoor seating'],
  },
  {
    id: 'chitralekha',
    author: 'Chitralekha Biswas',
    badge: 'Local Guide · 32 reviews',
    rating: 5,
    timeAgo: '4 months ago',
    quote:
      'The beverage menu stands out, particularly the innovative mango coffee blend and the unique saffron affogato, both of which showcase skillful preparation. If you are around Bidhannagar and want a cafe with a beautiful atmosphere — with friends or a date — it’s a perfect place to visit.',
    highlightDish: 'Mango Coffee Blend · Saffron Affogato · Chicken Roulade',
    topicTags: ['craft coffee', 'ambience'],
  },
  {
    id: 'sushreya',
    author: 'Sushreya Dutta',
    badge: 'Local Guide · 138 reviews',
    rating: 5,
    timeAgo: '2 months ago',
    quote:
      'I had a wonderful time at this gorgeous spot in Kolkata! The interior design is stunning and truly charming. I thoroughly enjoyed the incredible food, especially the flavorful pesto chicken pizza and delicious spaghetti aglio olio.',
    highlightDish: 'Pesto Chicken Pizza · Spaghetti Aglio e Olio',
    topicTags: ['ambience', 'staff behavior'],
  },
  {
    id: 'rajarshi',
    author: 'Rajarshi Saha',
    badge: 'Local Guide · 375 reviews',
    rating: 4,
    timeAgo: '3 months ago',
    quote:
      'Humid and rainy weather outside had caused the glass panels to be hazy creating a dreamy atmosphere. We had French press and iced americano — they were good. The star of the meal was fish finger (basa) and fries. Staff servers were courteous and helpful.',
    highlightDish: 'French Press · Iced Americano · Fish Fingers',
    topicTags: ['fish and chips', 'craft coffee', 'staff behavior', 'ambience'],
  },
];

export const CRAFT_PILLARS = [
  {
    number: '01',
    title: 'Direct-Trade Indian Roasting',
    detail:
      'Micro-roasted in small batches from high-altitude estates — Nandipura, Salawara, Ratnagiri, and tribal-farmed Koraput.',
  },
  {
    number: '02',
    title: 'Three Floors, Three Moods',
    detail:
      'Choose between the terrazzo espresso hall, ornate arched filigree balcony, or the sunlit bamboo-pergola rooftop terrace.',
  },
  {
    number: '03',
    title: 'Pet-Friendly Sanctuary',
    detail:
      'Thoughtfully welcoming four-legged guests across outdoor garden and open-air terrace corners (34+ review mentions).',
  },
  {
    number: '04',
    title: 'In-House Bakery & Gourmet Shelf',
    detail:
      'From house-fermented Coffucha and cheesecakes to retail whole beans, grinders, and pour-over brewers to take home.',
  },
  {
    number: '05',
    title: 'Accessible Across Kolkata',
    detail:
      'Seven convenient locations spanning South Kolkata, Park Circus, Salt Lake, Sector V, and New Town — with a large vegetarian selection.',
  },
];

export const OUTLETS: OutletLocation[] = [
  {
    id: 'ballygunge',
    name: 'Ballygunge Park',
    area: 'South Kolkata',
    format: 'Experience Centre',
    address: '26, Ballygunge Park Road, near Gurusaday Road, Kolkata 700019',
    note: 'Standalone bungalow with indoor lounge, garden seating & micro-roastery experience.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Craft+Coffee+Experience+Centre+26+Ballygunge+Park+Road+Kolkata',
  },
  {
    id: 'salt-lake-fd',
    name: 'Salt Lake — Sector 3',
    area: 'Bidhannagar',
    format: 'Experience Centre',
    address: 'FD-368, FD Block, Sector 3, Bidhannagar, Kolkata 700106',
    note: 'Three-storey white villa with manual brew bar, garden courtyard & bamboo rooftop.',
    mapsUrl: 'https://maps.app.goo.gl/xr3kCmnfC58ktN9n8',
  },
  {
    id: 'quest-mall',
    name: 'Quest Mall',
    area: 'Park Circus / Beck Bagan',
    format: 'Mall Outlet',
    address: 'Lower Ground Floor, Quest Mall, 33 Syed Amir Ali Avenue, Kolkata 700017',
    note: 'Specialty brews, cold infusions, desserts & retail coffee packs inside Quest Mall.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Craft+Coffee+Quest+Mall+Kolkata',
  },
  {
    id: 'cc1',
    name: 'City Centre 1',
    area: 'Sector 1, Salt Lake',
    format: 'Mall Outlet',
    address: '2nd Floor, Block A, City Centre 1 Mall, Bidhannagar, Kolkata 700064',
    note: 'Compact café counter serving signature espresso drinks, cold coffees & bakes.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Craft+Coffee+City+Centre+1+Salt+Lake+Kolkata',
  },
  {
    id: 'sector-5',
    name: 'Sector V — Infinity Think Tank',
    area: 'Salt Lake IT Hub',
    format: 'Cafe',
    address: 'Tower 3, Street No. 18, GP Block, Sector V, Salt Lake, Kolkata 700091',
    note: 'Bright workspace-friendly café serving specialty coffee and continental plates.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Craft+Coffee+Infinity+Think+Tank+Sector+V+Kolkata',
  },
  {
    id: 'cc2',
    name: 'City Centre 2',
    area: 'Rajarhat / Chinar Park',
    format: 'Mall Outlet',
    address: 'City Centre 2 Mall, Rajarhat, Chinar Park, New Town, Kolkata 700157',
    note: 'Serving New Town and airport-corridor regulars with fresh brews and café bites.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Craft+Coffee+City+Centre+2+Rajarhat+Kolkata',
  },
  {
    id: 'southern-avenue',
    name: 'Purna Das Road',
    area: 'Lake Terrace / Gariahat',
    format: 'Cafe',
    address: 'Shop No. P-16/4/1, Purna Das Road, Lake Terrace, Kolkata 700029',
    note: 'Cosy South Kolkata neighbourhood spot near Hemanta Mukhopadhyay Sarani.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Craft+Coffee+Purna+Das+Road+Lake+Terrace+Kolkata',
  },
];
