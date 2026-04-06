const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80";
const SESSION_KEY = "premium-estates-session";
const LOGIN_ATTEMPTS_KEY = "premium-estates-attempts";
const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 2 * 60 * 1000;
const SESSION_MS = 15 * 60 * 1000;
const INDIAN_RUPEE = "\u20B9";

let sessionTimer;

const seedCatalog = {
  Villa: [
    ["Palm Crest Villa", "3.8 Crore", "Goa", "5 BHK | Infinity Pool | Beach Access", "luxury,villa", 11],
    ["Green Valley Villa", "2.4 Crore", "Bangalore", "4 BHK | 3200 sqft | Private Garden", "modern,villa", 12],
    ["Cliffside Glass Villa", "6.1 Crore", "Lonavala", "6 BHK | Hillside Deck | Smart Security", "villa,architecture", 13],
    ["Ocean Mist Signature Villa", "4.9 Crore", "Kochi", "5 BHK | Waterfront Deck | Home Theatre", "seaside,villa", 14],
    ["Olive Court Villa", "3.1 Crore", "Pune", "4 BHK | Courtyard | Clubhouse Access", "villa,home", 15],
    ["Cedar Crown Villa", "5.2 Crore", "Mussoorie", "6 BHK | Valley View | Heated Lounge", "villa,mountain", 16],
    ["Blue Lagoon Villa", "4.4 Crore", "Chennai", "5 BHK | Private Dock | Sky Terrace", "villa,pool", 17],
    ["Verde Vista Villa", "2.9 Crore", "Coimbatore", "4 BHK | Garden Pavilion | Solar Roof", "green,villa", 18],
    ["Regent Palm Villa", "3.6 Crore", "Jaipur", "5 BHK | Desert Courtyard | Marble Finish", "estate,villa", 19],
    ["Coral Bay Villa", "5.7 Crore", "Goa", "6 BHK | Sea Deck | Entertainment Suite", "beach,villa", 20],
    ["Maple Shore Villa", "3.3 Crore", "Kolkata", "4 BHK | Lake Edge | Dual Living Room", "villa,luxury-house", 21],
    ["Sky Haven Villa", "4.2 Crore", "Noida", "5 BHK | Rooftop Lounge | Smart Lighting", "villa,penthouse", 22],
    ["Aurora Crest Villa", "6.5 Crore", "Hyderabad", "6 BHK | Glass Facade | Indoor Spa", "luxury-home,villa", 23],
    ["Monarch Grove Villa", "3.7 Crore", "Surat", "4 BHK | Private Lawn | Designer Kitchen", "villa,garden", 24],
    ["Ivory Coast Villa", "5.1 Crore", "Visakhapatnam", "5 BHK | Ocean Outlook | Guest Wing", "coastal,villa", 25]
  ],
  Mansion: [
    ["Royal Crest Mansion", "14 Crore", "Delhi", "8 Suites | Ballroom | Private Cinema", "mansion,luxury", 31],
    ["Emerald Ridge Mansion", "18 Crore", "Hyderabad", "9 Bedrooms | Grand Atrium | 1 Acre Estate", "palace,mansion", 32],
    ["Imperial Garden Mansion", "21 Crore", "Jaipur", "Heritage Style | Guest Wing | Landscaped Lawns", "estate,mansion", 33],
    ["Starlight Manor", "16 Crore", "Mumbai", "7 Suites | Rooftop Helipad Prep | Art Gallery", "manor,mansion", 34],
    ["Golden Summit Mansion", "24 Crore", "Delhi NCR", "10 Bedrooms | Indoor Pool | Security Command", "luxury-estate,mansion", 35],
    ["Velvet Arch Mansion", "13.5 Crore", "Lucknow", "8 Bedrooms | Mughal Courtyard | Banquet Hall", "palatial,mansion", 36],
    ["Grand Meridian Mansion", "19 Crore", "Chandigarh", "9 Suites | Double Height Foyer | Garden Theatre", "mansion,estate", 37],
    ["Crystal Heights Mansion", "17.2 Crore", "Bhopal", "8 Bedrooms | Glass Pavilion | Wellness Floor", "modern,mansion", 38],
    ["Riverfront Crown Mansion", "20 Crore", "Ahmedabad", "9 Suites | River Deck | Grand Library", "luxury,mansion-house", 39],
    ["Silver Oak Mansion", "15.4 Crore", "Indore", "8 Bedrooms | Party Lawn | Premium Security", "mansion,house", 40],
    ["Majestic Court Mansion", "23 Crore", "Kolkata", "10 Bedrooms | Marble Stair Hall | Heritage Lounge", "royal,mansion", 41],
    ["Sapphire Dunes Mansion", "18.8 Crore", "Jodhpur", "9 Suites | Desert Retreat | Infinity Courtyard", "mansion,residence", 42],
    ["Lotus Crest Mansion", "16.7 Crore", "Bangalore", "8 Bedrooms | Zen Garden | Indoor Bar", "mansion,villa", 43],
    ["Marble Arc Mansion", "22 Crore", "Pune", "10 Suites | Private Chapel | Trophy Garage", "mansion,palace", 44],
    ["Crescent Royale Mansion", "25 Crore", "Goa", "11 Bedrooms | Seafront Lawn | Grand Ballroom", "seafront,mansion", 45]
  ],
  House: [
    ["Skyline Family House", "1.15 Crore", "Pune", "3 BHK | 2100 sqft | Gated Community", "house,home", 51],
    ["Lakeview Designer House", "1.85 Crore", "Chandigarh", "4 BHK | Corner Plot | Home Office", "modern,house", 52],
    ["Sunset Courtyard House", "98 Lakhs", "Ahmedabad", "3 BHK | Courtyard | Solar Roof", "house,architecture", 53],
    ["Harmony Park House", "1.25 Crore", "Noida", "3 BHK | Family Lounge | Terrace Garden", "suburban,house", 54],
    ["Urban Nest House", "88 Lakhs", "Nagpur", "3 BHK | Compact Luxury | EV Parking", "house,residence", 55],
    ["Willow Creek House", "1.4 Crore", "Kochi", "4 BHK | Garden Patio | Open Kitchen", "modern-home,house", 56],
    ["Maple Yard House", "1.1 Crore", "Mysore", "3 BHK | Quiet Enclave | Study Room", "house,property", 57],
    ["Riverside Brick House", "1.65 Crore", "Patna", "4 BHK | River View | Duplex Layout", "brick,house", 58],
    ["Grand Porch House", "92 Lakhs", "Raipur", "3 BHK | Front Lawn | Skylit Hall", "house,front-porch", 59],
    ["Oakline Family House", "1.3 Crore", "Bhubaneswar", "4 BHK | Modular Kitchen | Garden Deck", "luxury-house,home", 60],
    ["Vista Court House", "1.75 Crore", "Ludhiana", "4 BHK | Corner Lawn | Smart Lock Entry", "house,villa-home", 61],
    ["Cedar Edge House", "1.22 Crore", "Trivandrum", "3 BHK | Rain Terrace | Covered Parking", "house,green-home", 62],
    ["Parklane House", "1.5 Crore", "Surat", "4 BHK | Club Access | Formal Dining", "house,luxury-home", 63],
    ["Silver Maple House", "1.08 Crore", "Vadodara", "3 BHK | Community Living | Guest Room", "family-house,home", 64],
    ["Bloomstone House", "1.95 Crore", "Mumbai", "4 BHK | Urban Garden | Premium Interiors", "luxury,house", 65]
  ],
  Yacht: [
    ["Azure Horizon Yacht", "11 Crore", "Mumbai Marina", "82 ft | 4 Cabins | Crew Ready", "yacht,luxury", 71],
    ["Marina Pearl Yacht", "16 Crore", "Goa Marina", "96 ft | Sun Deck | VIP Lounge", "yacht,sea", 72],
    ["Blue Regent Yacht", "13.5 Crore", "Kochi Marina", "88 ft | Flybridge | Charter Suite", "yacht,boat", 73],
    ["Celestial Wave Yacht", "18 Crore", "Chennai Marina", "104 ft | Sky Lounge | Sea Dining", "superyacht,sea", 74],
    ["Crown Harbor Yacht", "21 Crore", "Mumbai Marina", "112 ft | Owner Deck | Jacuzzi Terrace", "mega-yacht,yacht", 75],
    ["Golden Current Yacht", "14 Crore", "Goa Marina", "90 ft | 5 Cabins | Entertainment Bar", "luxury-yacht,boat", 76],
    ["Sapphire Tide Yacht", "19.4 Crore", "Mangalore Marina", "108 ft | Beach Club | Crew Quarters", "yacht,ocean", 77],
    ["Aegean Star Yacht", "12.8 Crore", "Vizag Marina", "84 ft | Family Charter | Swim Platform", "yacht,water", 78],
    ["Majestic Reef Yacht", "17.6 Crore", "Kochi Marina", "100 ft | Sunset Deck | Grand Salon", "superyacht,luxury", 79],
    ["Ocean Crest Yacht", "15.1 Crore", "Goa Marina", "92 ft | 4 Suites | Water Toys Garage", "yacht,dock", 80],
    ["Harbor Silk Yacht", "22 Crore", "Mumbai Marina", "118 ft | Owner Suite | Rooftop Cinema", "yacht,superyacht", 81],
    ["Lunar Bay Yacht", "13.2 Crore", "Chennai Marina", "86 ft | Open Bridge | Coastal Cruise Spec", "yacht,marine", 82],
    ["Regal Spray Yacht", "20.5 Crore", "Andaman Marina", "110 ft | Explorer Range | Dive Support", "explorer-yacht,sea", 83],
    ["Coral Sky Yacht", "16.8 Crore", "Goa Marina", "98 ft | Club Lounge | Tender Bay", "modern-yacht,luxury", 84],
    ["Imperial Wake Yacht", "23 Crore", "Mumbai Marina", "120 ft | Duplex Salon | Premium Charter Fit", "mega-yacht,boat", 85]
  ],
  "Rolls-Royce": [
    ["Rolls-Royce Ghost Executive", "9.5 Crore", "Delhi NCR", "V12 | Chauffeur Package | Bespoke Interior", "rolls-royce,car", 91],
    ["Rolls-Royce Cullinan Black Badge", "11.2 Crore", "Mumbai", "Luxury SUV | Rear Lounge | Starliner Roof", "rolls-royce,luxury-car", 92],
    ["Rolls-Royce Phantom EWB", "12.8 Crore", "Bangalore", "Extended Wheelbase | Privacy Suite | Bespoke Leather", "rolls-royce,phantom", 93],
    ["Rolls-Royce Dawn Convertible", "8.9 Crore", "Goa", "Open Top Grand Tourer | Coastal Spec | Ivory Interior", "rolls-royce,convertible", 94],
    ["Rolls-Royce Spectre", "9.9 Crore", "Hyderabad", "Electric Coupe | Illuminated Fascia | Performance Touring", "rolls-royce,coupe", 95],
    ["Rolls-Royce Wraith Black Crystal", "7.8 Crore", "Chennai", "V12 Coupe | Starlight Headliner | Midnight Commission", "rolls-royce,wraith", 96],
    ["Rolls-Royce Phantom Gallery", "13.4 Crore", "Delhi", "Commissioned Dashboard Art | Serenity Seating | Executive Rear", "rolls-royce,sedan", 97],
    ["Rolls-Royce Cullinan Arctic Pearl", "10.9 Crore", "Pune", "All Terrain Luxury | Lounge Seats | Shooting Star Roof", "rolls-royce,suv", 98],
    ["Rolls-Royce Ghost Prism", "9.1 Crore", "Ahmedabad", "Bespoke Paint | Rear Entertainment | Night Mode Cabin", "luxury-car,rolls-royce", 99],
    ["Rolls-Royce Dawn Riviera", "8.6 Crore", "Kochi", "Grand Tour Cabriolet | Coastal Blue Finish | Signature Audio", "rolls-royce,convertible-car", 100],
    ["Rolls-Royce Wraith Ember", "8.2 Crore", "Jaipur", "Performance Coupe | Copper Detailing | Star Ceiling", "rolls-royce,coupe-car", 101],
    ["Rolls-Royce Phantom Royale", "14.1 Crore", "Mumbai", "Flagship Sedan | Rear Privacy Suite | Crystal Decanters", "rolls-royce,phantom-car", 102],
    ["Rolls-Royce Spectre Aurora", "10.4 Crore", "Bangalore", "Electric Luxury Coupe | Illuminated Grille | Touring Spec", "rolls-royce,electric-car", 103],
    ["Rolls-Royce Cullinan Imperial", "11.6 Crore", "Hyderabad", "Prestige SUV | Lounge Package | Bespoke Veneer", "rolls-royce,luxury-suv", 104],
    ["Rolls-Royce Ghost Silk Shadow", "9.7 Crore", "Chandigarh", "Executive Sedan | Theatre Rear | Signature Commission", "rolls-royce,premium-car", 105]
  ],
  BMW: [
    ["BMW 7 Series Signature", "2.1 Crore", "Bangalore", "Executive Sedan | M Sport | Premium Sound", "bmw,car", 111],
    ["BMW XM Performance", "2.8 Crore", "Hyderabad", "Hybrid SUV | Performance Trim | Panoramic Roof", "bmw,suv", 112],
    ["BMW i7 Excellence", "2.25 Crore", "Delhi", "Electric Sedan | Rear Theatre Screen | Lounge Seats", "bmw,sedan", 113],
    ["BMW X7 Alpine", "1.95 Crore", "Mumbai", "Luxury SUV | Captain Seats | Crystal Controls", "bmw,luxury-suv", 114],
    ["BMW M8 Gran Coupe", "2.5 Crore", "Pune", "Performance Coupe | Carbon Roof | Executive Cabin", "bmw,coupe", 115],
    ["BMW X5 Shadowline", "1.45 Crore", "Chennai", "Premium SUV | Sport Package | Connected Cockpit", "bmw,x5", 116],
    ["BMW 5 Series Business", "98 Lakhs", "Kolkata", "Executive Sedan | Long Wheelbase | Comfort Pack", "bmw,business-car", 117],
    ["BMW iX Future Edition", "1.75 Crore", "Noida", "Electric SUV | Glass Controls | Adaptive Drive", "bmw,electric-suv", 118],
    ["BMW M4 Track Coupe", "1.65 Crore", "Ahmedabad", "High Performance | Carbon Package | Laser Lights", "bmw,m4", 119],
    ["BMW X3 Urban Executive", "88 Lakhs", "Surat", "Luxury Crossover | Driver Assist | Premium Leather", "bmw,crossover", 120],
    ["BMW 3 Series Grand Limousine", "72 Lakhs", "Lucknow", "Long Wheelbase | Business Class Rear | Sunroof", "bmw,sedan-car", 121],
    ["BMW 6 GT Horizon", "84 Lakhs", "Indore", "Gran Turismo | Touring Cabin | Ambient Lounge", "bmw,gt", 122],
    ["BMW X1 Signature", "58 Lakhs", "Jaipur", "Compact Luxury SUV | Tech Pack | Urban Drive", "bmw,x1", 123],
    ["BMW Z4 Coastline", "92 Lakhs", "Goa", "Roadster | Convertible Top | Weekend Spec", "bmw,roadster", 124],
    ["BMW i5 Dynamic", "1.2 Crore", "Bhubaneswar", "Electric Executive Sedan | M Sport | Smart Cockpit", "bmw,electric-car", 125]
  ],
  Bike: [
    ["Ducati Panigale V4", "42 Lakhs", "Chennai", "Superbike | Track Package | Carbon Kit", "superbike,motorcycle", 131],
    ["BMW M 1000 RR", "49 Lakhs", "Pune", "Race Replica | Dynamic Package | Quick Shifter", "bmw,bike", 132],
    ["Ducati Streetfighter V4", "29 Lakhs", "Bangalore", "Naked Performance | Track Electronics | Brembo Setup", "ducati,bike", 133],
    ["Triumph Rocket 3 Storm", "24 Lakhs", "Delhi", "Power Cruiser | Premium Finish | Touring Seat", "motorcycle,cruiser", 134],
    ["Kawasaki Ninja ZX-10R", "22 Lakhs", "Hyderabad", "Track Icon | Quick Shifter | Aerodynamic Fairing", "sportbike,motorbike", 135],
    ["Harley-Davidson Fat Boy", "27 Lakhs", "Mumbai", "Cruiser | Milwaukee-Eight | Chrome Finish", "harley,bike", 136],
    ["Aprilia RSV4 Factory", "31 Lakhs", "Kochi", "Race Spec | Winglets | Ohlins Setup", "aprilia,motorcycle", 137],
    ["Indian Scout Bobber", "19 Lakhs", "Jaipur", "Bobber Style | Low Slung | Urban Touring", "bobber,bike", 138],
    ["Ducati Multistrada V4", "28 Lakhs", "Goa", "Adventure Touring | Radar Tech | Long Ride Comfort", "adventure-bike,motorcycle", 139],
    ["Triumph Speed Triple 1200 RS", "21 Lakhs", "Pune", "Streetfighter | Premium Suspension | Quick Response", "performance-bike,motorbike", 140],
    ["KTM 1390 Super Duke R", "23 Lakhs", "Ahmedabad", "Hyper Naked | Track Mode | Aggressive Ergonomics", "ktm,bike", 141],
    ["Honda CBR1000RR-R Fireblade", "24 Lakhs", "Chandigarh", "Super Sport | Aero Package | Launch Control", "honda,bike", 142],
    ["MV Agusta Brutale", "30 Lakhs", "Noida", "Italian Exotic | Inline Triple | Premium Design", "luxury-bike,motorcycle", 143],
    ["Yamaha R1M Signature", "36 Lakhs", "Coimbatore", "Track Focused | Carbon Body | Electronic Suspension", "yamaha,bike", 144],
    ["BMW R 18 Transcontinental", "32 Lakhs", "Nagpur", "Luxury Touring Cruiser | Audio System | Highway Pack", "bmw,motorcycle", 145]
  ]
};

function buildInitialProperties() {
  let nextId = 1;

  return Object.entries(seedCatalog).flatMap(([category, items]) =>
    items.map(([title, price, location, details, imageTag, lock]) => ({
      id: nextId++,
      category,
      title,
      price,
      location,
      details,
      image: `https://loremflickr.com/1200/800/${imageTag}?lock=${lock}`
    }))
  );
}

let properties = buildInitialProperties();

const loginEmail = document.getElementById("login-email");
const loginPass = document.getElementById("login-pass");
const loginBtn = document.getElementById("login-btn");
const loginError = document.getElementById("login-error");
const loginStatus = document.getElementById("login-status");
const loginPage = document.getElementById("login-page");
const mainApp = document.getElementById("main-app");
const searchInput = document.getElementById("search");
const propertyMsg = document.getElementById("propertyMsg");
const featuredList = document.getElementById("featured-list");
const categorySections = document.getElementById("category-sections");
const statsGrid = document.getElementById("stats-grid");
const portfolioValue = document.getElementById("portfolio-value");
const heroCategory = document.getElementById("hero-category");
const heroLocation = document.getElementById("hero-location");

const categoryDescriptions = {
  Villa: "Private retreats with signature architecture, premium landscapes, and high-end leisure spaces.",
  Mansion: "Estate-scale residences built for statement living, large entertaining, and heritage appeal.",
  House: "Refined everyday luxury homes with strong family layouts and premium urban positioning.",
  Yacht: "Waterfront assets selected for charter prestige, onboard hospitality, and marina presence.",
  "Rolls-Royce": "Ultra-luxury chauffeur and collector vehicles suited to premium lifestyle portfolios.",
  BMW: "Executive performance vehicles balancing prestige, driving dynamics, and modern cabin tech.",
  Bike: "Halo superbikes and enthusiast machines that complement a luxury mobility collection."
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[char]));
}

function isValidHttpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:";
  } catch {
    return false;
  }
}

function normalizeText(value, maxLength = 120) {
  return value.replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function formatIndianPrice(priceText) {
  return priceText.includes(INDIAN_RUPEE) ? priceText : `${INDIAN_RUPEE}${priceText}`;
}

function priceToCrores(priceText) {
  const match = priceText.toLowerCase().match(/[\d.]+/);
  const numericValue = match ? Number(match[0]) : 0;

  if (priceText.toLowerCase().includes("crore")) {
    return numericValue;
  }

  if (priceText.toLowerCase().includes("lakh")) {
    return numericValue / 100;
  }

  return numericValue;
}

function summarizePortfolio(data) {
  const categories = new Set();
  const locations = new Set();
  let totalCrores = 0;
  let topCategory = "";
  let topCategoryCount = 0;
  const categoryCounts = {};

  data.forEach((property) => {
    categories.add(property.category);
    locations.add(property.location);
    totalCrores += priceToCrores(property.price);
    categoryCounts[property.category] = (categoryCounts[property.category] || 0) + 1;

    if (categoryCounts[property.category] > topCategoryCount) {
      topCategoryCount = categoryCounts[property.category];
      topCategory = property.category;
    }
  });

  return {
    listingCount: data.length,
    categoryCount: categories.size,
    locationCount: locations.size,
    totalCrores,
    topCategory: topCategory || "Villa",
    topLocations: Array.from(locations).slice(0, 3).join(" • ") || "Mumbai • Goa • Delhi"
  };
}

function renderStats(data) {
  const summary = summarizePortfolio(data);
  portfolioValue.textContent = `${INDIAN_RUPEE}${summary.totalCrores.toFixed(1)} Cr`;
  heroCategory.textContent = `${summary.topCategory} Collection`;
  heroLocation.textContent = summary.topLocations;

  const statItems = [
    {
      label: "Active listings",
      value: String(summary.listingCount),
      meta: `${summary.categoryCount} luxury categories live`
    },
    {
      label: "Portfolio value",
      value: `${INDIAN_RUPEE}${summary.totalCrores.toFixed(1)} Cr`,
      meta: "Approximate showcase value"
    },
    {
      label: "Prime markets",
      value: String(summary.locationCount),
      meta: "Cities and marinas represented"
    },
    {
      label: "Dominant segment",
      value: summary.topCategory,
      meta: "Highest listing concentration"
    }
  ];

  statsGrid.innerHTML = "";
  statItems.forEach((item) => {
    const card = document.createElement("article");
    card.className = "stat-card";
    card.innerHTML = `
      <span class="stat-label">${item.label}</span>
      <strong class="stat-value">${item.value}</strong>
      <div class="stat-meta">${item.meta}</div>
    `;
    statsGrid.appendChild(card);
  });
}

function createCard(property, index) {
  const card = document.createElement("div");
  card.className = "card";
  card.id = `card-${property.id}`;

  const image = document.createElement("img");
  image.src = isValidHttpsUrl(property.image) ? property.image : FALLBACK_IMAGE;
  image.alt = escapeHtml(property.title);
  image.loading = "lazy";
  image.referrerPolicy = "no-referrer";
  image.onerror = function handleImageError() {
    this.onerror = null;
    this.src = FALLBACK_IMAGE;
  };

  const body = document.createElement("div");
  body.className = "card-body";

  const topLine = document.createElement("div");
  topLine.className = "card-topline";

  const tagRow = document.createElement("div");
  tagRow.className = "tag-row";

  const categoryTag = document.createElement("span");
  categoryTag.className = "tag";
  categoryTag.textContent = property.category;

  const locationTag = document.createElement("span");
  locationTag.className = "tag";
  locationTag.textContent = property.location;

  const cardIndex = document.createElement("span");
  cardIndex.className = "card-index";
  cardIndex.textContent = `#${String(index + 1).padStart(2, "0")}`;

  tagRow.append(categoryTag, locationTag);
  topLine.append(tagRow, cardIndex);

  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = property.title;

  const price = document.createElement("div");
  price.className = "price-tag";
  price.textContent = formatIndianPrice(property.price);

  const details = document.createElement("p");
  details.className = "details";
  details.textContent = property.details;

  body.append(topLine, title, price, details);

  const buttons = document.createElement("div");
  buttons.className = "btn-group";

  const ignoreBtn = document.createElement("button");
  ignoreBtn.className = "btn-ignore";
  ignoreBtn.type = "button";
  ignoreBtn.textContent = "Ignore";
  ignoreBtn.addEventListener("click", () => ignoreProperty(property.id));

  const buyBtn = document.createElement("button");
  buyBtn.className = "btn-buy";
  buyBtn.type = "button";
  buyBtn.textContent = "Buy Now";
  buyBtn.addEventListener("click", () => buyProperty(property.title));

  buttons.append(ignoreBtn, buyBtn);
  card.append(image, body, buttons);
  return card;
}

function renderFeatured(data) {
  featuredList.innerHTML = "";

  const featured = [...data]
    .sort((left, right) => priceToCrores(right.price) - priceToCrores(left.price))
    .slice(0, 3);

  if (!featured.length) {
    featuredList.innerHTML = '<div class="empty-state">No featured listings available for this search yet.</div>';
    return;
  }

  featured.forEach((property, index) => {
    featuredList.appendChild(createCard(property, index));
  });
}

function renderCategorySections(data) {
  categorySections.innerHTML = "";

  if (!data.length) {
    categorySections.innerHTML = '<section class="section"><div class="empty-state">No listings match this search. Try another city, category, or price range.</div></section>';
    return;
  }

  const grouped = data.reduce((accumulator, property) => {
    if (!accumulator[property.category]) {
      accumulator[property.category] = [];
    }
    accumulator[property.category].push(property);
    return accumulator;
  }, {});

  Object.entries(grouped).forEach(([category, items]) => {
    const section = document.createElement("section");
    section.className = "section category-section";

    const head = document.createElement("div");
    head.className = "category-head";

    const intro = document.createElement("div");
    const eyebrow = document.createElement("p");
    eyebrow.className = "eyebrow";
    eyebrow.textContent = category;

    const heading = document.createElement("h2");
    heading.className = "section-heading";
    heading.textContent = `${category} portfolio`;

    const summary = document.createElement("p");
    summary.className = "category-summary";
    summary.textContent = categoryDescriptions[category] || "Luxury assets curated for premium buyers and investors.";

    intro.append(eyebrow, heading, summary);

    const chip = document.createElement("div");
    chip.className = "category-chip";
    chip.textContent = `${items.length} listings • ${Array.from(new Set(items.map((item) => item.location))).length} markets`;

    head.append(intro, chip);

    const grid = document.createElement("div");
    grid.className = "grid";

    items.forEach((property, index) => {
      grid.appendChild(createCard(property, index));
    });

    section.append(head, grid);
    categorySections.appendChild(section);
  });
}

function getLoginState() {
  const raw = localStorage.getItem(LOGIN_ATTEMPTS_KEY);
  if (!raw) {
    return { attempts: 0, lockedUntil: 0 };
  }

  try {
    const parsed = JSON.parse(raw);
    return {
      attempts: Number(parsed.attempts) || 0,
      lockedUntil: Number(parsed.lockedUntil) || 0
    };
  } catch {
    return { attempts: 0, lockedUntil: 0 };
  }
}

function setLoginState(state) {
  localStorage.setItem(LOGIN_ATTEMPTS_KEY, JSON.stringify(state));
}

function clearLoginFeedback() {
  loginError.textContent = "";
  loginStatus.textContent = "";
}

function updateLockoutUI() {
  const state = getLoginState();
  const now = Date.now();

  if (state.lockedUntil > now) {
    const seconds = Math.ceil((state.lockedUntil - now) / 1000);
    loginBtn.disabled = true;
    loginStatus.textContent = `Too many failed attempts. Try again in ${seconds} seconds.`;
    return true;
  }

  if (loginBtn.disabled) {
    loginBtn.disabled = false;
  }

  if (state.attempts > 0) {
    loginStatus.textContent = `${MAX_ATTEMPTS - state.attempts} login attempts remaining before temporary lockout.`;
  } else {
    loginStatus.textContent = "Session protection is active.";
  }

  return false;
}

function startSession() {
  const expiresAt = Date.now() + SESSION_MS;
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({ authenticated: true, expiresAt }));
  resetSessionTimer();
}

function resetSessionTimer() {
  clearTimeout(sessionTimer);

  const raw = sessionStorage.getItem(SESSION_KEY);
  if (!raw) {
    return;
  }

  try {
    const session = JSON.parse(raw);
    const remaining = session.expiresAt - Date.now();
    if (remaining <= 0) {
      logout("Session expired. Please log in again.");
      return;
    }
    sessionTimer = setTimeout(() => logout("Session expired. Please log in again."), remaining);
  } catch {
    logout("Session data was reset. Please log in again.");
  }
}

function logout(message = "") {
  sessionStorage.removeItem(SESSION_KEY);
  clearTimeout(sessionTimer);
  mainApp.style.display = "none";
  loginPage.style.display = "flex";
  loginPass.value = "";
  clearLoginFeedback();
  loginStatus.textContent = message;
}

function validateCredentials(email, password) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return "Enter a valid email address.";
  }

  if (password.length < 8) {
    return "Password must be at least 8 characters.";
  }

  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password)) {
    return "Password must include uppercase, lowercase, and a number.";
  }

  return "";
}

function handleLogin() {
  clearLoginFeedback();

  if (updateLockoutUI()) {
    return;
  }

  const email = normalizeText(loginEmail.value, 120).toLowerCase();
  const password = loginPass.value.trim();
  const validationError = validateCredentials(email, password);
  const state = getLoginState();

  if (validationError) {
    const nextAttempts = state.attempts + 1;
    const lockedUntil = nextAttempts >= MAX_ATTEMPTS ? Date.now() + LOCKOUT_MS : 0;
    setLoginState({ attempts: lockedUntil ? 0 : nextAttempts, lockedUntil });
    loginError.textContent = validationError;
    updateLockoutUI();
    return;
  }

  setLoginState({ attempts: 0, lockedUntil: 0 });
  startSession();
  loginPage.style.display = "none";
  mainApp.style.display = "block";
  render();
}

function render(data = properties) {
  renderStats(data);
  renderFeatured(data);
  renderCategorySections(data);
}

function buyProperty(title) {
  alert(`Interested in "${title}"? Our executive will contact you to discuss the deal structure and financing options.`);
}

function ignoreProperty(id) {
  properties = properties.filter((property) => property.id !== id);
  render(filterProperties(searchInput.value));
}

function filterProperties(term) {
  const normalized = term.toLowerCase().trim();
  if (!normalized) {
    return properties;
  }

  return properties.filter((property) =>
    property.title.toLowerCase().includes(normalized) ||
    property.location.toLowerCase().includes(normalized) ||
    property.details.toLowerCase().includes(normalized) ||
    property.category.toLowerCase().includes(normalized) ||
    property.price.toLowerCase().includes(normalized)
  );
}

function showPropertyMessage(text, type) {
  const themes = {
    success: { background: "#dcfce7", color: "#166534", border: "#86efac" },
    error: { background: "#fee2e2", color: "#991b1b", border: "#fca5a5" }
  };
  const theme = themes[type] || themes.success;
  propertyMsg.style.display = "block";
  propertyMsg.style.background = theme.background;
  propertyMsg.style.color = theme.color;
  propertyMsg.style.border = `1px solid ${theme.border}`;
  propertyMsg.textContent = text;
  clearTimeout(showPropertyMessage.timer);
  showPropertyMessage.timer = setTimeout(() => {
    propertyMsg.style.display = "none";
  }, 3200);
}

function addProperty() {
  const title = normalizeText(document.getElementById("title").value, 80);
  const price = normalizeText(document.getElementById("price").value, 40);
  const location = normalizeText(document.getElementById("location").value, 60);
  const category = normalizeText(document.getElementById("category").value, 40);
  const details = normalizeText(document.getElementById("details").value, 120);
  const rawImage = normalizeText(document.getElementById("image").value, 500);
  const image = rawImage ? rawImage : FALLBACK_IMAGE;

  if (!title || !price || !location || !category) {
    showPropertyMessage("Fill in title, price, location, and category before posting.", "error");
    return;
  }

  if (rawImage && !isValidHttpsUrl(rawImage)) {
    showPropertyMessage("Use a valid HTTPS image URL for safer loading.", "error");
    return;
  }

  const newProperty = {
    id: Date.now(),
    title,
    price,
    location,
    category,
    details: details || "Luxury listing details available on request",
    image
  };

  properties.unshift(newProperty);
  render(filterProperties(searchInput.value));

  ["title", "price", "location", "category", "details", "image"].forEach((fieldId) => {
    document.getElementById(fieldId).value = "";
  });

  showPropertyMessage("Listing posted successfully with validated inputs.", "success");
}

function restoreSessionIfValid() {
  const raw = sessionStorage.getItem(SESSION_KEY);
  if (!raw) {
    updateLockoutUI();
    return;
  }

  try {
    const session = JSON.parse(raw);
    if (session.authenticated && session.expiresAt > Date.now()) {
      loginPage.style.display = "none";
      mainApp.style.display = "block";
      render();
      resetSessionTimer();
    } else {
      sessionStorage.removeItem(SESSION_KEY);
      updateLockoutUI();
    }
  } catch {
    sessionStorage.removeItem(SESSION_KEY);
    updateLockoutUI();
  }
}

loginBtn.addEventListener("click", handleLogin);
document.getElementById("post-btn").addEventListener("click", addProperty);
document.getElementById("logout-btn").addEventListener("click", () => logout("You have been logged out."));

searchInput.addEventListener("input", (event) => {
  render(filterProperties(event.target.value));
});

[loginEmail, loginPass].forEach((input) => {
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      handleLogin();
    }
  });
});

["click", "keydown", "mousemove", "scroll"].forEach((eventName) => {
  document.addEventListener(eventName, () => {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) {
      return;
    }

    try {
      const session = JSON.parse(raw);
      session.expiresAt = Date.now() + SESSION_MS;
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
      resetSessionTimer();
    } catch {
      logout("Session data was reset. Please log in again.");
    }
  }, { passive: true });
});

setInterval(updateLockoutUI, 1000);
restoreSessionIfValid();
