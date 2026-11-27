export interface Dish {
  name: string;
  note: string;
  price: number;
  heat: number;
  photo?: string;
  diet?: ('v' | 'vg' | 'gf')[];
  tone: 'maiz' | 'verde' | 'rosa' | 'chile';
}

export interface MenuSection {
  id: string;
  title: string;
  intro: string;
  wall: 'maiz' | 'verde' | 'rosa' | 'chile';
  dishes: Dish[];
}

export interface Salsa {
  name: string;
  heat: number;
  note?: string;
}

export interface DayStage {
  time: string;
  title: string;
  line: string;
  wall: string;
  timeColor: string;
  ink: string;
  photos: { src: string; alt: string }[];
}

export interface GuestSnap {
  photo: string;
  alt: string;
  quote: string;
  who: string;
}

export interface CateringPackage {
  name: string;
  perGuest: number;
  minGuests: number;
  blurb: string;
  includes: string[];
  tone: 'maiz' | 'rosa' | 'chile';
}

export interface StripItem {
  word: string;
  photo: string;
}

export interface FullSiteData {
  brand: {
    name: string;
    founder: string;
    title: string;
    description: string;
    tagline: string;
    email: string;
    phone: string;
    phoneDisplay: string;
    ticketNumber: string;
    footerGreeting: string;
    footerCopyright: string;
    footerCuratorLine: string;
    footerBasketImage: string;
    footerLimeImage: string;
    navMenuLabel: string;
    navCateringLabel: string;
    navVisitLabel: string;
    orderButtonText: string;
    bottleImage: string;
    address: {
      street: string;
      postalCode: string;
      city: string;
      state: string;
      country: string;
    };
    googleMapsUrl: string;
    hoursSummary: string;
    hours: {
      on: number[];
      opens: string;
      closes: string;
      days: string;
      time: string;
    }[];
  };
  home: {
    heroBadge1: string;
    heroBadge2Line1: string;
    heroBadge2Line2: string;
    heroBadge2Line3: string;
    heroLead: string;
    heroCtaText: string;
    heroPlateImage: string;
    heroLime1Image: string;
    heroLime2Image: string;
    onTheMenuTop: StripItem[];
    onTheMenuBottom: StripItem[];
    dayStages: DayStage[];
    biteWord: string;
    biteBadge: string;
    bitePosterImage: string;
    biteVideoUrl: string;
    favouritesTitle: string;
    favouritesCtaText: string;
    wallTitle: string;
    wallSubtitle: string;
    wallSnaps: GuestSnap[];
    endTapeItems: StripItem[];
  };
  menuPage: {
    heroTitle: string;
    heroSubtitle: string;
    heroPhoto1: string;
    heroPhoto2: string;
    mesaPhoto: string;
    mesaCaption: string;
    drinksBadge: string;
    salsaBarTitle: string;
    salsaBarIntro: string;
    salsaBarItems: Salsa[];
    sections: MenuSection[];
    favouriteNames: string[];
  };
  cateringPage: {
    heroTitle: string;
    heroSubtitle: string;
    heroPhoto: string;
    heroCaption: string;
    heroBadge: string;
    heroCtaText: string;
    packagesTitle: string;
    packagesIntro: string;
    packages: CateringPackage[];
    howTitle: string;
    howSteps: { title: string; desc: string }[];
    enquireTitle: string;
    enquireIntro: string;
    enquirePhoto: string;
    enquireCaption: string;
    faqTitle: string;
    faqs: { q: string; a: string }[];
  };
  visitPage: {
    heroTitle: string;
    heroPhoto: string;
    heroCaption: string;
    directionsBtnText: string;
    findTitle: string;
    visitInfos: { title: string; desc: string; ctaLabel?: string; ctaHref?: string }[];
    busyTitle: string;
    busyIntro: string;
  };
}

export const AVAILABLE_MEDIA = [
  { label: 'Hero Taco Plate', src: '/media/plate.24ew1ljk4y4u3.webp' },
  { label: 'Al Pastor Trompo', src: '/media/trompo.0p85p27i72ti8.webp' },
  { label: 'Tacos Row', src: '/media/tacos-row.1-y6cl6pl540d.webp' },
  { label: 'Plate in Hand', src: '/media/plate-hand.2kti-m47shs6_.webp' },
  { label: 'Basket & Limes', src: '/media/basket.1jfh7dq0glm03.webp' },
  { label: 'Pink Basket Salsas', src: '/media/basket.2c334upsy_-cg.webp' },
  { label: 'Hand & Plate', src: '/media/hand-plate.0278-1zf1kviz.webp' },
  { label: 'Lime Drizzle', src: '/media/lime-drizzle.3_87459mowjkj.webp' },
  { label: 'Tacos & Bottle', src: '/media/tacos-bottle.0ei9sjl1m62cw.webp' },
  { label: 'Birria Box', src: '/media/box-hand.2wmsg80-9q-_d.webp' },
  { label: 'Elote Tostada', src: '/media/tostada.1e1gp1-5uy75r.webp' },
  { label: 'Salsa Tray', src: '/media/tray.142qj9fcrffex.webp' },
  { label: 'Table Guacamole', src: '/media/table.18vpctxlu-cwc.webp' },
  { label: 'Nachos Plate', src: '/media/nachos.06e_oz90lh_2q.webp' },
  { label: 'Mango Margarita', src: '/media/marg-yellow.296sxa5yox1bk.webp' },
  { label: 'Red Margarita', src: '/media/marg-red.1twu3aiu54_-v.webp' },
  { label: 'Single Taco', src: '/media/taco.3a790vj_zh7qg.webp' },
  { label: 'Hot Sauce Bottle', src: '/media/bottle.0n8uue0e87l6l.webp' },
  { label: 'Lime Half Face', src: '/media/lime-face.0c_alrutfzxvr.webp' },
  { label: 'Lime Side', src: '/media/lime-side.45aysvrt1cc2i.webp' },
  { label: 'Tortilla Press', src: '/media/press.07q-2s59nbekg.webp' },
  { label: 'Morning Stall', src: '/media/stall.14-5p5v79omna.webp' },
  { label: 'Neon Taco Sign', src: '/media/tacos-sign.0nbyh3h3jszbd.webp' },
  { label: 'Window Queue', src: '/media/window.09cd1id5fxjht.webp' },
  { label: 'Taco Truck', src: '/media/truck.3ur2sjoe5m3-n.webp' },
  { label: 'Long Table', src: '/media/long-table.3irk-j4xez2hb.webp' },
  { label: 'Night Crowd', src: '/media/crowd.33jsiedf65xsy.webp' },
  { label: 'Sharing Hands', src: '/media/sharing.2l6bfonp5n5--.webp' },
  { label: 'Couple Laughing', src: '/media/couple.3bcnzi3dsz15u.webp' },
  { label: 'Two Friends', src: '/media/laughing.3to8olk6jp1-s.webp' },
  { label: 'Catering Friends', src: '/media/friends.02ikua4473uk6.webp' },
  { label: 'Party Sunglasses', src: '/media/flash-sunglasses.2z0pwe7ijwvfg.webp' },
  { label: 'Bite Poster', src: '/media/bite-poster.0847kw49h58b_.webp' },
];

export const siteConfig = {
  name: 'Chispa',
  founder: 'Md Sahadat Hossain',
  title: 'Chispa, Tacos al Pastor & Tortillas Made Here',
  description:
    'A loud little taqueria founded by Md Sahadat Hossain: al pastor off the trompo, tortillas pressed to order, salsas made every morning and margaritas till late.',
  tagline: 'Tacos with a spark • Curated by Md Sahadat Hossain',
  locale: 'en_US',
  themeColor: '#ff4fa0',
  email: 'hola@chispatacos.com',
  phone: '0144576159',
  phoneDisplay: '0144576159',
  address: {
    street: '1108 E 6th Street',
    postalCode: '78702',
    city: 'Austin',
    state: 'TX',
    country: 'US',
  },
  googleMapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=1108%20E%206th%20Street%2C%20Austin%2C%20TX%2078702',
  orderUrl: '#order',
  timeZone: 'America/Chicago',
  hoursSummary: 'Open daily from 11am, till 2am Fri and Sat',
  hours: [
    { on: [1, 2, 3, 4], opens: '11:00', closes: '23:00', days: 'Mon to Thu', time: '11am to 11pm' },
    { on: [5, 6], opens: '11:00', closes: '02:00', days: 'Fri and Sat', time: '11am to 2am' },
    { on: [0], opens: '11:00', closes: '22:00', days: 'Sun', time: '11am to 10pm' },
  ],
};

export const dietaryLabels = {
  v: 'Vegetarian',
  vg: 'Vegan',
  gf: 'Gluten free',
};

export const formatPrice = (price: number) => {
  const bdt = Math.round(price * 100);
  return `৳${bdt.toLocaleString('en-IN')}`;
};

export const menuSections: MenuSection[] = [
  {
    id: 'tacos',
    title: 'Tacos',
    intro: 'On corn tortillas pressed to order. Two per plate, or mix and match.',
    wall: 'maiz',
    dishes: [
      {
        name: 'Al pastor',
        note: 'Pork off the trompo, pineapple, onion, cilantro',
        price: 4.5,
        heat: 1,
        photo: '/media/trompo.0p85p27i72ti8.webp',
        diet: ['gf'],
        tone: 'maiz',
      },
      {
        name: 'Carnitas',
        note: 'Slow lard-cooked pork, salsa verde, radish',
        price: 4.5,
        heat: 2,
        photo: '/media/plate-hand.2kti-m47shs6_.webp',
        diet: ['gf'],
        tone: 'verde',
      },
      {
        name: 'Baja fish',
        note: 'Beer-battered cod, chipotle crema, cabbage',
        price: 5,
        heat: 1,
        photo: '/media/basket.1jfh7dq0glm03.webp',
        tone: 'rosa',
      },
      {
        name: 'Birria',
        note: 'Braised beef, melted Oaxaca cheese, consomé to dip',
        price: 5.5,
        heat: 2,
        photo: '/media/hand-plate.0278-1zf1kviz.webp',
        tone: 'maiz',
      },
      {
        name: 'Tinga de pollo',
        note: 'Chicken in chipotle tomato, crema, queso fresco',
        price: 4.5,
        heat: 1,
        photo: '/media/lime-drizzle.3_87459mowjkj.webp',
        diet: ['gf'],
        tone: 'verde',
      },
      {
        name: 'Hongos al pastor',
        note: 'Oyster mushrooms in pastor adobo, salsa macha',
        price: 4.5,
        heat: 3,
        photo: '/media/tacos-bottle.0ei9sjl1m62cw.webp',
        diet: ['vg', 'gf'],
        tone: 'rosa',
      },
      {
        name: 'Papa con rajas',
        note: 'Crispy potato, roasted poblano, cotija',
        price: 4,
        heat: 1,
        photo: '/media/table.18vpctxlu-cwc.webp',
        diet: ['v', 'gf'],
        tone: 'chile',
      },
    ],
  },
  {
    id: 'platos',
    title: 'Platos',
    intro: 'Bigger plates for bigger appetites.',
    wall: 'chile',
    dishes: [
      {
        name: 'Birria box',
        note: 'Three quesabirria and a cup of consomé',
        price: 14,
        heat: 2,
        photo: '/media/box-hand.2wmsg80-9q-_d.webp',
        tone: 'maiz',
      },
      {
        name: 'Al pastor plate',
        note: 'Five tacos, rice, charro beans, grilled pineapple',
        price: 16,
        heat: 1,
        photo: '/media/tacos-row.1-y6cl6pl540d.webp',
        diet: ['gf'],
        tone: 'rosa',
      },
      {
        name: 'Elote tostada',
        note: 'Charred corn, cotija, pickled onion, tajín',
        price: 6,
        heat: 1,
        photo: '/media/tostada.1e1gp1-5uy75r.webp',
        diet: ['v', 'gf'],
        tone: 'chile',
      },
      {
        name: 'Burrito grande',
        note: 'Any filling, rice, beans, crema, salsa roja',
        price: 13,
        heat: 1,
        tone: 'verde',
      },
    ],
  },
  {
    id: 'mesa',
    title: 'For the table',
    intro: 'Order a few and pass them round.',
    wall: 'verde',
    dishes: [
      {
        name: 'Chips and three salsas',
        note: 'Still warm, with roja, verde and macha',
        price: 7,
        heat: 2,
        photo: '/media/tray.142qj9fcrffex.webp',
        diet: ['vg', 'gf'],
        tone: 'rosa',
      },
      {
        name: 'Guacamole',
        note: 'Made when you order it, with chips',
        price: 9,
        heat: 0,
        photo: '/media/table.18vpctxlu-cwc.webp',
        diet: ['vg', 'gf'],
        tone: 'verde',
      },
      {
        name: 'Nachos Chispa',
        note: 'Queso, beans, jalapeños, crema, any filling',
        price: 12,
        heat: 2,
        photo: '/media/nachos.06e_oz90lh_2q.webp',
        tone: 'maiz',
      },
      {
        name: 'Elote',
        note: 'Grilled corn, mayo, cotija, chile, lime',
        price: 6,
        heat: 1,
        diet: ['v', 'gf'],
        tone: 'chile',
      },
    ],
  },
  {
    id: 'drinks',
    title: 'Drinks',
    intro: 'Margaritas on the rocks or frozen. Agua fresca changes daily.',
    wall: 'rosa',
    dishes: [
      {
        name: 'Mango margarita',
        note: 'Blanco, fresh mango, lime, chile salt',
        price: 12,
        heat: 1,
        photo: '/media/marg-yellow.296sxa5yox1bk.webp',
        diet: ['vg', 'gf'],
        tone: 'chile',
      },
      {
        name: 'Jamaica margarita',
        note: 'Hibiscus, reposado, lime, sugar rim',
        price: 12,
        heat: 0,
        photo: '/media/marg-red.1twu3aiu54_-v.webp',
        diet: ['vg', 'gf'],
        tone: 'rosa',
      },
      {
        name: 'Paloma',
        note: 'Tequila, grapefruit soda, lime, salt',
        price: 11,
        heat: 0,
        diet: ['vg', 'gf'],
        tone: 'maiz',
      },
      {
        name: 'Horchata',
        note: 'Rice, cinnamon, vanilla, over ice',
        price: 4.5,
        heat: 0,
        diet: ['v', 'gf'],
        tone: 'verde',
      },
      {
        name: 'Mexican Coke',
        note: 'Cane sugar, glass bottle',
        price: 4,
        heat: 0,
        diet: ['vg', 'gf'],
        tone: 'chile',
      },
    ],
  },
];

export const salsaBarItems: Salsa[] = [
  { name: 'Pico de gallo', heat: 1, note: 'Fresh tomato, onion, cilantro, lime' },
  { name: 'Verde cruda', heat: 1, note: 'Raw tomatillo, serrano, lime' },
  { name: 'Roja asada', heat: 2, note: 'Fire-roasted tomatoes, charred jalapeño' },
  { name: 'Chipotle crema', heat: 1, note: 'Smoked chipotle, cool Mexican crema' },
  { name: 'Habanero naranja', heat: 3, note: 'Charred orange habanero, roasted garlic' },
  { name: 'Salsa macha', heat: 3, note: 'Crispy chile flakes, garlic, toasted peanuts in oil' },
];

export const favouriteDishes: Dish[] = [
  menuSections[0].dishes[0],
  menuSections[0].dishes[2],
  menuSections[0].dishes[1],
  menuSections[1].dishes[2],
  menuSections[1].dishes[0],
  menuSections[0].dishes[5],
  menuSections[0].dishes[4],
  menuSections[3].dishes[0],
];

export const dayStages: DayStage[] = [
  {
    time: '7am',
    title: 'The masa wakes up',
    line: 'Corn soaked overnight, ground at dawn, and pressed into tortillas by hand.',
    wall: '#ffc72c',
    timeColor: '#0b5d3b',
    ink: '#1e0e16',
    photos: [
      { src: '/media/press.07q-2s59nbekg.webp', alt: 'Hands pressing a fresh tortilla' },
      { src: '/media/stall.14-5p5v79omna.webp', alt: 'Cooks at a street stall in the morning' },
    ],
  },
  {
    time: '11am',
    title: 'Six salsas, from scratch',
    line: 'Tomatillos charred, chiles toasted, limes squeezed by the crate. Every jar made fresh before we open.',
    wall: '#ff4fa0',
    timeColor: '#fff1dc',
    ink: '#1e0e16',
    photos: [
      { src: '/media/basket.2c334upsy_-cg.webp', alt: 'Jars of red salsa, limes and pickled chiles in a pink basket' },
      { src: '/media/table.18vpctxlu-cwc.webp', alt: 'Limes, peppers and garlic at the market' },
    ],
  },
  {
    time: '1pm',
    title: 'The trompo turns',
    line: 'Pork stacked high with pineapple on top, carved straight onto your tortilla. Lunch rush, here we go.',
    wall: '#d1321a',
    timeColor: '#ffc72c',
    ink: '#fff1dc',
    photos: [
      { src: '/media/trompo.0p85p27i72ti8.webp', alt: 'Al pastor carved off the spit' },
      { src: '/media/hand-plate.0278-1zf1kviz.webp', alt: 'Hands reaching for tacos' },
    ],
  },
  {
    time: '2am',
    title: 'Last call, last taco',
    line: 'Margaritas till close on Fridays and Saturdays, and one more al pastor for the road.',
    wall: '#1e0e16',
    timeColor: '#ff4fa0',
    ink: '#fff1dc',
    photos: [
      { src: '/media/tacos-sign.0nbyh3h3jszbd.webp', alt: 'A neon taco sign glowing at night' },
      { src: '/media/marg-red.1twu3aiu54_-v.webp', alt: 'A red margarita on a bar at night' },
    ],
  },
];

export const wallSnaps: GuestSnap[] = [
  { photo: '/media/window.09cd1id5fxjht.webp', alt: 'The taqueria window at lunchtime', quote: 'Best line in town is the one outside.', who: 'Theo' },
  { photo: '/media/truck.3ur2sjoe5m3-n.webp', alt: 'A painted taco truck with a queue', quote: 'Followed the truck for two years. Now it has walls.', who: 'Marisol' },
  { photo: '/media/long-table.3irk-j4xez2hb.webp', alt: 'Friends around a long table of food', quote: 'Sat down at seven. Closed the place.', who: 'The Thursday crew' },
  { photo: '/media/nachos.06e_oz90lh_2q.webp', alt: 'Nachos and a cold drink on a bright tablecloth', quote: 'The salsa macha should be illegal.', who: 'Marcus' },
  { photo: '/media/crowd.33jsiedf65xsy.webp', alt: 'A busy food hall at night', quote: 'Two in the morning al pastor hits different.', who: 'Jo and Lee' },
  { photo: '/media/sharing.2l6bfonp5n5--.webp', alt: 'Hands passing plates of tacos across a table', quote: 'My abuela approved. That never happens.', who: 'Daniela' },
  { photo: '/media/couple.3bcnzi3dsz15u.webp', alt: 'A couple laughing over dinner', quote: 'First date. Second date. Every date.', who: 'Sam and Ruby' },
  { photo: '/media/laughing.3to8olk6jp1-s.webp', alt: 'Two friends laughing with tacos', quote: 'Came for one taco, left with a birria box.', who: 'Ana' },
];

export const tickerWords = [
  { word: 'Tag us', photo: '/media/couple.3bcnzi3dsz15u.webp' },
  { word: '#ChispaTacos', photo: '/media/nachos.06e_oz90lh_2q.webp' },
  { word: 'Hands only', photo: '/media/sharing.2l6bfonp5n5--.webp' },
  { word: 'No forks', photo: '/media/laughing.3to8olk6jp1-s.webp' },
  { word: 'Al Pastor', photo: '/media/trompo.0p85p27i72ti8.webp' },
  { word: 'Carnitas', photo: '/media/plate-hand.2kti-m47shs6_.webp' },
  { word: 'Margaritas', photo: '/media/marg-red.1twu3aiu54_-v.webp' },
  { word: 'Elote', photo: '/media/tostada.1e1gp1-5uy75r.webp' },
  { word: 'Horchata', photo: '/media/bottle.0n8uue0e87l6l.webp' },
];

export const cateringPackages: CateringPackage[] = [
  {
    name: 'Drop-off boxes',
    perGuest: 14,
    minGuests: 10,
    blurb: 'Boxed tacos, chips and salsas, dropped at your door hot by Md Sahadat Hossain & crew.',
    includes: [
      'Three tacos per guest, any fillings',
      'Chips and two salsas',
      'Napkins, lime, the lot',
    ],
    tone: 'maiz',
  },
  {
    name: 'Taco bar',
    perGuest: 18,
    minGuests: 20,
    blurb: 'A help-yourself spread your guests build their own way, curated by Chef Md Sahadat Hossain.',
    includes: [
      'Four fillings, tortillas kept warm',
      'Full salsa bar and toppings',
      'Rice, charro beans and elote',
      'Set up and cleared by us',
    ],
    tone: 'rosa',
  },
  {
    name: 'Trompo party',
    perGuest: 28,
    minGuests: 40,
    blurb: 'We bring the spit and carve al pastor straight onto tortillas in your garden or venue.',
    includes: [
      'Our trompo and two taqueros',
      'Al pastor plus two more fillings',
      'Salsa bar, sides and aguas frescas',
      'Margarita bar on request',
    ],
    tone: 'chile',
  },
];

export const cateringFaq = [
  {
    q: 'How far in advance do we need to book?',
    a: 'Two weeks for most parties, a month for the trompo in spring and wedding season. Last-minute? Ask anyway.',
  },
  {
    q: 'Do you deliver everywhere in Austin?',
    a: 'Anywhere within 30 miles of Austin is included. Further out, we add a travel fee.',
  },
  {
    q: 'Can you cater for dietary requirements?',
    a: 'Yes. Our tortillas are corn, so naturally gluten free, and we always bring vegan and vegetarian fillings.',
  },
  {
    q: 'What is your deposit and cancellation policy?',
    a: 'We take 25% to hold the date, and the rest a week before. Cancel up to two weeks ahead for a full refund.',
  },
];

export const busyData = {
  weekdays: {
    label: 'Mon to Thu',
    hours: [3, 7, 9, 6, 3, 2, 3, 5, 8, 9, 6, 4],
  },
  weekend: {
    label: 'Fri and Sat',
    hours: [3, 6, 8, 7, 5, 4, 5, 7, 9, 10, 10, 9, 8, 7, 9],
  },
  sunday: {
    label: 'Sun',
    hours: [5, 8, 10, 9, 7, 5, 4, 5, 6, 5, 3],
  },
};

export const DEFAULT_SITE_DATA: FullSiteData = {
  brand: {
    name: siteConfig.name,
    founder: siteConfig.founder,
    title: siteConfig.title,
    description: siteConfig.description,
    tagline: siteConfig.tagline,
    email: siteConfig.email,
    phone: siteConfig.phone,
    phoneDisplay: siteConfig.phoneDisplay,
    ticketNumber: 'Ticket #0148',
    footerGreeting: '¡Gracias! Come hungry.',
    footerCopyright: '© 2026 Chispa • Founded by Md Sahadat Hossain',
    footerCuratorLine: 'Curated & Supervised by Md Sahadat Hossain',
    footerBasketImage: '/media/basket.2c334upsy_-cg.webp',
    footerLimeImage: '/media/lime-face.0c_alrutfzxvr.webp',
    navMenuLabel: 'Menu',
    navCateringLabel: 'Catering',
    navVisitLabel: 'Visit',
    orderButtonText: 'Order pickup',
    bottleImage: '/media/bottle.0n8uue0e87l6l.webp',
    address: { ...siteConfig.address },
    googleMapsUrl: siteConfig.googleMapsUrl,
    hoursSummary: siteConfig.hoursSummary,
    hours: siteConfig.hours.map((h) => ({ ...h })),
  },
  home: {
    heroBadge1: 'Tortillas pressed to order',
    heroBadge2Line1: 'Open',
    heroBadge2Line2: 'till 2am',
    heroBadge2Line3: 'Fri & Sat',
    heroLead:
      'Al pastor carved off the trompo, salsas made every morning, and margaritas until late. Curated by Md Sahadat Hossain.',
    heroCtaText: 'See the menu',
    heroPlateImage: '/media/plate.24ew1ljk4y4u3.webp',
    heroLime1Image: '/media/lime-face.0c_alrutfzxvr.webp',
    heroLime2Image: '/media/lime-side.45aysvrt1cc2i.webp',
    onTheMenuTop: [
      { word: 'Al pastor', photo: '/media/trompo.0p85p27i72ti8.webp' },
      { word: 'Carnitas', photo: '/media/tacos-row.1-y6cl6pl540d.webp' },
      { word: 'Baja fish', photo: '/media/tostada.1e1gp1-5uy75r.webp' },
      { word: 'Birria', photo: '/media/marg-red.1twu3aiu54_-v.webp' },
    ],
    onTheMenuBottom: [
      { word: 'Salsa macha', photo: '/media/tostada.1e1gp1-5uy75r.webp' },
      { word: 'Margaritas', photo: '/media/marg-red.1twu3aiu54_-v.webp' },
      { word: 'Elote', photo: '/media/tacos-row.1-y6cl6pl540d.webp' },
      { word: 'Horchata', photo: '/media/trompo.0p85p27i72ti8.webp' },
    ],
    dayStages: dayStages.map((d) => ({ ...d, photos: d.photos.map((p) => ({ ...p })) })),
    biteWord: '¡Ñam!',
    biteBadge: 'Filmed on a Tuesday. Every day is like this.',
    bitePosterImage: '/media/bite-poster.0847kw49h58b_.webp',
    biteVideoUrl: '/video/bite.mp4',
    favouritesTitle: 'Tacos',
    favouritesCtaText: 'See full menu ↗',
    wallTitle: 'Wall of tacos',
    wallSubtitle: 'Snaps our guests sent in.',
    wallSnaps: wallSnaps.map((w) => ({ ...w })),
    endTapeItems: tickerWords.slice(0, 4).map((t) => ({ ...t })),
  },
  menuPage: {
    heroTitle: 'Menu',
    heroSubtitle: 'Everything on corn tortillas pressed to order. The salsa bar is on us.',
    heroPhoto1: '/media/taco.3a790vj_zh7qg.webp',
    heroPhoto2: '/media/bottle.0n8uue0e87l6l.webp',
    mesaPhoto: '/media/table.18vpctxlu-cwc.webp',
    mesaCaption: 'Pass them round',
    drinksBadge: 'Bar open till 2am Fri and Sat',
    salsaBarTitle: 'The salsa bar',
    salsaBarIntro: 'Six salsas made every morning. Free with every order, so help yourself.',
    salsaBarItems: salsaBarItems.map((s) => ({ ...s })),
    sections: menuSections.map((sec) => ({
      ...sec,
      dishes: sec.dishes.map((d) => ({ ...d })),
    })),
    favouriteNames: favouriteDishes.map((d) => d.name),
  },
  cateringPage: {
    heroTitle: 'Catering',
    heroSubtitle: "We'll bring the tacos. And the trompo, if you want it.",
    heroPhoto: '/media/friends.02ikua4473uk6.webp',
    heroCaption: 'Birthday, 40 guests',
    heroBadge: 'Feeds 10 to 500',
    heroCtaText: 'Plan a party',
    packagesTitle: 'Pick your party',
    packagesIntro: "Priced per guest, everything included. Mix and match if you can't decide.",
    packages: cateringPackages.map((p) => ({ ...p, includes: [...p.includes] })),
    howTitle: 'How it works',
    howSteps: [
      {
        title: 'Tell us the date',
        desc: 'Send the form below with your date, numbers and venue. We reply within one working day.',
      },
      {
        title: 'Plan the menu',
        desc: 'Pick fillings, salsas and sides with us. Dietary needs are easy: half our fillings are vegetarian or vegan.',
      },
      {
        title: 'We show up hungry',
        desc: 'We arrive an hour early, set up, keep the tortillas coming, and clear it all away.',
      },
    ],
    enquireTitle: 'Plan a party',
    enquireIntro: "Tell us a little and we'll come back with a menu and a quote within one working day.",
    enquirePhoto: '/media/flash-sunglasses.2z0pwe7ijwvfg.webp',
    enquireCaption: 'Office party, 120 guests',
    faqTitle: 'Good questions',
    faqs: cateringFaq.map((f) => ({ ...f })),
  },
  visitPage: {
    heroTitle: 'Visit',
    heroPhoto: '/media/tacos-sign.0nbyh3h3jszbd.webp',
    heroCaption: 'Look for the sign',
    directionsBtnText: 'Get directions',
    findTitle: 'Finding us',
    visitInfos: [
      {
        title: 'Just walk in',
        desc: 'No bookings. Order at the counter, grab a number, and tables turn fast.',
      },
      {
        title: 'Parking',
        desc: 'Free in the lot on Waller after 5pm, metered on 6th until then.',
      },
      {
        title: 'Getting here',
        desc: 'Buses 2 and 17 stop right outside. Bike racks by the door.',
      },
      {
        title: 'Step-free',
        desc: 'Level entry from the street, wide aisles and an accessible restroom.',
      },
      {
        title: 'Eight or more?',
        desc: "Call ahead (0144576159) and we'll save the long table, or let us cater the party.",
        ctaLabel: 'Catering',
        ctaHref: '/catering',
      },
    ],
    busyTitle: "When it's busy",
    busyIntro:
      'Lunch peaks around 1pm, and Friday and Saturday nights stay loud till close. For a quiet table, come mid-afternoon.',
  },
};

export function mergeSiteData(partial?: Partial<FullSiteData> | null): FullSiteData {
  if (!partial || typeof partial !== 'object') return DEFAULT_SITE_DATA;
  return {
    brand: {
      ...DEFAULT_SITE_DATA.brand,
      ...(partial.brand || {}),
      address: {
        ...DEFAULT_SITE_DATA.brand.address,
        ...(partial.brand?.address || {}),
      },
      hours: Array.isArray(partial.brand?.hours) ? partial.brand.hours : DEFAULT_SITE_DATA.brand.hours,
    },
    home: {
      ...DEFAULT_SITE_DATA.home,
      ...(partial.home || {}),
      onTheMenuTop: Array.isArray(partial.home?.onTheMenuTop)
        ? partial.home.onTheMenuTop
        : DEFAULT_SITE_DATA.home.onTheMenuTop,
      onTheMenuBottom: Array.isArray(partial.home?.onTheMenuBottom)
        ? partial.home.onTheMenuBottom
        : DEFAULT_SITE_DATA.home.onTheMenuBottom,
      dayStages: Array.isArray(partial.home?.dayStages)
        ? partial.home.dayStages
        : DEFAULT_SITE_DATA.home.dayStages,
      wallSnaps: Array.isArray(partial.home?.wallSnaps)
        ? partial.home.wallSnaps
        : DEFAULT_SITE_DATA.home.wallSnaps,
      endTapeItems: Array.isArray(partial.home?.endTapeItems)
        ? partial.home.endTapeItems
        : DEFAULT_SITE_DATA.home.endTapeItems,
    },
    menuPage: {
      ...DEFAULT_SITE_DATA.menuPage,
      ...(partial.menuPage || {}),
      salsaBarItems: Array.isArray(partial.menuPage?.salsaBarItems)
        ? partial.menuPage.salsaBarItems
        : DEFAULT_SITE_DATA.menuPage.salsaBarItems,
      sections: Array.isArray(partial.menuPage?.sections)
        ? partial.menuPage.sections
        : DEFAULT_SITE_DATA.menuPage.sections,
      favouriteNames: Array.isArray(partial.menuPage?.favouriteNames)
        ? partial.menuPage.favouriteNames
        : DEFAULT_SITE_DATA.menuPage.favouriteNames,
    },
    cateringPage: {
      ...DEFAULT_SITE_DATA.cateringPage,
      ...(partial.cateringPage || {}),
      packages: Array.isArray(partial.cateringPage?.packages)
        ? partial.cateringPage.packages
        : DEFAULT_SITE_DATA.cateringPage.packages,
      howSteps: Array.isArray(partial.cateringPage?.howSteps)
        ? partial.cateringPage.howSteps
        : DEFAULT_SITE_DATA.cateringPage.howSteps,
      faqs: Array.isArray(partial.cateringPage?.faqs)
        ? partial.cateringPage.faqs
        : DEFAULT_SITE_DATA.cateringPage.faqs,
    },
    visitPage: {
      ...DEFAULT_SITE_DATA.visitPage,
      ...(partial.visitPage || {}),
      visitInfos: Array.isArray(partial.visitPage?.visitInfos)
        ? partial.visitPage.visitInfos
        : DEFAULT_SITE_DATA.visitPage.visitInfos,
    },
  };
}
