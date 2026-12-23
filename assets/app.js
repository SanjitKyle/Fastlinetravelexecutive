// Fastline Travel Executive — Full Interactive Suite
// Includes: Scroll Progress, Animated Counters, Route Presets & Split-Per-Person Calculator,
// Cabin Hotspots, Fleet Compare Tray & Modal, Search/Filter, FAQ Accordion & Booking Dispatch

const FLEET_DATA = [
  {
    id: 'sprinter-vip-black',
    name: 'Mercedes-Benz Sprinter VIP Executive',
    category: '16-seat',
    categoryLabel: '16-Seat VIP Minibus',
    seats: '16 Seats',
    luggage: '16 Suitcases',
    hourlyRate: 95,
    dayRate: 590,
    wifi: '5G Unlimited',
    tables: 'Twin Walnut Desks',
    refreshments: 'Chilled Drinks Bar',
    tagline: 'Obsidian black 16-seater VIP cabin with quilted Nappa leather & conference tables.',
    image: 'public/images/hero-minibus.jpg',
    specs: ['5G Wi-Fi & 43" TV', 'Walnut Tables', 'Chilled Bar'],
    features: [
      '16 reclining diamond-quilted Nappa leather captain chairs',
      'Fold-out walnut conference tables with 240V & USB-C charging',
      'High-speed 5G Wi-Fi, Apple TV & 43" Smart OLED screen',
      'Dimmable cyan & warm ambient ceiling lighting',
      'Dedicated rear luggage compartment for 16 large suitcases',
      'Uniformed, DBS-checked UK professional chauffeur'
    ]
  },
  {
    id: 'sprinter-wedding-white',
    name: 'Mercedes-Benz Sprinter Pearl Edition',
    category: '16-seat',
    categoryLabel: 'Wedding & Event Minibus',
    seats: '16 Seats',
    luggage: '16 Suitcases',
    hourlyRate: 105,
    dayRate: 640,
    wifi: '5G Wi-Fi',
    tables: 'Armrest Console',
    refreshments: 'Chilled Refreshment Bar',
    tagline: 'Gleaming pearl-white 16-seater tailored for bridal parties, hotels & red-carpet venues.',
    image: 'public/images/fleet-minibus-white.jpg',
    specs: ['Cream Nappa Cabin', 'Privacy Glass', 'Bridal Ribbons'],
    features: [
      'Showroom pearl-white exterior built for weddings & five-star hotel arrivals',
      'Plush cream & charcoal leather interior with chilled drinks console',
      'Tinted panoramic privacy glazing & whisper-quiet acoustics',
      'Complimentary bridal ribbons & chilled still/sparkling water',
      'Seamless guest shuttles between ceremony, reception & hotels'
    ]
  },
  {
    id: 'sprinter-silver-tourer',
    name: 'Mercedes-Benz Sprinter Manor Tourer',
    category: '16-seat',
    categoryLabel: '16-Seat Executive Tourer',
    seats: '16 Seats',
    luggage: '16 Suitcases',
    hourlyRate: 95,
    dayRate: 590,
    wifi: '5G Wi-Fi',
    tables: 'Fold-Out Trays',
    refreshments: 'Complimentary Water',
    tagline: 'Metallic silver 16-seater built for Yorkshire countryside tours, golf trips & airports.',
    image: 'public/images/fleet-minibus-silver.jpg',
    specs: ['16 Leather Seats', 'Panoramic Glass', 'Deep Luggage Hold'],
    features: [
      'Iridium silver Mercedes-Benz Sprinter with panoramic privacy windows',
      'High-back reclining leather seats with 3-point seatbelts',
      'Extra-spacious rear luggage compartment for golf clubs & suitcases',
      'Dual-zone climate control & USB-C charging at every row',
      'Ideal for Yorkshire Dales, Lake District & Scottish group tours'
    ]
  },
  {
    id: 'sprinter-event-night',
    name: 'Mercedes-Benz Sprinter VIP Event Edition',
    category: '16-seat',
    categoryLabel: 'VIP Event & Prom Minibus',
    seats: '16 Seats',
    luggage: '14 Suitcases',
    hourlyRate: 115,
    dayRate: 690,
    wifi: '5G + Bluetooth Audio',
    tables: 'Illuminated Bar',
    refreshments: 'Ice Cooler Console',
    tagline: 'Night-edition 16-seater with ambient cyan cabin lighting, studio audio & privacy glass.',
    image: 'public/images/fleet-minibus-party.jpg',
    specs: ['Cyan Mood LEDs', 'Studio Audio', 'Privacy Glass'],
    features: [
      'Sleek black night-edition Sprinter with glowing ambient cyan LED ceiling',
      'High-clarity Bluetooth surround audio & dual Smart TV screens',
      'Built-in illuminated ice cooler console for celebrations & proms',
      'Ideal for concerts, Royal Ascot, race days & VIP nights out'
    ]
  },
  {
    id: 'vclass-vip-8seat',
    name: '12-Seat Jet-Class FBO Minibus',
    category: '8-12',
    categoryLabel: '12-Seat VIP Minibus',
    seats: '12 Seats',
    luggage: '12 Suitcases',
    hourlyRate: 110,
    dayRate: 650,
    wifi: 'Dual-SIM 5G',
    tables: 'Folding Conference Desk',
    refreshments: 'Chilled Drinks Bar',
    tagline: 'Midnight sapphire 12-seater high-roof Sprinter tailored for private FBOs & corporate hotels.',
    image: 'public/images/fleet-minibus-blue.jpg',
    specs: ['12 Nappa Seats', 'FBO & Airport', '5G Wi-Fi'],
    features: [
      'Deep sapphire metallic high-roof Sprinter with flush privacy glazing',
      '12 reclining diamond-stitched Nappa leather executive seats',
      'Acoustic insulation, dual-SIM 5G Wi-Fi & 240V/USB-C power',
      'Tailored for private aviation FBOs & corporate airport transfers'
    ]
  },
  {
    id: 'sprinter-boardroom-12',
    name: '14-Seat Titanium Executive Minibus',
    category: '8-12',
    categoryLabel: '14-Seat Manor & VIP Minibus',
    seats: '14 Seats',
    luggage: '14 Suitcases',
    hourlyRate: 115,
    dayRate: 680,
    wifi: 'Dual-SIM 5G',
    tables: 'Full Walnut Desk',
    refreshments: 'Nespresso + Chilled Bar',
    tagline: 'Champagne-titanium 14-seater Sprinter with walnut conference table & 43" Smart TV.',
    image: 'public/images/fleet-minibus-titanium.jpg',
    specs: ['14 Club Recliners', 'Walnut Board Table', '43" Smart TV'],
    features: [
      'Titanium-champagne exterior parked outside premier UK country manors',
      'Face-to-face conference lounge with polished walnut table',
      '43" Smart bulkhead display with wireless HDMI presentation link',
      'Dual-SIM 5G router & 240V mains sockets at every row'
    ]
  },
  {
    id: 'sprinter-lounge-14',
    name: '28-Seat Dual-Tone Luxury Touring Bus',
    category: 'minicoach',
    categoryLabel: '28-Seat Luxury Bus',
    seats: '28 Seats',
    luggage: '30 Suitcases',
    hourlyRate: 150,
    dayRate: 860,
    wifi: '5G Coach Wi-Fi',
    tables: 'Seatback Trays',
    refreshments: 'Chilled Drinks Cabinet',
    tagline: 'Pearl & obsidian two-tone 28-seater luxury bus for theatre galas, London & hospitality.',
    image: 'public/images/fleet-coach-28seat.jpg',
    specs: ['28 VIP Recliners', '30-Case Hold', 'London ULEZ'],
    features: [
      'Pearl-white and obsidian two-tone executive touring bus silhouette',
      '28 plush leather reclining seats with generous legroom & USB-C',
      'Panoramic tinted glazing with dual-zone climate & PA system',
      'Perfect for London West End, weddings, corporate & hospitality groups'
    ]
  },
  {
    id: 'iveco-vip-minicoach-24',
    name: '24-Seat Executive Luxury Mini-Coach',
    category: 'minicoach',
    categoryLabel: '24-Seat Mini-Coach',
    seats: '24 Seats',
    luggage: '26 Suitcases',
    hourlyRate: 135,
    dayRate: 790,
    wifi: '5G Coach Wi-Fi',
    tables: 'Seatback Trays',
    refreshments: 'Chilled Fridge + Water',
    tagline: 'Full-size panoramic 24-seater tourer for corporate delegations, Heathrow & race days.',
    image: 'public/images/fleet-minicoach.jpg',
    specs: ['24 Leather Recliners', 'XL Luggage Bay', 'ULEZ Compliant'],
    features: [
      '24 luxury leather reclining seats with generous legroom & armrests',
      'Panoramic tinted coach windows for UK sightseeing & stadium travel',
      'Extra-deep underfloor & rear hold for 26+ suitcases or golf bags',
      'Courier PA mic, dual-zone climate control & onboard Wi-Fi',
      'Full London ULEZ & UK Clean Air Zone compliance'
    ]
  },
  {
    id: 'grand-touring-coach-33',
    name: '33-Seat Grand Touring Luxury Coach',
    category: 'minicoach',
    categoryLabel: '33-Seat Executive Coach',
    seats: '33 Seats',
    luggage: '36 Suitcases',
    hourlyRate: 165,
    dayRate: 950,
    wifi: '5G Coach Hotspot',
    tables: 'Folding Seat Tables',
    refreshments: 'Onboard Server Pantry',
    tagline: 'Flagship 33-seater obsidian touring coach for stadium hospitality, conferences & UK tours.',
    image: 'public/images/fleet-coach-33seat.jpg',
    specs: ['33 VIP Seats', '36-Case Hold', 'Stadium & Tour'],
    features: [
      '33 plush executive reclining seats with USB-C fast charging',
      'Massive underfloor luggage bay for 36+ suitcases or team kit',
      'Dual ceiling HD screens, courier PA & climate-controlled cabin',
      'Built for Wembley, Premier League hospitality, weddings & UK tours'
    ]
  }
];

const CAPACITY_CONFIGS = {
  '8': {
    title: '8-Seater Executive Sprinter MPV',
    subtitle: 'Agile compact VIP minibus ideal for airport arrivals, executive families & city hotels.',
    image: 'public/images/fleet-minibus-silver.jpg',
    seats: '8 Captain Chairs',
    luggage: '10 Large Cases',
    rate: '£80 / hr',
    dayRate: '£490 / day',
    highlights: ['8 reclining Nappa leather seats', 'Generous airport luggage hold', '5G Wi-Fi & USB-C charging', 'Manchester & LBA meet & greet'],
    vehicleName: '8-Seat Executive Sprinter Minibus'
  },
  '12': {
    title: '12-Seater Jet-Class FBO Minibus',
    subtitle: 'Midnight sapphire executive Sprinter designed for C-suite roadshows & private aviation.',
    image: 'public/images/fleet-minibus-blue.jpg',
    seats: '12 Captain Chairs',
    luggage: '12 Large Cases',
    rate: '£110 / hr',
    dayRate: '£650 / day',
    highlights: ['Polished walnut conference table', 'Nespresso bar & chilled fridge', '43" Smart TV + Dual-SIM 5G', 'Acoustic privacy glass'],
    vehicleName: '12-Seat Jet-Class FBO Minibus'
  },
  '14': {
    title: '14-Seater Titanium Manor Minibus',
    subtitle: 'Champagne-titanium VIP Sprinter crafted for country house weddings & boardroom travel.',
    image: 'public/images/fleet-minibus-titanium.jpg',
    seats: '14 Club Recliners',
    luggage: '14 Large Cases',
    rate: '£115 / hr',
    dayRate: '£680 / day',
    highlights: ['14 two-tone leather recliners', 'Walnut conference desk', '43" Smart TV + HDMI link', 'Dual-zone climate control'],
    vehicleName: '14-Seat Titanium Executive Minibus'
  },
  '16-black': {
    title: '16-Seater VIP Sprinter Executive',
    subtitle: 'Our signature all-black group workhorse for airports, corporate teams & sporting events.',
    image: 'public/images/hero-minibus.jpg',
    seats: '16 Reclining Seats',
    luggage: '16 Large Cases',
    rate: '£95 / hr',
    dayRate: '£590 / day',
    highlights: ['Diamond Nappa leather seats', 'USB-C & 240V at every row', 'Dedicated deep luggage bay', 'Flight-tracked meet & greet'],
    vehicleName: 'Mercedes-Benz Sprinter VIP Executive'
  },
  '16-white': {
    title: '16-Seater Pearl Wedding Sprinter',
    subtitle: 'Gleaming pearl-white luxury minibus crafted for bridal parties, five-star hotels & proms.',
    image: 'public/images/fleet-minibus-white.jpg',
    seats: '16 Cream Leather Seats',
    luggage: '16 Large Cases',
    rate: '£105 / hr',
    dayRate: '£640 / day',
    highlights: ['Complimentary bridal ribbons', 'Chilled refreshment console', 'Whisper-quiet tinted cabin', 'Coordinated guest shuttles'],
    vehicleName: 'Mercedes-Benz Sprinter Pearl Edition'
  },
  '24': {
    title: '24-Seater Executive Luxury Mini-Coach',
    subtitle: 'Long-distance panoramic tourer for conferences, stadium hospitality & large airport groups.',
    image: 'public/images/fleet-minicoach.jpg',
    seats: '24 Luxury Recliners',
    luggage: '26+ Cases / Golf Bags',
    rate: '£135 / hr',
    dayRate: '£790 / day',
    highlights: ['Extra-deep underfloor hold', 'Panoramic coach glazing', 'Courier PA & dual climate', 'London ULEZ compliant'],
    vehicleName: '24-Seat Executive Luxury Mini-Coach'
  },
  '28': {
    title: '28-Seater Dual-Tone Luxury Bus',
    subtitle: 'Pearl & obsidian touring bus built for London galas, weddings & VIP corporate events.',
    image: 'public/images/fleet-coach-28seat.jpg',
    seats: '28 VIP Recliners',
    luggage: '30 Large Cases',
    rate: '£150 / hr',
    dayRate: '£860 / day',
    highlights: ['Two-tone London luxury finish', '28 plush leather seats + USB-C', 'Panoramic tinted glass', 'Full UK & London ULEZ ready'],
    vehicleName: '28-Seat Dual-Tone Luxury Touring Bus'
  },
  '33': {
    title: '33-Seater Grand Touring Luxury Coach',
    subtitle: 'Flagship stadium & conference touring coach with 36-suitcase hold & dual HD screens.',
    image: 'public/images/fleet-coach-33seat.jpg',
    seats: '33 Executive Seats',
    luggage: '36+ Large Cases',
    rate: '£165 / hr',
    dayRate: '£950 / day',
    highlights: ['33 reclining executive seats', 'Massive 36-case underfloor bay', 'Dual ceiling HD displays + PA', 'Ideal for Wembley & Ascot'],
    vehicleName: '33-Seat Grand Touring Luxury Coach'
  }
};

const CABIN_SHOWCASE = {
  seat8: {
    image: 'public/images/fleet-minibus-titanium.jpg',
    tag: '8-Seater',
    specLabel: '8-Seater Specification',
    seatsHtml: '8 <span class="text-base font-sans font-medium text-[#00ace5]">Seats</span>',
    seatsDesc: 'Executive Leather Minibus',
    bags: '8 Bags',
    bagsDesc: 'Large Suitcases',
    cta: 'Book 8-Seater →',
    vehicleName: '8-Seat Executive Sprinter Minibus',
    title: '8-Seater Executive Minibus',
    description:
      'Compact, comfortable luxury minibus for small families, VIP airport pickups, and business teams who want door-to-door convenience.',
    cards: [
      { label: '01 · Best Used For', title: 'Airport, Family & Business Trips', text: 'Ideal for small family holidays, VIP airport pickups, hotel transfers, and executive city meetings.' },
      { label: '02 · What You Get', title: 'Leather Seats, A/C & Wi-Fi', text: 'Reclining leather seats, 3-point seatbelts, climate control, USB charging, and a uniformed driver.' },
      { label: '03 · Luggage Space', title: '8 Large Suitcases + Hand Bags', text: 'Rear luggage boot fits 8 full-size suitcases plus cabin backpacks or a folded pushchair.' }
    ]
  },
  seat12: {
    image: 'public/images/fleet-minibus-blue.jpg',
    tag: '12-Seater',
    specLabel: '12-Seater Specification',
    seatsHtml: '12 <span class="text-base font-sans font-medium text-[#00ace5]">Seats</span>',
    seatsDesc: 'High-Roof Executive Minibus',
    bags: '12 Bags',
    bagsDesc: 'Large Suitcases',
    cta: 'Book 12-Seater →',
    vehicleName: '12-Seat Jet-Class FBO Minibus',
    title: '12-Seater Executive Minibus',
    description:
      'Spacious high-roof minibus perfect for medium-sized groups, private airport transfers, golf days, and corporate team visits.',
    cards: [
      { label: '01 · Best Used For', title: 'Private Airports & Team Travel', text: 'Great for corporate delegations, private FBO pickups, golf outings, and weekend group getaways.' },
      { label: '02 · What You Get', title: 'High-Roof Space & Power', text: 'Stand-up aisle, reclining leather seats, air conditioning, privacy glass, free Wi-Fi & USB ports.' },
      { label: '03 · Luggage Space', title: '12 Suitcases + Golf Bags', text: 'Generous rear hold handles 12 large suitcases comfortably alongside sports gear or hand luggage.' }
    ]
  },
  seat16: {
    image: 'public/images/fleet-minibus-white.jpg',
    tag: '16-Seater',
    specLabel: '16-Seater Specification',
    seatsHtml: '16 <span class="text-base font-sans font-medium text-[#00ace5]">Seats</span>',
    seatsDesc: 'Most Popular UK Minibus',
    bags: '16 Bags',
    bagsDesc: 'Large Suitcases',
    cta: 'Book 16-Seater →',
    vehicleName: 'Mercedes-Benz Sprinter VIP Executive',
    title: '16-Seater Executive Minibus',
    description:
      'Our most popular UK group minibus—balancing executive comfort, full standing height, and generous luggage room for 16 passengers.',
    cards: [
      { label: '01 · Best Used For', title: 'Weddings, Proms & Airports', text: 'First choice for wedding bridal parties, school proms, race days, and large family airport runs.' },
      { label: '02 · What You Get', title: 'Full Comfort Onboard', text: '16 reclining leather seats, dual-zone A/C, privacy glass, chilled water, Wi-Fi & USB at every row.' },
      { label: '03 · Luggage Space', title: '16 Full-Size Suitcases', text: 'Deep rear luggage bay easily carries 16 holiday suitcases plus overhead hand bags.' }
    ]
  },
  seat24: {
    image: 'public/images/fleet-minicoach.jpg',
    tag: '24-Seater',
    specLabel: '24-Seater Specification',
    seatsHtml: '24 <span class="text-base font-sans font-medium text-[#00ace5]">Seats</span>',
    seatsDesc: 'Executive Luxury Mini-Coach',
    bags: '24+ Bags',
    bagsDesc: 'Underfloor Hold',
    cta: 'Book 24-Seater →',
    vehicleName: '24-Seat Executive Luxury Mini-Coach',
    title: '24-Seater Luxury Mini-Coach',
    description:
      'Built for larger groups travelling together across the UK without splitting into two vehicles—ideal for corporate events, weddings & tours.',
    cards: [
      { label: '01 · Best Used For', title: 'Corporate Events & Guest Shuttles', text: 'Perfect for conference delegates, wedding guest hotel shuttles, school trips & stadium away days.' },
      { label: '02 · What You Get', title: 'Panoramic Coach Comfort', text: '24 plush reclining seats, wide tinted windows, full climate control, PA mic & USB charging.' },
      { label: '03 · Luggage Space', title: '24+ Suitcases Underfloor', text: 'Dedicated underfloor luggage lockers keep the cabin spacious while holding everyone’s bags.' }
    ]
  },
  seat28: {
    image: 'public/images/fleet-coach-28seat.jpg',
    tag: '28-Seater',
    specLabel: '28-Seater Specification',
    seatsHtml: '28 <span class="text-base font-sans font-medium text-[#00ace5]">Seats</span>',
    seatsDesc: 'Dual-Tone Luxury Touring Bus',
    bags: '28–30 Bags',
    bagsDesc: 'Underfloor Hold',
    cta: 'Book 28-Seater →',
    vehicleName: '28-Seat Dual-Tone Luxury Touring Bus',
    title: '28-Seater Luxury Touring Bus',
    description:
      'Smart, high-capacity executive bus tailored for long-distance UK tours, sporting hospitality, London trips, and large wedding guest lists.',
    cards: [
      { label: '01 · Best Used For', title: 'UK Tours, Galas & Race Days', text: 'Ideal for Royal Ascot, York Races, London corporate trips, multi-day tours & big weddings.' },
      { label: '02 · What You Get', title: 'Long-Distance Touring Spec', text: '28 ergonomic reclining seats, overhead reading lights, A/C, privacy glazing & experienced driver.' },
      { label: '03 · Luggage Space', title: 'Up to 30 Large Suitcases', text: 'Extra-deep side & rear lockers fit up to 30 suitcases, event kits, or race-day hampers.' }
    ]
  },
  seat33: {
    image: 'public/images/fleet-coach-33seat.jpg',
    tag: '33-Seater',
    specLabel: '33-Seater Specification',
    seatsHtml: '33 <span class="text-base font-sans font-medium text-[#00ace5]">Seats</span>',
    seatsDesc: 'Grand Touring Luxury Coach',
    bags: '33–36 Bags',
    bagsDesc: 'Underfloor Hold',
    cta: 'Book 33-Seater →',
    vehicleName: '33-Seat Grand Touring Luxury Coach',
    title: '33-Seater Grand Touring Coach',
    description:
      'Our flagship full-size executive coach for large delegations, sports clubs, university groups, and nationwide airport & tour transfers.',
    cards: [
      { label: '01 · Best Used For', title: 'Large Groups, Clubs & Conferences', text: 'Best for Wembley/stadium fans, large corporate teams, university trips & international tour groups.' },
      { label: '02 · What You Get', title: 'Flagship Coach Amenities', text: '33 reclining executive seats, dual-zone climate control, PA system, USB power & overhead racks.' },
      { label: '03 · Luggage Space', title: '36+ Cases & Overhead Racks', text: 'Massive underfloor luggage bay plus interior overhead racks for backpacks, coats & hand luggage.' }
    ]
  }
};

const ROUTE_PRESETS = {
  'lba-man': {
    tier: '16-Seat VIP Sprinter Minibus',
    occasion: 'Airport Transfer',
    journey: 'One-Way Transfer',
    pax: 14,
    hours: 2,
    pickup: 'Leeds LS28 → Manchester Airport (MAN)'
  },
  'london-lhr': {
    tier: '24-Seat Executive Mini-Coach',
    occasion: 'Airport Transfer',
    journey: 'Return',
    pax: 20,
    hours: 8,
    pickup: 'West Yorkshire → Heathrow T5'
  },
  'wedding-duo': {
    tier: '16-Seat Pearl Wedding Minibus',
    occasion: 'Wedding Guest Shuttle',
    journey: 'Full Day Chauffeur',
    pax: 16,
    hours: 6,
    pickup: 'Yorkshire Manor Hotel Shuttle'
  },
  'ascot-vip': {
    tier: '12-Seat Jet-Class Lounge Minibus',
    occasion: 'Sporting / Concert Event',
    journey: 'Full Day Chauffeur',
    pax: 10,
    hours: 10,
    pickup: 'Leeds → Royal Ascot / Wembley VIP'
  }
};

const BLOG_POSTS = [
  {
    id: 'sprinter-vs-coach-airport',
    category: 'Airport Guides',
    date: 'December 2026',
    readTime: '4 min read',
    title: '16-Seat VIP Sprinter vs 24-Seat Mini-Coach: Choosing Your UK Airport Transfer',
    excerpt: 'How to match passenger count, oversized luggage, and terminal meet-and-greet logistics for Manchester, Heathrow, and Leeds Bradford.',
    image: 'public/images/fleet-minicoach.jpg',
    content: [
      'When coordinating group airport transfers across the UK, luggage volume matters just as much as passenger seating. A standard 16-seater minibus quickly runs out of cabin space if every traveller brings a large check-in case plus cabin roller.',
      'Our 16-Seat Mercedes-Benz Sprinter VIP Executive solves this with a dedicated deep rear luggage bay engineered for 16 full-size suitcases, keeping the passenger lounge completely uncluttered.',
      'For groups of 17 to 24 passengers—or ski and golf delegations carrying oversized equipment bags—our 24-Seat Executive Luxury Mini-Coach provides an extra-deep underfloor hold alongside reclining leather seats, USB-C ports, and 5G Wi-Fi.'
    ]
  },
  {
    id: 'wedding-dual-fleet-guide',
    category: 'Weddings',
    date: 'November 2026',
    readTime: '5 min read',
    title: 'Seamless Wedding Guest Shuttles with Our 16-Seat Pearl White Sprinter Fleet',
    excerpt: 'Why modern UK couples book coordinated pearl-white executive minibuses to eliminate venue parking stress.',
    image: 'public/images/fleet-minibus-white.jpg',
    content: [
      'Historic English country manors and city-centre hotels often have limited guest parking and tight ceremony schedules. Relying on scattered taxis risks late arrivals before the vows.',
      'Our Pearl White 16-Seat Mercedes-Benz Sprinter fleet delivers bridal parties and VIP family members in cohesive, showroom-grade elegance with complimentary wedding ribbons.',
      'Our uniformed chauffeurs coordinate timings directly with your wedding planner, running smooth hotel-to-venue shuttles before and after the reception.'
    ]
  },
  {
    id: 'corporate-roadshow-productivity',
    category: 'Corporate Travel',
    date: 'October 2026',
    readTime: '4 min read',
    title: 'Turning Motorway Transit into a Mobile Boardroom Across Yorkshire & London',
    excerpt: 'Inside our 12-Seat Jet-Class Boardroom Minibus: walnut conference tables, 5G Wi-Fi, 43" Smart TV & acoustic glazing.',
    image: 'public/images/fleet-minibus-blue.jpg',
    content: [
      'When senior executives travel between Leeds, Manchester, Birmingham, and London for multi-stop roadshows, losing four hours to fragmented train connections slows momentum.',
      'Our 12-Seat Jet-Class FBO Minibus brings the entire leadership team together in face-to-face quilted Nappa leather club seating with a central walnut conference table.',
      'With dual-SIM 5G Wi-Fi, 43-inch Smart display mirroring, a Nespresso bar, and whisper-quiet privacy glass, every mile becomes productive briefing time.'
    ]
  },
  {
    id: 'race-days-wembley-vip',
    category: 'Events',
    date: 'September 2026',
    readTime: '3 min read',
    title: 'Royal Ascot, York Races & Wembley VIP: Group Minibus Arrival Without Hassle',
    excerpt: 'Door-to-door chauffeur drop-offs in our 16-seat Event Sprinters & 33-seat touring coaches.',
    image: 'public/images/fleet-coach-33seat.jpg',
    content: [
      'Major UK sporting fixtures and race meetings bring heavy post-event traffic and long walks from general car parks.',
      'Booking a chauffeured 16-seater VIP Event Sprinter or 33-seat Grand Touring Coach guarantees designated VIP drop-off access, chilled onboard refreshments, and a dedicated driver waiting the moment you step out.'
    ]
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // Toast helper
  const toastBanner = document.getElementById('toast-banner');
  const toastMessage = document.getElementById('toast-message');
  let toastTimeout;
  const showToast = (msg) => {
    if (!toastBanner || !toastMessage) return;
    toastMessage.textContent = msg;
    toastBanner.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastBanner.classList.remove('show');
    }, 3000);
  };

  // 1. Scroll Progress Bar & Sticky Glass Navbar
  const header = document.getElementById('main-header');
  const scrollProgress = document.getElementById('scroll-progress');

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      scrollProgress.style.width = `${pct}%`;
    }

    if (!header) return;
    if (scrollTop > 30) {
      header.classList.add('shadow-md', 'bg-white');
      header.classList.remove('bg-white/95', 'shadow-sm');
    } else {
      header.classList.remove('shadow-md', 'bg-white');
      header.classList.add('bg-white/95', 'shadow-sm');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 2. Craftcombine.org Masked Word-by-Word Heading Reveal + Metallic Foil Highlight + Hero Parallax
  const splitHeadingWords = (el, baseDelay = 0, staggerMs = 70) => {
    if (!el || el.dataset.wordsSplit === 'done') return;
    const rawText = el.textContent.replace(/\s+/g, ' ').trim();
    if (!rawText) return;
    el.setAttribute('aria-label', rawText);
    el.classList.add('word-heading');

    const tokens = [];
    const collectNodes = (node, extraClass = '') => {
      node.childNodes.forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const words = child.textContent.split(/\s+/).filter(Boolean);
          words.forEach((w) => tokens.push({ word: w, cls: extraClass }));
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          if (child.tagName === 'BR') {
            tokens.push({ br: true });
          } else {
            let cls = extraClass;
            const cName = child.className || '';
            if (typeof cName === 'string') {
              if (cName.includes('#00ace5')) cls = `${cls} text-cyan-foil`.trim();
              else if (cName.includes('#fabc3f')) cls = `${cls} text-gold-foil`.trim();
            }
            collectNodes(child, cls);
          }
        }
      });
    };

    collectNodes(el);
    el.innerHTML = '';

    let wordIdx = 0;
    tokens.forEach((t, i) => {
      if (t.br) {
        el.appendChild(document.createElement('br'));
        return;
      }
      const mask = document.createElement('span');
      mask.setAttribute('aria-hidden', 'true');
      mask.className = 'word-mask';

      const inner = document.createElement('span');
      inner.className = `word-inner ${t.cls}`.trim();
      inner.style.transitionDelay = `${baseDelay + wordIdx * staggerMs}ms`;
      inner.textContent = t.word;

      mask.appendChild(inner);
      el.appendChild(mask);
      if (i < tokens.length - 1 && !tokens[i + 1]?.br) {
        el.appendChild(document.createTextNode(' '));
      }
      wordIdx++;
    });
    el.dataset.wordsSplit = 'done';
  };

  const retriggerHeadingWords = (el, newText, staggerMs = 65) => {
    if (!el) return;
    delete el.dataset.wordsSplit;
    el.classList.remove('is-revealed');
    el.textContent = newText;
    splitHeadingWords(el, 0, staggerMs);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-revealed')));
  };

  // Apply to hero h1 immediately on mount (stagger: 80ms like craftcombine.org)
  const heroSection = document.querySelector('section');
  const heroH1 = heroSection?.querySelector('h1');
  if (heroH1) {
    splitHeadingWords(heroH1, 180, 80);
    requestAnimationFrame(() => requestAnimationFrame(() => heroH1.classList.add('is-revealed')));
  }

  // Hero sibling fade-up choreography + Desktop scroll parallax (y: 0 -> -18%, opacity: 1 -> 0)
  if (heroSection) {
    const heroTargets = heroSection.querySelectorAll('.glass-panel, p, .btn-shine, a[href^="#"], a[href$=".html"]');
    heroTargets.forEach((el, idx) => {
      if (!el.closest('.glass-panel') || el.classList.contains('glass-panel')) {
        el.classList.add('hero-enter');
        el.style.animationDelay = `${Math.min(260 + idx * 90, 850)}ms`;
      }
    });

    const heroContentCol = heroSection.querySelector('.lg\\:col-span-7') || heroSection.querySelector('.relative.z-10');
    if (heroContentCol) {
      const applyHeroParallax = () => {
        if (window.innerWidth < 1024) {
          heroContentCol.style.transform = '';
          heroContentCol.style.opacity = '';
          return;
        }
        const rect = heroSection.getBoundingClientRect();
        const total = Math.max(1, heroSection.offsetHeight);
        const progress = Math.min(1, Math.max(0, -rect.top / total));
        const yPct = -18 * progress;
        const opacity = Math.max(0, 1 - progress / 0.65);
        heroContentCol.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0)`;
        heroContentCol.style.opacity = opacity.toFixed(3);
      };
      window.addEventListener('scroll', applyHeroParallax, { passive: true });
    }
  }

  // Apply to section h2s and footer callout h3 (stagger: 70ms on scroll inView)
  const displayHeadings = document.querySelectorAll('section:not(:first-of-type) h2, footer h3');
  displayHeadings.forEach((h) => splitHeadingWords(h, 0, 70));

  // Pointer 3D Tilt + Radial Cyan Spotlight on Luxury Cards
  const bindCardTilt = () => {
    const cards = document.querySelectorAll('.luxury-card');
    cards.forEach((card) => {
      if (card.dataset.tiltBound === '1') return;
      card.dataset.tiltBound = '1';

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
        const rotX = ((y / rect.height) - 0.5) * -5;
        const rotY = ((x / rect.width) - 0.5) * 5;
        card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  };
  bindCardTilt();

  const reveals = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('[data-count-target]');

  const animateCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-count-target'));
    const decimals = parseInt(el.getAttribute('data-count-decimals') || '0', 10);
    const suffix = el.getAttribute('data-count-suffix') || '';
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = (target * eased).toFixed(decimals);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => revealObs.observe(el));

    const headingObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            headingObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    displayHeadings.forEach((h) => headingObs.observe(h));

    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((el) => counterObs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
    displayHeadings.forEach((h) => h.classList.add('is-revealed'));
    counters.forEach((el) => animateCounter(el));
  }

  // 3. Mobile Drawer
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const closeMobileBtn = document.getElementById('close-mobile-btn');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const toggleMobileMenu = (open) => {
    if (!mobileDrawer) return;
    if (open) {
      mobileDrawer.classList.remove('hidden');
      requestAnimationFrame(() => mobileDrawer.classList.add('active'));
      document.body.style.overflow = 'hidden';
    } else {
      mobileDrawer.classList.remove('active');
      setTimeout(() => {
        mobileDrawer.classList.add('hidden');
        document.body.style.overflow = '';
      }, 250);
    }
  };

  mobileMenuBtn?.addEventListener('click', () => toggleMobileMenu(true));
  closeMobileBtn?.addEventListener('click', () => toggleMobileMenu(false));
  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) toggleMobileMenu(false);
  });
  mobileLinks.forEach((link) => link.addEventListener('click', () => toggleMobileMenu(false)));

  // 4. Live Quote Estimator + Route Presets + Per-Person Cost Split
  const quoteTier = document.getElementById('quote-tier');
  const quoteOccasion = document.getElementById('quote-occasion');
  const quoteJourney = document.getElementById('quote-journey');
  const quotePax = document.getElementById('quote-pax');
  const quotePaxValue = document.getElementById('quote-pax-value');
  const quoteHours = document.getElementById('quote-hours');
  const quoteHoursValue = document.getElementById('quote-hours-value');
  const quotePickup = document.getElementById('quote-pickup');
  const quoteEstimatePrice = document.getElementById('quote-estimate-price');
  const quotePerPerson = document.getElementById('quote-per-person');
  const quoteEstimateSub = document.getElementById('quote-estimate-sub');
  const quoteHourlyBadge = document.getElementById('quote-hourly-badge');
  const quickQuoteForm = document.getElementById('quick-quote-form');
  const presetBtns = document.querySelectorAll('[data-route-preset]');

  const TIER_BASE = {
    '8-Seat Executive Sprinter Minibus': { base: 120, hourly: 80 },
    '12-Seat Jet-Class Lounge Minibus': { base: 185, hourly: 110 },
    '14-Seat Titanium Executive Minibus': { base: 195, hourly: 115 },
    '16-Seat VIP Sprinter Minibus': { base: 145, hourly: 95 },
    '16-Seat Pearl Wedding Minibus': { base: 165, hourly: 105 },
    '24-Seat Executive Mini-Coach': { base: 220, hourly: 135 },
    '28-Seat Dual-Tone Luxury Bus': { base: 250, hourly: 150 },
    '33-Seat Grand Touring Coach': { base: 280, hourly: 165 },
    '49-Seat Flagship Touring Coach': { base: 360, hourly: 210 }
  };

  const OCCASION_MULT = {
    'Airport Transfer': 1.0,
    'Corporate Roadshow': 1.05,
    'Wedding Guest Shuttle': 1.1,
    'Sporting / Concert Event': 1.1,
    'Prom / Celebration': 1.15,
    'UK Day Tour': 1.0
  };

  let currentDisplayedFare = 298;
  let fareAnimFrame;

  const calculateEstimate = () => {
    if (!quoteTier || !quotePax || !quoteHours) return;
    const tierKey = quoteTier.value;
    const tierInfo = TIER_BASE[tierKey] || TIER_BASE['16-Seat VIP Sprinter Minibus'];
    const pax = parseInt(quotePax.value, 10);
    const hours = parseInt(quoteHours.value, 10);
    const journey = quoteJourney ? quoteJourney.value : 'Return';
    const occMult = OCCASION_MULT[quoteOccasion?.value] || 1.0;

    quotePaxValue.textContent = `${pax} ${pax === 1 ? 'Guest' : 'Guests'}`;
    quoteHoursValue.textContent = `${hours} ${hours === 1 ? 'Hr' : 'Hrs'}`;

    const journeyFactor = journey === 'One-Way Transfer' ? 0.85 : journey === 'Full Day Chauffeur' ? 1.25 : 1.0;
    const rawEstimate = Math.round((tierInfo.base + Math.max(0, hours - 1) * (tierInfo.hourly * 0.72)) * occMult * journeyFactor);
    const perHead = (rawEstimate / Math.max(1, pax)).toFixed(2);

    // Smooth numerical roll-up animation
    const startVal = currentDisplayedFare;
    const startTime = performance.now();
    cancelAnimationFrame(fareAnimFrame);
    const tickFare = (now) => {
      const p = Math.min((now - startTime) / 360, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(startVal + (rawEstimate - startVal) * eased);
      quoteEstimatePrice.textContent = `£${val}`;
      if (p < 1) {
        fareAnimFrame = requestAnimationFrame(tickFare);
      } else {
        currentDisplayedFare = rawEstimate;
      }
    };
    fareAnimFrame = requestAnimationFrame(tickFare);

    if (quotePerPerson) quotePerPerson.textContent = `£${perHead} per person`;
    quoteHourlyBadge.textContent = `From £${tierInfo.hourly}/hr`;
    quoteEstimateSub.textContent = `${tierKey} · ${pax} guests · ${hours} hrs`;
  };

  [quoteTier, quoteOccasion, quoteJourney, quotePax, quoteHours].forEach((el) => {
    el?.addEventListener('input', calculateEstimate);
    el?.addEventListener('change', calculateEstimate);
  });
  calculateEstimate();

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-route-preset');
      const preset = ROUTE_PRESETS[key];
      if (!preset) return;

      presetBtns.forEach((b) => b.classList.remove('border-[#00ace5]', 'bg-[#00ace5]/20', 'text-white'));
      btn.classList.add('border-[#00ace5]', 'bg-[#00ace5]/20', 'text-white');

      if (quoteTier) quoteTier.value = preset.tier;
      if (quoteOccasion) quoteOccasion.value = preset.occasion;
      if (quoteJourney) quoteJourney.value = preset.journey;
      if (quotePax) quotePax.value = preset.pax;
      if (quoteHours) quoteHours.value = preset.hours;
      const parts = preset.pickup.split('→').map((s) => s.trim());
      if (quotePickup) quotePickup.value = parts[0] || preset.pickup;
      const dropEl = document.getElementById('quote-dropoff');
      if (dropEl) dropEl.value = parts[1] || '';

      calculateEstimate();
      showToast(`Route preset applied: ${preset.pickup}`);
    });
  });

  quickQuoteForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const pickup = quotePickup?.value || 'Leeds / West Yorkshire';
    const dropoff = document.getElementById('quote-dropoff')?.value || '';
    const date = document.getElementById('quote-date')?.value || '';
    const time = document.getElementById('quote-time')?.value || '';
    const name = document.getElementById('quote-name')?.value || '';
    const phone = document.getElementById('quote-phone')?.value || '';

    openBookingModal({
      vehicle: quoteTier.value,
      occasion: quoteOccasion.value,
      passengers: quotePax.value,
      pickup: dropoff ? `${pickup} → ${dropoff}${time ? ' at ' + time : ''}` : pickup,
      date,
      name,
      phone,
      estimate: `${quoteEstimatePrice.textContent} (${quotePerPerson?.textContent || ''})`
    });
  });

  // 5. Interactive Capacity & Seating Switcher
  const capBtns = document.querySelectorAll('[data-capacity-key]');
  const capImg = document.getElementById('cap-img');
  const capTitle = document.getElementById('cap-title');
  const capSubtitle = document.getElementById('cap-subtitle');
  const capSeats = document.getElementById('cap-seats');
  const capLuggage = document.getElementById('cap-luggage');
  const capRate = document.getElementById('cap-rate');
  const capDayRate = document.getElementById('cap-day-rate');
  const capHighlights = document.getElementById('cap-highlights');
  const capBookBtn = document.getElementById('cap-book-btn');

  const renderCapacity = (key) => {
    const cfg = CAPACITY_CONFIGS[key];
    if (!cfg || !capImg) return;

    capImg.style.opacity = '0.35';
    setTimeout(() => {
      capImg.src = cfg.image;
      capTitle.textContent = cfg.title;
      capSubtitle.textContent = cfg.subtitle;
      capSeats.textContent = cfg.seats;
      capLuggage.textContent = cfg.luggage;
      capRate.textContent = cfg.rate;
      capDayRate.textContent = cfg.dayRate;
      capHighlights.innerHTML = cfg.highlights
        .map(
          (h) => `
          <div class="flex items-center gap-2.5 text-sm text-slate-700">
            <span class="h-1.5 w-1.5 rounded-full bg-[#00ace5]"></span>
            <span>${h}</span>
          </div>`
        )
        .join('');
      capBookBtn.setAttribute('data-book-vehicle', cfg.vehicleName);
      capImg.style.opacity = '1';
    }, 120);
  };

  const updateCapacityStates = (activeIdx) => {
    const arr = Array.from(capBtns);
    if (!arr.length) return;
    const nextIdx = (activeIdx + 1) % arr.length;

    arr.forEach((b, idx) => {
      b.classList.remove(
        'bg-[#192026]', 'text-white', 'border-[#00ace5]', 'shadow-lg',
        'cap-active-glow', 'cap-next-glow'
      );
      b.classList.add('bg-white', 'text-[#1e201e]', 'border-[#ecf2ff]');
      const topSpan = b.querySelector('span:first-child');
      if (topSpan) {
        topSpan.classList.remove('text-[#00ace5]');
        topSpan.classList.add('text-slate-400');
      }

      if (idx === activeIdx) {
        b.classList.add('bg-[#192026]', 'text-white', 'border-[#00ace5]', 'shadow-lg', 'cap-active-glow');
        b.classList.remove('bg-white', 'text-[#1e201e]', 'border-[#ecf2ff]');
        if (topSpan) {
          topSpan.classList.add('text-[#00ace5]');
          topSpan.classList.remove('text-slate-400');
        }
      } else if (idx === nextIdx) {
        b.classList.add('cap-next-glow');
      }
    });
  };

  // Highlight initial active capacity & animate the next one on load
  const initialCapIdx = Math.max(
    0,
    Array.from(capBtns).findIndex((b) => b.classList.contains('bg-[#192026]'))
  );
  updateCapacityStates(initialCapIdx);

  capBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-capacity-key');
      updateCapacityStates(idx);
      renderCapacity(key);
    });
  });

  // 6. Architectural 8/4 Cabin Studio (Tabs + Split-Compare Slider + LED Mood + Feature Console)
  const cabinTabs = document.querySelectorAll('[data-cabin-tab]');
  const cabinImg = document.getElementById('cabin-showcase-img');
  const cabinTag = document.getElementById('cabin-showcase-tag');
  const cabinTitle = document.getElementById('cabin-showcase-title');
  const cabinDesc = document.getElementById('cabin-showcase-desc');
  const cabinList = document.getElementById('cabin-showcase-list');
  const cabinSplitOverlay = document.getElementById('cabin-split-overlay');
  const cabinSplitRange = document.getElementById('cabin-split-range');
  const cabinSplitRightImg = document.getElementById('cabin-split-right-img');
  const cabinSplitDivider = document.getElementById('cabin-split-divider');
  const cabinSingleChrome = document.getElementById('cabin-single-chrome');
  const cabinMoodOverlay = document.getElementById('cabin-mood-overlay');
  const cabinMoodBtns = document.querySelectorAll('[data-cabin-mood]');

  const MOOD_STYLES = {
    cyan: 'pointer-events-none absolute inset-0 bg-[#00ace5]/[0.08] mix-blend-screen transition-all duration-500',
    warm: 'pointer-events-none absolute inset-0 bg-[#fabc3f]/[0.12] mix-blend-soft-light transition-all duration-500',
    stealth: 'pointer-events-none absolute inset-0 bg-[#0a0f11]/35 transition-all duration-500'
  };

  cabinMoodBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mood = btn.getAttribute('data-cabin-mood') || 'cyan';
      cabinMoodBtns.forEach((b) => {
        b.classList.remove('border-[#00ace5]', 'bg-[#00ace5]/15', 'text-white', 'font-bold');
        b.classList.add('border-white/10', 'bg-white/[0.03]', 'text-slate-300', 'font-semibold');
      });
      btn.classList.add('border-[#00ace5]', 'bg-[#00ace5]/15', 'text-white', 'font-bold');
      btn.classList.remove('border-white/10', 'bg-white/[0.03]', 'text-slate-300', 'font-semibold');
      if (cabinMoodOverlay && MOOD_STYLES[mood]) {
        cabinMoodOverlay.className = MOOD_STYLES[mood];
      }
    });
  });

  cabinSplitRange?.addEventListener('input', (e) => {
    const val = e.target.value;
    if (cabinSplitRightImg) cabinSplitRightImg.style.clipPath = `inset(0 0 0 ${val}%)`;
    if (cabinSplitDivider) cabinSplitDivider.style.left = `${val}%`;
  });

  const bindFeatureRows = () => {
    const rows = cabinList?.querySelectorAll('[data-cabin-feature]') || [];
    rows.forEach((row) => {
      row.addEventListener('click', () => {
        rows.forEach((r) => {
          r.className = 'w-full flex-1 rounded-2xl border border-white/10 bg-[#161d21]/90 p-4 text-left transition hover:border-white/25';
          const lbl = r.querySelector('span');
          if (lbl) lbl.className = 'text-[10px] font-bold uppercase tracking-widest text-slate-400';
        });
        row.className = 'w-full flex-1 rounded-2xl border border-[#00ace5]/45 bg-[#00ace5]/12 p-4 text-left transition';
        const activeLbl = row.querySelector('span');
        if (activeLbl) activeLbl.className = 'text-[10px] font-bold uppercase tracking-widest text-[#00ace5]';
      });
    });
  };
  bindFeatureRows();

  const renderConsoleRows = (cards) => {
    if (!cabinList || !Array.isArray(cards)) return;
    cabinList.innerHTML = cards.slice(0, 3)
      .map(
        (card, i) => `
      <button type="button" data-cabin-feature="${i}" class="w-full flex-1 rounded-2xl border ${i === 0 ? 'border-[#00ace5]/45 bg-[#00ace5]/12' : 'border-white/10 bg-[#161d21]/90 hover:border-white/25'} p-4 text-left transition">
        <span class="text-[10px] font-bold uppercase tracking-widest ${i === 0 ? 'text-[#00ace5]' : 'text-slate-400'}">${card.label}</span>
        <p class="mt-1 text-xs font-bold text-white">${card.title}</p>
        <p class="mt-1 text-[11px] leading-relaxed ${i === 0 ? 'text-slate-300' : 'text-slate-400'}">${card.text}</p>
      </button>`
      )
      .join('');
    bindFeatureRows();
  };

  cabinTabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-cabin-tab');

      cabinTabs.forEach((b) => {
        b.classList.remove('bg-[#00ace5]', 'text-white', 'shadow-lg', 'shadow-[#00ace5]/25', 'font-bold');
        b.classList.add('text-slate-300', 'font-semibold');
      });
      btn.classList.add('bg-[#00ace5]', 'text-white', 'shadow-lg', 'shadow-[#00ace5]/25', 'font-bold');
      btn.classList.remove('text-slate-300', 'font-semibold');

      if (key === 'compare') {
        if (cabinImg) cabinImg.src = CABIN_SHOWCASE.minibus.image;
        cabinSplitOverlay?.classList.remove('hidden');
        cabinSplitRange?.classList.remove('hidden');
        cabinSingleChrome?.classList.add('hidden');
        if (cabinDesc) cabinDesc.textContent = 'Drag the slider across the frame to compare our 16-Seat Executive Minibus against our 28-Seat Touring Mini-Coach.';
        return;
      }

      const data = CABIN_SHOWCASE[key];
      if (!data) return;

      cabinSplitOverlay?.classList.add('hidden');
      cabinSplitRange?.classList.add('hidden');
      cabinSingleChrome?.classList.remove('hidden');

      cabinImg.style.opacity = '0.35';
      setTimeout(() => {
        cabinImg.src = data.image;
        cabinTag.textContent = data.tag;
        retriggerHeadingWords(cabinTitle, data.title, 65);
        cabinDesc.textContent = data.description;
        const specLabelEl = document.getElementById('cabin-spec-label');
        const specSeatsEl = document.getElementById('cabin-spec-seats');
        const specSeatsDescEl = document.getElementById('cabin-spec-seats-desc');
        const specBagsEl = document.getElementById('cabin-spec-bags');
        const specBagsDescEl = document.getElementById('cabin-spec-bags-desc');
        const bookBtnEl = document.getElementById('cabin-book-btn');
        if (specLabelEl && data.specLabel) specLabelEl.textContent = data.specLabel;
        if (specSeatsEl && data.seatsHtml) specSeatsEl.innerHTML = data.seatsHtml;
        if (specSeatsDescEl && data.seatsDesc) specSeatsDescEl.textContent = data.seatsDesc;
        if (specBagsEl && data.bags) specBagsEl.textContent = data.bags;
        if (specBagsDescEl && data.bagsDesc) specBagsDescEl.textContent = data.bagsDesc;
        if (bookBtnEl && data.cta) {
          bookBtnEl.textContent = data.cta;
          if (data.vehicleName) bookBtnEl.setAttribute('data-open-booking', data.vehicleName);
        }
        renderConsoleRows(data.cards);
        cabinImg.style.opacity = '1';
      }, 150);
    });
  });

  // 7. Fleet Cards, Filter & Side-by-Side Compare Tray
  const fleetGrid = document.getElementById('fleet-grid');
  const fleetSearch = document.getElementById('fleet-search');
  const fleetFilterBtns = document.querySelectorAll('[data-fleet-filter]');
  const fleetEmptyState = document.getElementById('fleet-empty-state');
  const compareTray = document.getElementById('compare-tray');
  const compareTrayList = document.getElementById('compare-tray-list');
  const openCompareBtn = document.getElementById('open-compare-modal');
  const clearCompareBtn = document.getElementById('clear-compare-btn');
  let activeFilter = 'all';
  let compareIds = [];

  const updateCompareTray = () => {
    if (!compareTray || !compareTrayList) return;
    if (compareIds.length === 0) {
      compareTray.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
      return;
    }

    compareTray.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
    const selected = compareIds.map((id) => FLEET_DATA.find((v) => v.id === id)).filter(Boolean);
    compareTrayList.innerHTML = selected
      .map(
        (v) => `
        <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white">
          ${v.name.split(' ').slice(0, 3).join(' ')}
          <button type="button" data-toggle-compare="${v.id}" class="text-slate-400 hover:text-white">×</button>
        </span>`
      )
      .join('');
    if (openCompareBtn) {
      openCompareBtn.disabled = selected.length < 2;
      openCompareBtn.textContent = selected.length < 2 ? 'Select 1 more to Compare' : `Compare (${selected.length})`;
    }
  };

  const renderFleet = () => {
    if (!fleetGrid) return;
    const q = (fleetSearch?.value || '').trim().toLowerCase();

    const filtered = FLEET_DATA.filter((item) => {
      const matchesCat = activeFilter === 'all' || item.category === activeFilter;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.seats.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.specs.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });

    if (filtered.length === 0) {
      fleetGrid.innerHTML = '';
      fleetEmptyState?.classList.remove('hidden');
      return;
    }

    fleetEmptyState?.classList.add('hidden');
    fleetGrid.innerHTML = filtered
      .map((v, idx) => {
        const isCompared = compareIds.includes(v.id);
        return `
      <article style="animation-delay: ${Math.min(idx * 75, 450)}ms" class="card-cascade luxury-card group flex flex-col overflow-hidden rounded-[22px] border border-[#ecf2ff] bg-white shadow-sm">
        <div class="relative aspect-[16/10] overflow-hidden bg-[#131a1b]">
          <img
            src="${v.image}"
            alt="${v.name}"
            loading="lazy"
            class="card-zoom-img h-full w-full object-cover"
          />
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20"></div>

          <span class="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-md border border-white/15">
            ${v.seats}
          </span>
          <span class="font-display-tech absolute right-4 top-4 rounded-full bg-[#00ace5] px-3.5 py-1 text-[11px] font-bold tracking-wide text-white shadow-lg shadow-[#00ace5]/30">
            £${v.hourlyRate}/hr
          </span>

          <button
            type="button"
            data-toggle-compare="${v.id}"
            class="absolute bottom-3.5 right-4 rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md transition ${
              isCompared
                ? 'bg-[#00ace5] text-white border border-[#00ace5]'
                : 'bg-black/55 text-slate-200 border border-white/20 hover:border-[#00ace5] hover:text-white'
            }"
          >
            ${isCompared ? '✓ Comparing' : '+ Compare'}
          </button>
        </div>

        <div class="flex flex-1 flex-col p-6">
          <div class="flex items-center justify-between text-[11px] font-semibold uppercase tracking-widest">
            <span class="text-[#00ace5]">${v.categoryLabel}</span>
            <span class="text-slate-400">Day £${v.dayRate}</span>
          </div>

          <h3 class="font-serif-luxury mt-2 text-2xl font-bold leading-snug text-[#1e201e] transition-colors group-hover:text-[#00ace5]">
            ${v.name}
          </h3>

          <p class="mt-2 text-sm leading-relaxed text-slate-500">
            ${v.tagline}
          </p>

          <div class="mt-5 flex items-center justify-between border-y border-[#ecf2ff] py-3 text-[11px] font-medium text-slate-600">
            <span>${v.specs[0]}</span>
            <span class="text-slate-300">•</span>
            <span>${v.specs[1]}</span>
            <span class="text-slate-300">•</span>
            <span>${v.luggage}</span>
          </div>

          <div class="mt-5 flex items-center gap-3">
            <button
              type="button"
              data-view-vehicle="${v.id}"
              class="flex-1 rounded-full border border-[#ecf2ff] bg-[#f8faff] py-2.5 text-xs font-semibold text-[#1e201e] transition hover:border-[#00ace5] hover:text-[#00ace5]"
            >
              Inspect Specs
            </button>
            <button
              type="button"
              data-book-vehicle="${v.name}"
              class="btn-shine flex-1 rounded-full bg-[#1e201e] py-2.5 text-xs font-semibold text-white transition hover:bg-[#00ace5]"
            >
              Reserve
            </button>
          </div>
        </div>
      </article>`;
      })
      .join('');
    bindCardTilt();
  };

  fleetFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-fleet-filter') || 'all';
      fleetFilterBtns.forEach((b) => {
        b.classList.remove('bg-[#00ace5]', 'text-white', 'shadow-md', 'shadow-[#00ace5]/25', 'border-[#00ace5]');
        b.classList.add('bg-white', 'text-[#1e201e]', 'border-[#ecf2ff]');
      });
      btn.classList.add('bg-[#00ace5]', 'text-white', 'shadow-md', 'shadow-[#00ace5]/25', 'border-[#00ace5]');
      btn.classList.remove('bg-white', 'text-[#1e201e]', 'border-[#ecf2ff]');
      renderFleet();
    });
  });

  fleetSearch?.addEventListener('input', renderFleet);
  document.getElementById('reset-fleet-btn')?.addEventListener('click', () => {
    if (fleetSearch) fleetSearch.value = '';
    activeFilter = 'all';
    fleetFilterBtns[0]?.click();
  });

  clearCompareBtn?.addEventListener('click', () => {
    compareIds = [];
    updateCompareTray();
    renderFleet();
  });

  renderFleet();

  // 8. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    trigger?.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      faqItems.forEach((i) => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // 9. Modals (Spec, Compare & Booking)
  const specModal = document.getElementById('vehicle-spec-modal');
  const closeSpecModal = document.getElementById('close-spec-modal');
  const compareModal = document.getElementById('compare-modal');
  const closeCompareModal = document.getElementById('close-compare-modal');
  const bookingModal = document.getElementById('booking-modal');
  const closeBookingModalBtn = document.getElementById('close-booking-modal');
  const bookingForm = document.getElementById('booking-modal-form');
  const bookingSuccess = document.getElementById('booking-success-box');

  const openModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.classList.remove('hidden');
    requestAnimationFrame(() => modalEl.classList.add('active'));
    document.body.style.overflow = 'hidden';
  };

  const closeModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.classList.remove('active');
    setTimeout(() => {
      modalEl.classList.add('hidden');
      document.body.style.overflow = '';
    }, 250);
  };

  openCompareBtn?.addEventListener('click', () => {
    const body = document.getElementById('compare-modal-body');
    if (!body || compareIds.length < 2) return;
    const items = compareIds.map((id) => FLEET_DATA.find((v) => v.id === id)).filter(Boolean);

    body.innerHTML = items
      .map(
        (v) => `
      <div class="flex flex-col justify-between rounded-2xl border border-[#ecf2ff] bg-[#f8faff] p-5">
        <div>
          <img src="${v.image}" alt="${v.name}" class="aspect-[16/10] w-full rounded-xl object-cover" />
          <span class="mt-4 block text-[11px] font-bold uppercase tracking-wider text-[#00ace5]">${v.categoryLabel}</span>
          <h4 class="font-serif-luxury mt-1 text-2xl font-bold text-[#1e201e]">${v.name}</h4>
          <dl class="mt-4 space-y-2.5 border-t border-[#ecf2ff] pt-4 text-xs">
            <div class="flex justify-between"><dt class="text-slate-500">Seating</dt><dd class="font-bold text-[#1e201e]">${v.seats}</dd></div>
            <div class="flex justify-between"><dt class="text-slate-500">Luggage</dt><dd class="font-bold text-[#1e201e]">${v.luggage}</dd></div>
            <div class="flex justify-between"><dt class="text-slate-500">Hourly Rate</dt><dd class="font-display-tech font-bold text-[#00ace5]">£${v.hourlyRate}/hr</dd></div>
            <div class="flex justify-between"><dt class="text-slate-500">Day Rate</dt><dd class="font-bold text-[#1e201e]">£${v.dayRate}</dd></div>
            <div class="flex justify-between"><dt class="text-slate-500">Connectivity</dt><dd class="font-medium text-[#1e201e]">${v.wifi}</dd></div>
            <div class="flex justify-between"><dt class="text-slate-500">Tables</dt><dd class="font-medium text-[#1e201e]">${v.tables}</dd></div>
            <div class="flex justify-between"><dt class="text-slate-500">Refreshments</dt><dd class="font-medium text-[#1e201e]">${v.refreshments}</dd></div>
          </dl>
        </div>
        <button type="button" data-book-vehicle="${v.name}" class="mt-5 w-full rounded-full bg-[#00ace5] py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#009ad2]">
          Book This Vehicle
        </button>
      </div>`
      )
      .join('');
    openModal(compareModal);
  });

  const openSpecModal = (vehicleId) => {
    const v = FLEET_DATA.find((item) => item.id === vehicleId);
    if (!v || !specModal) return;

    document.getElementById('spec-modal-img').src = v.image;
    document.getElementById('spec-modal-category').textContent = `${v.categoryLabel} · ${v.seats} · ${v.luggage}`;
    document.getElementById('spec-modal-title').textContent = v.name;
    document.getElementById('spec-modal-rate').textContent = `From £${v.hourlyRate}/hr · £${v.dayRate}/day`;
    document.getElementById('spec-modal-desc').textContent = v.tagline;
    document.getElementById('spec-modal-features').innerHTML = v.features
      .map(
        (feat) => `
      <li class="flex items-start gap-2.5 text-sm text-slate-600">
        <span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ebf4f6] text-[#00ace5]">
          <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <span>${feat}</span>
      </li>`
      )
      .join('');

    const bookBtn = document.getElementById('spec-modal-book-btn');
    bookBtn.onclick = () => {
      closeModal(specModal);
      openBookingModal({ vehicle: v.name });
    };

    openModal(specModal);
  };

  // Multi-Step Booking Modal Helper
  let currentBookingStep = 1;

  const VEHICLE_LIMITS = {
    '8-Seat Executive Sprinter Minibus': { maxPax: 8, maxBags: 10 },
    '12-Seat Jet-Class FBO Minibus': { maxPax: 12, maxBags: 15 },
    '14-Seat Titanium Executive Minibus': { maxPax: 14, maxBags: 18 },
    'Mercedes-Benz Sprinter VIP Executive': { maxPax: 16, maxBags: 20 },
    '24-Seat Executive Luxury Mini-Coach': { maxPax: 24, maxBags: 28 },
    '28-Seat Dual-Tone Luxury Touring Bus': { maxPax: 28, maxBags: 32 },
    '33-Seat Grand Touring Luxury Coach': { maxPax: 33, maxBags: 38 }
  };

  const applyVehicleLimits = () => {
    const vehSel = document.getElementById('modal-vehicle');
    const paxInput = document.getElementById('modal-passengers');
    const bagInput = document.getElementById('modal-luggage');
    const paxHint = document.getElementById('modal-pax-max-hint');
    const bagHint = document.getElementById('modal-bag-max-hint');
    const lim = VEHICLE_LIMITS[vehSel?.value] || { maxPax: 16, maxBags: 20 };

    if (paxInput) {
      paxInput.max = String(lim.maxPax);
      const val = Number(paxInput.value || 1);
      if (val > lim.maxPax) paxInput.value = String(lim.maxPax);
      if (val < 1) paxInput.value = '1';
    }
    if (bagInput) {
      bagInput.max = String(lim.maxBags);
      const val = Number(bagInput.value || 0);
      if (val > lim.maxBags) bagInput.value = String(lim.maxBags);
      if (val < 0) bagInput.value = '0';
    }
    if (paxHint) paxHint.textContent = `Max ${lim.maxPax}`;
    if (bagHint) bagHint.textContent = `Max ${lim.maxBags}`;
  };

  const toggleReturnFields = (tripType) => {
    const wrap = document.getElementById('return-trip-fields');
    if (!wrap) return;
    if (tripType === 'Return Trip') wrap.classList.remove('hidden');
    else wrap.classList.add('hidden');
  };

  const setBookingStep = (step) => {
    currentBookingStep = Math.min(3, Math.max(1, step));
    applyVehicleLimits();
    const stepPanels = bookingForm?.querySelectorAll('[data-booking-step]') || [];
    const indicators = document.querySelectorAll('[data-step-indicator]');
    const progressFill = document.getElementById('booking-progress-fill');

    stepPanels.forEach((panel) => {
      const s = Number(panel.getAttribute('data-booking-step'));
      panel.classList.toggle('is-active', s === currentBookingStep);
    });

    indicators.forEach((ind) => {
      const s = Number(ind.getAttribute('data-step-indicator'));
      ind.classList.remove('is-active', 'is-done');
      if (s === currentBookingStep) ind.classList.add('is-active');
      else if (s < currentBookingStep) ind.classList.add('is-done');
    });

    if (progressFill) {
      progressFill.style.width = `${((currentBookingStep - 1) / 2) * 100}%`;
    }

    if (currentBookingStep === 3) {
      const veh = document.getElementById('modal-vehicle')?.value || 'Executive Minibus';
      const pickup = document.getElementById('modal-pickup')?.value?.trim() || 'To be confirmed';
      const dropoff = document.getElementById('modal-dropoff')?.value?.trim() || '';
      const date = document.getElementById('modal-date')?.value || 'Flexible date';
      const time = document.getElementById('modal-time')?.value || '';
      const pax = document.getElementById('modal-passengers')?.value || '16';
      const bags = document.getElementById('modal-luggage')?.value || '16';
      const trip = document.getElementById('modal-trip-type')?.value || 'One-Way';
      const retDate = document.getElementById('modal-return-date')?.value || '';
      const retTime = document.getElementById('modal-return-time')?.value || '';
      const retPickup = document.getElementById('modal-return-pickup')?.value?.trim() || '';

      const sumVeh = document.getElementById('summary-vehicle');
      const sumRoute = document.getElementById('summary-route');
      const sumMeta = document.getElementById('summary-meta');
      if (sumVeh) sumVeh.textContent = veh;
      if (sumRoute) sumRoute.textContent = dropoff ? `${pickup} → ${dropoff}` : pickup;
      let metaText = `${date}${time ? ' at ' + time : ''} · ${pax} pax · ${bags} bags · ${trip}`;
      if (trip === 'Return Trip' && (retDate || retPickup)) {
        metaText += ` | Return: ${retDate || 'TBC'}${retTime ? ' ' + retTime : ''}${retPickup ? ' from ' + retPickup : ''}`;
      }
      if (sumMeta) sumMeta.textContent = metaText;
    }

    const errBox = document.getElementById('booking-step-error');
    if (errBox) errBox.classList.add('hidden');
  };

  document.getElementById('modal-vehicle')?.addEventListener('change', applyVehicleLimits);

  ['modal-passengers', 'modal-luggage'].forEach((id) => {
    const el = document.getElementById(id);
    el?.addEventListener('input', applyVehicleLimits);
    el?.addEventListener('change', applyVehicleLimits);
  });

  const openBookingModal = (prefill = {}) => {
    if (!bookingModal) return;
    closeModal(compareModal);
    bookingForm?.classList.remove('hidden');
    bookingSuccess?.classList.add('hidden');
    document.getElementById('booking-stepper')?.classList.remove('hidden');

    const nameInput = document.getElementById('modal-name');
    const phoneInput = bookingForm?.querySelector('input[type="tel"]');
    const vehicleInput = document.getElementById('modal-vehicle');
    const occasionInput = document.getElementById('modal-occasion');
    const paxInput = document.getElementById('modal-passengers');
    const pickupInput = document.getElementById('modal-pickup');
    const dateInput = document.getElementById('modal-date');
    const estimatePill = document.getElementById('modal-estimate-pill');

    if (nameInput && prefill.name) nameInput.value = prefill.name;
    if (phoneInput && prefill.phone) phoneInput.value = prefill.phone;
    if (vehicleInput && prefill.vehicle) {
      const hasOpt = Array.from(vehicleInput.options || []).some((o) => o.value === prefill.vehicle);
      if (hasOpt) vehicleInput.value = prefill.vehicle;
    }
    if (occasionInput && prefill.occasion) {
      const hasOcc = Array.from(occasionInput.options || []).some((o) => o.value === prefill.occasion);
      if (hasOcc) occasionInput.value = prefill.occasion;
    }
    if (paxInput && prefill.passengers) paxInput.value = prefill.passengers;
    if (pickupInput && prefill.pickup) pickupInput.value = prefill.pickup;
    if (dateInput && prefill.date) dateInput.value = prefill.date;

    if (estimatePill) {
      if (prefill.estimate) {
        estimatePill.textContent = `Guide Estimate: ${prefill.estimate}`;
        estimatePill.classList.remove('hidden');
      } else {
        estimatePill.classList.add('hidden');
      }
    }

    setBookingStep(1);
    openModal(bookingModal);
  };

  // Multi-step modal navigation, steppers & trip toggle
  bookingModal?.addEventListener('click', (e) => {
    const nextBtn = e.target.closest('[data-booking-next]');
    if (nextBtn) {
      setBookingStep(currentBookingStep + 1);
      return;
    }

    const prevBtn = e.target.closest('[data-booking-prev]');
    if (prevBtn) {
      setBookingStep(currentBookingStep - 1);
      return;
    }

    const stepBtn = e.target.closest('[data-step-indicator]');
    if (stepBtn) {
      const targetStep = Number(stepBtn.getAttribute('data-step-indicator'));
      if (targetStep <= currentBookingStep || targetStep === currentBookingStep + 1) {
        setBookingStep(targetStep);
      }
      return;
    }

    const stepperBtn = e.target.closest('[data-stepper-target]');
    if (stepperBtn) {
      const targetId = stepperBtn.getAttribute('data-stepper-target');
      const delta = Number(stepperBtn.getAttribute('data-stepper-delta') || 1);
      const input = document.getElementById(targetId);
      if (input) {
        const min = Number(input.min || 0);
        const max = Number(input.max || 99);
        const nextVal = Math.min(max, Math.max(min, Number(input.value || 0) + delta));
        input.value = nextVal;
      }
      return;
    }

    const tripBtn = e.target.closest('[data-trip-choice]');
    if (tripBtn) {
      const val = tripBtn.getAttribute('data-trip-choice');
      const hiddenTrip = document.getElementById('modal-trip-type');
      if (hiddenTrip) hiddenTrip.value = val;
      bookingModal.querySelectorAll('[data-trip-choice]').forEach((b) => {
        b.classList.remove('border-[#00ace5]', 'bg-[#00ace5]/20', 'text-white');
        b.classList.add('border-white/10', 'bg-white/5', 'text-slate-300');
      });
      tripBtn.classList.add('border-[#00ace5]', 'bg-[#00ace5]/20', 'text-white');
      tripBtn.classList.remove('border-white/10', 'bg-white/5', 'text-slate-300');
      toggleReturnFields(val);
    }
  });

  document.addEventListener('click', (e) => {
    const compareBtn = e.target.closest('[data-toggle-compare]');
    if (compareBtn) {
      const id = compareBtn.getAttribute('data-toggle-compare');
      if (compareIds.includes(id)) {
        compareIds = compareIds.filter((item) => item !== id);
      } else {
        if (compareIds.length >= 3) {
          showToast('Compare up to 3 vehicles at a time.');
          return;
        }
        compareIds.push(id);
        showToast('Added to vehicle comparison tray');
      }
      updateCompareTray();
      renderFleet();
      return;
    }

    const viewBtn = e.target.closest('[data-view-vehicle]');
    if (viewBtn) {
      openSpecModal(viewBtn.getAttribute('data-view-vehicle'));
      return;
    }

    const bookBtn = e.target.closest('[data-book-vehicle]');
    if (bookBtn) {
      openBookingModal({ vehicle: bookBtn.getAttribute('data-book-vehicle') });
      return;
    }

    const openBookingBtn = e.target.closest('[data-open-booking]');
    if (openBookingBtn) {
      openBookingModal({
        vehicle: openBookingBtn.getAttribute('data-open-booking') || '',
        occasion: openBookingBtn.getAttribute('data-occasion') || ''
      });
    }
  });

  closeSpecModal?.addEventListener('click', () => closeModal(specModal));
  specModal?.addEventListener('click', (e) => {
    if (e.target === specModal) closeModal(specModal);
  });

  closeCompareModal?.addEventListener('click', () => closeModal(compareModal));
  compareModal?.addEventListener('click', (e) => {
    if (e.target === compareModal) closeModal(compareModal);
  });

  closeBookingModalBtn?.addEventListener('click', () => closeModal(bookingModal));
  bookingModal?.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeModal(bookingModal);
  });

  const blogModal = document.getElementById('blog-modal');
  const closeBlogModal = document.getElementById('close-blog-modal');

  closeBlogModal?.addEventListener('click', () => closeModal(blogModal));
  blogModal?.addEventListener('click', (e) => {
    if (e.target === blogModal) closeModal(blogModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(specModal);
      closeModal(compareModal);
      closeModal(bookingModal);
      closeModal(blogModal);
    }
  });

  // 10. Blog / Travel Guides Grid & Reader Modal
  const blogGrid = document.getElementById('blog-grid');
  const blogFilterBtns = document.querySelectorAll('[data-blog-filter]');
  let activeBlogCat = 'All';

  const renderBlog = () => {
    if (!blogGrid) return;
    const filtered = activeBlogCat === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === activeBlogCat);
    blogGrid.innerHTML = filtered
      .map(
        (post, idx) => `
      <article style="animation-delay: ${Math.min(idx * 90, 450)}ms" class="card-cascade luxury-card group flex flex-col overflow-hidden rounded-[22px] border border-[#ecf2ff] bg-white shadow-sm">
        <div class="relative aspect-[16/10] overflow-hidden bg-[#131a1b]">
          <img src="${post.image}" alt="${post.title}" loading="lazy" class="card-zoom-img h-full w-full object-cover" />
          <span class="absolute left-4 top-4 rounded-full bg-[#00ace5] px-3 py-1 text-[11px] font-bold text-white shadow">${post.category}</span>
        </div>
        <div class="flex flex-1 flex-col justify-between p-6">
          <div>
            <div class="flex items-center gap-3 text-[11px] font-medium text-slate-400">
              <span>${post.date}</span>
              <span>•</span>
              <span>${post.readTime}</span>
            </div>
            <h3 class="font-serif-luxury mt-2 text-2xl font-bold leading-snug text-[#1e201e] group-hover:text-[#00ace5] transition-colors">
              ${post.title}
            </h3>
            <p class="mt-2.5 text-sm leading-relaxed text-slate-500">${post.excerpt}</p>
          </div>
          <button type="button" data-read-post="${post.id}" class="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00ace5] hover:text-[#008cbf]">
            Read Full Guide &rarr;
          </button>
        </div>
      </article>`
      )
      .join('');
    bindCardTilt();
  };

  blogFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeBlogCat = btn.getAttribute('data-blog-filter') || 'All';
      blogFilterBtns.forEach((b) => {
        b.classList.remove('bg-[#00ace5]', 'text-white', 'border-[#00ace5]');
        b.classList.add('bg-white', 'text-[#1e201e]', 'border-[#ecf2ff]');
      });
      btn.classList.add('bg-[#00ace5]', 'text-white', 'border-[#00ace5]');
      btn.classList.remove('bg-white', 'text-[#1e201e]', 'border-[#ecf2ff]');
      renderBlog();
    });
  });

  document.addEventListener('click', (e) => {
    const readBtn = e.target.closest('[data-read-post]');
    if (!readBtn || !blogModal) return;
    const post = BLOG_POSTS.find((p) => p.id === readBtn.getAttribute('data-read-post'));
    if (!post) return;

    document.getElementById('blog-modal-img').src = post.image;
    document.getElementById('blog-modal-meta').textContent = `${post.category} · ${post.date} · ${post.readTime}`;
    document.getElementById('blog-modal-title').textContent = post.title;
    document.getElementById('blog-modal-content').innerHTML = post.content.map((p) => `<p>${p}</p>`).join('');
    openModal(blogModal);
  });

  renderBlog();

  // 11. Editorial Bento Gallery + Fullscreen Lightbox + Filmstrip
  const GALLERY_ITEMS = [
    {
      image: 'public/images/hero-minibus.jpg',
      category: 'minibuses',
      categoryLabel: '16-Seat VIP',
      location: 'West Yorkshire Manor',
      title: '16-Seat Sprinter VIP Flagship',
      caption: 'Obsidian black long-wheelbase Sprinter outside an English stone manor estate.',
      vehicle: 'Mercedes-Benz Sprinter VIP Executive',
      span: 'lg:col-span-2 lg:row-span-2',
      featured: true
    },
    {
      image: 'public/images/fleet-minibus-white.jpg',
      category: 'minibuses',
      categoryLabel: 'Bridal Minibus',
      location: '5-Star Hotel Portico',
      title: '16-Seat Pearl White Bridal Edition',
      caption: 'Showroom pearl-white arrival beneath a grand marble porte-cochère.',
      vehicle: 'Mercedes-Benz Sprinter Pearl Edition',
      span: ''
    },
    {
      image: 'public/images/minibus-interior.jpg',
      category: 'interiors',
      categoryLabel: 'VIP Interior',
      location: 'Diamond Nappa Cabin',
      title: 'Cream Diamond Nappa Lounge',
      caption: 'Reclining captain chairs, walnut dining table, chilled bar & cyan ceiling LEDs.',
      vehicle: 'Mercedes-Benz Sprinter VIP Executive',
      span: ''
    },
    {
      image: 'public/images/fleet-coach-28seat.jpg',
      category: 'coaches',
      categoryLabel: '28-Seat Coach',
      location: 'London West End',
      title: '28-Seat Dual-Tone Luxury Touring Bus',
      caption: 'Pearl & obsidian two-tone bus arriving at a red-carpet London hotel.',
      vehicle: '28-Seat Dual-Tone Luxury Touring Bus',
      span: 'lg:col-span-2'
    },
    {
      image: 'public/images/fleet-minibus-blue.jpg',
      category: 'minibuses',
      categoryLabel: '12-Seat FBO',
      location: 'Private Jet Terminal',
      title: '12-Seat Jet-Class Sapphire Minibus',
      caption: 'Midnight sapphire VIP Sprinter waiting kerbside at an aviation FBO apron.',
      vehicle: '12-Seat Jet-Class FBO Minibus',
      span: ''
    },
    {
      image: 'public/images/minibus-interior-boardroom.jpg',
      category: 'interiors',
      categoryLabel: 'Boardroom Cabin',
      location: 'Mobile Office Suite',
      title: '12-Seat Walnut Boardroom Club',
      caption: 'Face-to-face charcoal & tan club chairs, conference table & 43" Smart TV.',
      vehicle: '12-Seat Jet-Class FBO Minibus',
      span: ''
    },
    {
      image: 'public/images/fleet-minibus-titanium.jpg',
      category: 'minibuses',
      categoryLabel: '14-Seat Manor',
      location: 'Country Estate',
      title: '14-Seat Titanium Champagne Sprinter',
      caption: 'Metallic titanium-champagne Sprinter outside a historic British stone estate.',
      vehicle: '14-Seat Titanium Executive Minibus',
      span: ''
    },
    {
      image: 'public/images/fleet-minibus-silver.jpg',
      category: 'minibuses',
      categoryLabel: '8–16 Seat Tourer',
      location: 'Yorkshire & Scotland',
      title: 'Silver Executive Country Tourer',
      caption: 'Iridium silver Mercedes-Benz Sprinter built for countryside & corporate tours.',
      vehicle: 'Mercedes-Benz Sprinter Manor Tourer',
      span: ''
    },
    {
      image: 'public/images/fleet-coach-33seat.jpg',
      category: 'coaches',
      categoryLabel: '33-Seat Coach',
      location: 'Stadium & Arena VIP',
      title: '33-Seat Grand Touring Stadium Coach',
      caption: 'Gloss obsidian 33-seater touring bus parked outside a modern UK stadium forecourt.',
      vehicle: '33-Seat Grand Touring Luxury Coach',
      span: 'lg:col-span-2'
    },
    {
      image: 'public/images/fleet-minibus-party.jpg',
      category: 'minibuses',
      categoryLabel: 'Nightlife VIP',
      location: 'Evening Charter',
      title: '16-Seat Ambient Event Sprinter',
      caption: 'Evening VIP Sprinter with subtle cyan cabin glow for concerts & race-day returns.',
      vehicle: 'Mercedes-Benz Sprinter VIP Event Edition',
      span: ''
    },
    {
      image: 'public/images/fleet-minicoach.jpg',
      category: 'coaches',
      categoryLabel: '24-Seat Coach',
      location: 'Manchester & Heathrow',
      title: '24-Seat Airport VIP Mini-Coach',
      caption: 'Panoramic 24-seater tourer with 26-case underfloor luggage bay at terminal pickup.',
      vehicle: '24-Seat Executive Luxury Mini-Coach',
      span: ''
    }
  ];

  const galleryGrid = document.getElementById('gallery-grid');
  const galleryFilterBtns = document.querySelectorAll('[data-gallery-filter]');
  const lightbox = document.getElementById('gallery-lightbox');
  const closeLightboxBtn = document.getElementById('close-gallery-lightbox');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxThumbs = document.getElementById('lightbox-thumbs');
  const openSlideshowBtn = document.getElementById('open-gallery-slideshow');
  let activeGalleryCat = 'all';
  let activeFilteredGallery = GALLERY_ITEMS;
  let currentLightboxIdx = 0;

  const updateLightboxContent = () => {
    const item = activeFilteredGallery[currentLightboxIdx];
    if (!item || !lightbox) return;
    document.getElementById('lightbox-img').src = item.image;
    document.getElementById('lightbox-cat').textContent = item.categoryLabel;
    document.getElementById('lightbox-counter').textContent =
      `${String(currentLightboxIdx + 1).padStart(2, '0')} / ${String(activeFilteredGallery.length).padStart(2, '0')} · ${item.location}`;
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-caption').textContent = item.caption;

    const bookBtn = document.getElementById('lightbox-book-btn');
    if (bookBtn) {
      bookBtn.onclick = () => {
        closeModal(lightbox);
        openBookingModal({ vehicle: item.vehicle });
      };
    }

    if (lightboxThumbs) {
      lightboxThumbs.innerHTML = activeFilteredGallery
        .map(
          (thumb, idx) => `
          <button
            type="button"
            data-lightbox-thumb="${idx}"
            aria-label="View ${thumb.title}"
            class="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
              idx === currentLightboxIdx
                ? 'border-[#00ace5] opacity-100 ring-2 ring-[#00ace5]/40'
                : 'border-white/10 opacity-50 hover:opacity-90'
            }"
          >
            <img src="${thumb.image}" alt="" class="h-full w-full object-cover" />
          </button>`
        )
        .join('');
    }
  };

  const renderGallery = () => {
    if (!galleryGrid) return;
    activeFilteredGallery =
      activeGalleryCat === 'all'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((g) => g.category === activeGalleryCat);

    if (activeGalleryCat === 'all') {
      galleryGrid.className = 'reveal is-visible mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[220px]';
    } else if (activeFilteredGallery.length === 2) {
      galleryGrid.className = 'reveal is-visible mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2';
    } else {
      galleryGrid.className = 'reveal is-visible mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3';
    }

    galleryGrid.innerHTML = activeFilteredGallery
      .map(
        (item, idx) => `
      <button
        type="button"
        data-gallery-idx="${idx}"
        style="animation-delay: ${Math.min(idx * 50, 400)}ms"
        class="card-cascade group relative overflow-hidden rounded-[22px] border border-[#ecf2ff] bg-[#0f1416] text-left shadow-sm ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-[#00ace5]/70 hover:shadow-[0_24px_48px_-12px_rgba(0,172,229,0.22)] ${
          activeGalleryCat === 'all' ? item.span : 'aspect-[16/10]'
        } ${activeGalleryCat === 'all' && !item.span ? 'min-h-[220px]' : ''}"
      >
        <img
          src="${item.image}"
          alt="${item.title}"
          class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0f12]/95 via-[#0a0f12]/30 to-black/15 opacity-85 transition-opacity duration-300 group-hover:opacity-95"></div>

        <div class="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
          <div class="flex items-center gap-1.5">
            <span class="rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
              ${item.categoryLabel}
            </span>
            ${
              item.featured && activeGalleryCat === 'all'
                ? '<span class="rounded-full bg-[#fabc3f] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0f1416]">Flagship</span>'
                : ''
            }
          </div>
          <span class="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/55 text-xs font-bold text-white opacity-75 backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[#00ace5] group-hover:bg-[#00ace5] group-hover:opacity-100">
            ⤢
          </span>
        </div>

        <div class="absolute inset-x-4 bottom-4">
          <div class="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-[#00ace5]">
            <span>${String(idx + 1).padStart(2, '0')} · ${item.location}</span>
            <span class="opacity-0 transition-opacity duration-300 group-hover:opacity-100">Expand &rarr;</span>
          </div>
          <h3 class="font-serif-luxury mt-1 font-bold leading-snug text-white transition-colors group-hover:text-[#00ace5] ${
            item.featured && activeGalleryCat === 'all' ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
          }">
            ${item.title}
          </h3>
          <p class="mt-0.5 line-clamp-1 text-xs text-slate-300">${item.caption}</p>
        </div>
      </button>`
      )
      .join('');
  };

  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeGalleryCat = btn.getAttribute('data-gallery-filter') || 'all';
      galleryFilterBtns.forEach((b) => {
        b.classList.remove('bg-[#00ace5]', 'text-white', 'shadow-md', 'shadow-[#00ace5]/25', 'border-[#00ace5]');
        b.classList.add('border-transparent', 'bg-transparent', 'text-[#1e201e]', 'hover:bg-[#eff3fd]', 'hover:text-[#008cbf]');
      });
      btn.classList.add('bg-[#00ace5]', 'text-white', 'shadow-md', 'shadow-[#00ace5]/25', 'border-[#00ace5]');
      btn.classList.remove('border-transparent', 'bg-transparent', 'hover:bg-[#eff3fd]', 'hover:text-[#008cbf]');
      renderGallery();
    });
  });

  openSlideshowBtn?.addEventListener('click', () => {
    if (!lightbox) return;
    currentLightboxIdx = 0;
    updateLightboxContent();
    openModal(lightbox);
  });

  document.addEventListener('click', (e) => {
    const thumbBtn = e.target.closest('[data-lightbox-thumb]');
    if (thumbBtn && lightbox) {
      currentLightboxIdx = parseInt(thumbBtn.getAttribute('data-lightbox-thumb'), 10) || 0;
      updateLightboxContent();
      return;
    }

    const gItem = e.target.closest('[data-gallery-idx]');
    if (!gItem || !lightbox) return;
    currentLightboxIdx = parseInt(gItem.getAttribute('data-gallery-idx'), 10) || 0;
    updateLightboxContent();
    openModal(lightbox);
  });

  lightboxPrev?.addEventListener('click', () => {
    currentLightboxIdx = (currentLightboxIdx - 1 + activeFilteredGallery.length) % activeFilteredGallery.length;
    updateLightboxContent();
  });

  lightboxNext?.addEventListener('click', () => {
    currentLightboxIdx = (currentLightboxIdx + 1) % activeFilteredGallery.length;
    updateLightboxContent();
  });

  closeLightboxBtn?.addEventListener('click', () => closeModal(lightbox));
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeModal(lightbox);
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox?.classList.contains('active')) return;
    if (e.key === 'Escape') closeModal(lightbox);
    if (e.key === 'ArrowLeft') lightboxPrev?.click();
    if (e.key === 'ArrowRight') lightboxNext?.click();
  });

  if (galleryGrid && galleryGrid.children.length !== GALLERY_ITEMS.length) {
    renderGallery();
  }

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const refCode = 'FT-' + Math.floor(100000 + Math.random() * 900000);
    const nameVal = document.getElementById('modal-name')?.value?.trim() || 'Valued Client';
    const vehVal = document.getElementById('modal-vehicle')?.value || 'Executive Minibus';
    const paxVal = document.getElementById('modal-passengers')?.value || '16';
    const dateVal = document.getElementById('modal-date')?.value || '';

    document.getElementById('booking-ref-code').textContent = refCode;
    document.getElementById('booking-confirm-summary').textContent =
      `Thank you, ${nameVal}. Your priority request for "${vehVal}" (${paxVal} passengers${dateVal ? ' · ' + dateVal : ''}) has been logged with our 24/7 dispatch desk.`;

    bookingForm.classList.add('hidden');
    document.getElementById('booking-stepper')?.classList.add('hidden');
    bookingSuccess?.classList.remove('hidden');
    showToast(`Priority quote logged (${refCode})`);
  });

  document.getElementById('booking-done-btn')?.addEventListener('click', () => closeModal(bookingModal));

  const contactForm = document.getElementById('contact-enquiry-form');
  const contactSuccess = document.getElementById('contact-success-msg');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    contactSuccess?.classList.remove('hidden');
    contactForm.reset();
    showToast('Enquiry sent to Pudsey dispatch');
  });
});
