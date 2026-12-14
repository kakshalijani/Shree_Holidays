// ============================================================
//  EDIT THIS FILE to customise the whole website.
//  Phone, WhatsApp, email, prices, packages, reviews, photos.
//  `theme` picks the built-in illustrated background shown
//  behind (or instead of) the photo. See src/components/Scene.jsx
//  Themes: snow, backwater, desert, sunset, ganga, city, tropic, lagoon, dusk
// ============================================================

export const BRAND = {
  name: "Shree Holidays",
  tagline: "Tours & Travels",
  phone: "+91 98765 43210",
  wa: "919876543210", // WhatsApp: country code + number, no + or spaces
  email: "hello@shreeholidays.in",
  address: "Your office address here",
  hours: "Mon – Sat · 10:00 AM – 7:00 PM",
  socials: [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};

export const waLink = (msg) =>
  `https://wa.me/${BRAND.wa}?text=${encodeURIComponent(msg)}`;

// Photos from Unsplash. Replace with your own: put files in /public and use "/my-photo.jpg".
const u = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// Local destination photos live in public/ and are reused across the site.
const KASHMIR = "/kashmir_holidays.jpg";
const KERALA = "/kerala_holidays.jpg";
const LADAKH = "/ladakh_holidays.jpg";
const MALDIVES = "/maldives_holidays.jpg";
const MANALI = "/manali_holidays.jpg";
const RAJASTHAN = "/rajasthan_holidays.jpg";
const SINGAPORE = "/singapore_holidays.jpg";
const THAILAND = "/thailand_holidays.jpg";
const VARANASI = "/varanasi_holidays.jpg";
const BALI = "/bali_holidays.jpg";
const DUBAI = "/dubai_holidays.jpg";
const GOA = "/goa_holidays.jpg";

export const NAV = [
  { label: "Destinations", href: "#destinations" },
  { label: "Packages", href: "#packages" },
  { label: "Experiences", href: "#experiences" },
  { label: "How it works", href: "#journey" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

// Hero slideshow — each slide changes the background, rotating word and boarding pass.
export const SLIDES = [
  { word: "Kashmir", code: "SXR", theme: "snow", nights: "6N / 7D", price: 21999, line: "Snow valleys, shikaras & houseboats", img: KASHMIR },
  { word: "Bali", code: "DPS", theme: "tropic", nights: "5N / 6D", price: 44999, line: "Rice terraces, temples & pool villas", img: BALI },
  { word: "Dubai", code: "DXB", theme: "city", nights: "5N / 6D", price: 49999, line: "Skyline, desert safari & shopping", img: DUBAI },
  { word: "Maldives", code: "MLE", theme: "lagoon", nights: "4N / 5D", price: 64999, line: "Overwater villas & turquoise lagoons", img: MALDIVES },
  { word: "Rajasthan", code: "JAI", theme: "desert", nights: "6N / 7D", price: 18499, line: "Palaces, forts & starry desert camps", img: RAJASTHAN },
];

export const STATS = [
  { value: 12000, suffix: "+", label: "Happy travellers" },
  { value: 150, suffix: "+", label: "Destinations" },
  { value: 12, suffix: " yrs", label: "Of experience" },
  { value: 4.9, suffix: "/5", label: "Average rating", decimals: 1 },
];

export const MARQUEE = [
  "Kashmir", "Kerala", "Rajasthan", "Goa", "Manali", "Ladakh", "Dubai",
  "Bali", "Maldives", "Thailand", "Singapore", "Varanasi", "Andaman",
];

export const DESTINATIONS = [
  { name: "Kashmir", tag: "India", theme: "snow", note: "Paradise on earth", from: 18999, img: KASHMIR },
  { name: "Kerala", tag: "India", theme: "backwater", note: "Backwaters & houseboats", from: 16499, img: KERALA },
  { name: "Rajasthan", tag: "India", theme: "desert", note: "Palaces & desert nights", from: 14999, img: RAJASTHAN },
  { name: "Goa", tag: "India", theme: "sunset", note: "Sun, sand & sunsets", from: 9999, img: GOA },
  { name: "Manali", tag: "India", theme: "snow", note: "Snow, cafes & mountains", from: 11999, img: MANALI },
  { name: "Varanasi", tag: "Spiritual", theme: "ganga", note: "Ganga aarti & ghats", from: 8999, img: VARANASI },
  { name: "Dubai", tag: "International", theme: "city", note: "Skyline & desert safari", from: 42999, img: DUBAI },
  { name: "Bali", tag: "International", theme: "tropic", note: "Temples & rice terraces", from: 38999, img: BALI },
  { name: "Maldives", tag: "International", theme: "lagoon", note: "Overwater villas", from: 64999, img: MALDIVES },
  { name: "Thailand", tag: "International", theme: "sunset", note: "Islands & nightlife", from: 32999, img: THAILAND },
  { name: "Singapore", tag: "International", theme: "dusk", note: "Future city, family fun", from: 45999, img: SINGAPORE },
];

export const PACKAGES = [
  // ------------------------------------------------------------------
  //  HOW TO ADD A NEW TOUR
  //  1. Copy one whole { ... }, block below and paste it as the FIRST item.
  //  2. Change the text, prices and photo.
  //  3. Keep   isNew: true   -> the card gets a "NEW" label and a
  //     "New tour just added" pop-up shows to visitors.
  //  4. When the tour is no longer new, delete the  isNew: true  part.
  //  theme can be: snow, backwater, desert, sunset, ganga, city, tropic, lagoon, dusk
  //  (SAMPLE TOUR BELOW — replace it with your real tour or delete the block)
  // ------------------------------------------------------------------
  {
    title: "Ladakh Bike Expedition", place: "Leh · Nubra · Pangong", days: "7N / 8D",
    price: 28999, old: 33999, badge: "Adventure", rating: 4.9, theme: "snow", isNew: true,
    img: LADAKH,
    inc: ["Royal Enfield bikes", "Camps & stays", "Inner-line permits", "Backup vehicle"],
  },
  {
    title: "Kashmir Heaven Escape", place: "Srinagar · Gulmarg · Pahalgam", days: "6N / 7D",
    price: 21999, old: 26999, badge: "Best Seller", rating: 4.9, theme: "snow",
    img: KASHMIR,
    inc: ["Houseboat stay", "Shikara ride", "Gondola ticket", "Airport transfers"],
  },
  {
    title: "Royal Rajasthan Circuit", place: "Jaipur · Jodhpur · Udaipur", days: "6N / 7D",
    price: 18499, old: 22999, badge: "Heritage", rating: 4.8, theme: "desert",
    img: RAJASTHAN,
    inc: ["Heritage hotels", "Camel safari", "City tours", "Breakfast & dinner"],
  },
  {
    title: "Kerala Backwater Bliss", place: "Munnar · Thekkady · Alleppey", days: "5N / 6D",
    price: 17999, old: 21499, badge: "Honeymoon Pick", rating: 4.9, theme: "backwater",
    img: KERALA,
    inc: ["Private houseboat", "Tea estate visit", "Ayurvedic spa", "Cab for whole trip"],
  },
  {
    title: "Dubai Dazzle", place: "Dubai · Abu Dhabi", days: "5N / 6D",
    price: 49999, old: 57999, badge: "International", rating: 4.8, theme: "city",
    img: DUBAI,
    inc: ["Return flights", "Burj Khalifa", "Desert safari", "Visa assistance"],
  },
  {
    title: "Bali Island Romance", place: "Ubud · Nusa Dua · Seminyak", days: "5N / 6D",
    price: 44999, old: 51999, badge: "Couples", rating: 4.9, theme: "tropic",
    img: BALI,
    inc: ["Private pool villa", "Candle-light dinner", "Water sports", "Temple tour"],
  },
  {
    title: "Goa Beach Break", place: "North & South Goa", days: "3N / 4D",
    price: 10999, old: 13499, badge: "Weekend Deal", rating: 4.7, theme: "sunset",
    img: GOA,
    inc: ["Beach-side resort", "Island cruise", "Scooter rental", "Breakfast"],
  },
];

export const EXPERIENCES = [
  { icon: "Heart", title: "Honeymoon", theme: "tropic", text: "Private villas, candle-light dinners and surprise setups for your first trip together.", img: BALI },
  { icon: "Users", title: "Family", theme: "city", text: "Kid-friendly, elder-friendly and completely stress-free itineraries.", img: DUBAI },
  { icon: "Mountain", title: "Adventure", theme: "snow", text: "Trek, raft, ride and paraglide with certified local experts.", img: MANALI },
  { icon: "Landmark", title: "Pilgrimage", theme: "ganga", text: "Char Dham, Dwarka, Kashi, Vaishno Devi and more with comfortable stays.", img: VARANASI },
  { icon: "Palmtree", title: "Group Tours", theme: "sunset", text: "Friends, corporate outings, schools & societies — we handle the logistics.", img: GOA },
];

export const STEPS = [
  { icon: "MessageCircle", title: "Tell us your dream", text: "Share your destination, dates and budget on WhatsApp or the planner form." },
  { icon: "Map", title: "Get a custom itinerary", text: "Within hours you receive a day-by-day plan with hotels and a transparent quote." },
  { icon: "BadgeCheck", title: "Confirm & relax", text: "Pay a small booking amount. We lock hotels, flights, cabs and activities." },
  { icon: "Plane", title: "Pack & take off", text: "Travel with 24×7 support from our team. Just enjoy every moment." },
];

export const WHY = [
  { icon: "Compass", title: "Handcrafted itineraries", text: "No copy-paste plans. Every trip is designed around your pace, budget and style." },
  { icon: "Wallet", title: "Honest pricing", text: "What we quote is what you pay. No hidden charges." },
  { icon: "ShieldCheck", title: "Verified stays & guides", text: "Hotels, drivers and experts we have personally worked with." },
  { icon: "Headphones", title: "24×7 trip support", text: "A real human on call before, during and after your trip." },
  { icon: "Hotel", title: "Flights, hotels & visas", text: "One team handles tickets, stays, transfers and documents." },
  { icon: "Heart", title: "Flexible & refundable", text: "Plans change — easy modifications and fair cancellations." },
];

export const REVIEWS = [
  { name: "Priya & Rahul Shah", trip: "Kashmir · Honeymoon", text: "Everything was perfectly planned — the houseboat, the Gulmarg gondola, even a surprise cake on our anniversary. Truly stress-free!" },
  { name: "Mehul Patel", trip: "Dubai · Family Trip", text: "We travelled with parents and two kids. The itinerary was relaxed, hotels superb and the driver always on time. Highly recommended." },
  { name: "Ananya Joshi", trip: "Bali · Friends Trip", text: "Best value we found anywhere. Villa, scooter, sunrise trek — they customised everything and replied on WhatsApp within minutes." },
  { name: "Kiran Desai", trip: "Rajasthan · Family", text: "Heritage hotels, camel safari, amazing food. The Shree Holidays team felt like family and looked after every detail." },
];

export const FAQS = [
  { q: "Can I customise a package?", a: "Absolutely. Every package is a starting point — change hotels, add days, include flights or switch destinations. Use the Trip Planner form and we will reply within a few hours." },
  { q: "How do I book and pay?", a: "Share your plan, receive a detailed quote, and confirm with a small booking amount. The balance is due before departure. UPI, bank transfer and cards are accepted." },
  { q: "Do you help with visas and flights?", a: "Yes — for international trips we assist with visa documentation, flight tickets, travel insurance and forex guidance." },
  { q: "What is your cancellation policy?", a: "It depends on the hotel and airline rules for your dates. We always explain the policy clearly in your quote and help you get the maximum refund possible." },
  { q: "Is support available during the trip?", a: "Yes, our team is reachable 24×7 on call and WhatsApp throughout your journey." },
];

export const fmt = (n) => "₹" + n.toLocaleString("en-IN");
