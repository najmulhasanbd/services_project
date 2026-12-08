/**
 * Centralized Data Store for ProServe Hub
 * Add, edit, or remove services, tips, gallery items, and reviews here.
 */

const SERVICES_DATA = [
  {
    id: "ac-repair-servicing",
    title: "AC Repair & Master Servicing",
    category: "Appliance & HVAC",
    price: "৳1,200",
    priceUnit: "Starting from • Negotiable",
    duration: "60–90 mins",
    rating: "4.9",
    reviewsCount: 312,
    image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80",
    shortDesc: "Complete AC jet-wash cleaning, gas pressure check, cooling coil sanitization, and leak diagnostics.",
    fullDesc: "Keep your home and office cool year-round with our certified HVAC technicians. We handle split, window, and inverter AC units of all major brands, ensuring optimal airflow, lower electricity bills, and zero water leakage.",
    included: [
      "Indoor & outdoor unit high-pressure jet wash",
      "Cooling coil & air filter deep sanitization",
      "Refrigerant gas pressure & leak inspection",
      "Drain pipe flushing and thermostat calibration",
      "30-day post-service performance warranty"
    ],
    packages: [
      { name: "Basic Jet Wash", price: "৳1,200", desc: "Filter & coil cleaning + pressure check" },
      { name: "Master Service + Gas Top-Up", price: "৳2,800", desc: "Full deep clean + refrigerant refill" },
      { name: "Annual Care (2 Visits)", price: "৳4,500", desc: "Two scheduled seasonal tune-ups" }
    ],
    faqs: [
      { q: "How often should I service my AC?", a: "Every 4 to 6 months for peak cooling efficiency and clean indoor air." },
      { q: "Do you provide a warranty on spare parts?", a: "Yes, all replaced genuine parts carry a 90-day warranty." }
    ]
  },
  {
    id: "home-deep-cleaning",
    title: "Home & Office Deep Cleaning",
    category: "Cleaning",
    price: "৳2,200",
    priceUnit: "Per session • Negotiable",
    duration: "3–5 hours",
    rating: "4.9",
    reviewsCount: 428,
    image: "https://images.unsplash.com/photo-1581578731548-c6464f3c3d2c?auto=format&fit=crop&w=900&q=80",
    shortDesc: "Eco-friendly, hospital-grade sanitization for kitchens, bathrooms, floors, upholstery, and workstations.",
    fullDesc: "Our trained cleaning crew uses non-toxic, eco-safe disinfectants and industrial HEPA vacuums to remove hidden dust, grease, and allergens from every corner of your property.",
    included: [
      "Kitchen degreasing, cabinet & appliance exterior wipe",
      "Bathroom descaling, tile scrubbing & disinfection",
      "Floor machine scrubbing & carpet vacuuming",
      "Window tracks, fans, and high-touch surface sanitization",
      "100% eco-friendly, pet-safe cleaning agents"
    ],
    packages: [
      { name: "Studio / 1-Bed Apartment", price: "৳2,200", desc: "2-person team, ~3 hours" },
      { name: "3-Bed Family Home", price: "৳4,200", desc: "3-person team, ~4.5 hours" },
      { name: "Commercial Office Suite", price: "৳6,500", desc: "Up to 2,000 sq ft deep sanitization" }
    ],
    faqs: [
      { q: "Do I need to supply cleaning materials?", a: "No, our team brings all equipment and eco-friendly supplies." },
      { q: "Are your cleaners background-verified?", a: "Yes, 100% of our staff undergo strict background and ID verification." }
    ]
  },
  {
    id: "electrical-wiring-repair",
    title: "Certified Electrical & Wiring",
    category: "Electrical & Plumbing",
    price: "৳600",
    priceUnit: "Inspection & fix • Negotiable",
    duration: "45–90 mins",
    rating: "4.8",
    reviewsCount: 256,
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=900&q=80",
    shortDesc: "Safe circuit breaker repairs, ceiling fan & light installation, short-circuit troubleshooting, and UPS setup.",
    fullDesc: "Never compromise on electrical safety. Our licensed electricians resolve tripping breakers, faulty sockets, voltage fluctuations, and complete room rewiring following strict safety codes.",
    included: [
      "Thermal & load inspection of distribution board",
      "Socket, switch, and MCB replacement",
      "Chandelier, LED panel & ceiling fan mounting",
      "Inverter / IPS / UPS wiring & surge protection",
      "Post-work earthing & safety testing"
    ],
    packages: [
      { name: "Quick Visit & Minor Fix", price: "৳600", desc: "Up to 2 switches/fixtures or fault diagnosis" },
      { name: "Room Rewiring & Panel Check", price: "৳2,500", desc: "Full safety audit + breaker upgrades" },
      { name: "Smart Home Switch Setup", price: "৳4,500", desc: "Wi-Fi switches & automation setup" }
    ],
    faqs: [
      { q: "Do you handle emergency power outages?", a: "Yes, we offer same-day priority dispatch for electrical emergencies." },
      { q: "Are materials included in the base fee?", a: "Base fee covers labor & diagnostics; parts are billed transparently." }
    ]
  },
  {
    id: "plumbing-leak-repair",
    title: "Plumbing & Pipe Leak Solutions",
    category: "Electrical & Plumbing",
    price: "৳500",
    priceUnit: "Starting from • Negotiable",
    duration: "45–120 mins",
    rating: "4.8",
    reviewsCount: 194,
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=900&q=80",
    shortDesc: "Fast leak detection, clogged drain clearing, faucet & sanitary fitting, and water tank cleaning.",
    fullDesc: "From dripping taps to concealed pipe leaks and blocked drains, our experienced plumbers arrive equipped with modern pressure-testing and drain-snaking tools to fix the issue cleanly.",
    included: [
      "Concealed & visible pipe leak repair",
      "High-pressure sink & floor drain unblocking",
      "Mixer tap, shower, and commode installation",
      "Water motor & overhead tank valve check",
      "Clean workspace guarantee after completion"
    ],
    packages: [
      { name: "Tap / Drain Quick Fix", price: "৳500", desc: "Single fixture repair or drain clearing" },
      { name: "Bathroom Fitting Package", price: "৳2,000", desc: "Complete sanitary & mixer installation" },
      { name: "Full Home Plumbing Audit", price: "৳3,200", desc: "Pressure test + tank & line check" }
    ],
    faqs: [
      { q: "Can you detect hidden wall leaks without breaking tiles?", a: "Yes, we use acoustic & moisture sensors before any targeted repair." }
    ]
  },
  {
    id: "interior-exterior-painting",
    title: "Interior & Exterior Painting",
    category: "Renovation",
    price: "৳4,500",
    priceUnit: "Per room • Negotiable",
    duration: "1–3 days",
    rating: "4.9",
    reviewsCount: 167,
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=900&q=80",
    shortDesc: "Smooth putty finish, weatherproof exterior coats, damp-proofing, and designer accent walls.",
    fullDesc: "Transform your space with dust-free sanding, premium washable emulsions, and crisp masking. Our color consultants help you pick shades that brighten your rooms and last for years.",
    included: [
      "Furniture & floor protective masking",
      "Crack filling, damp treatment & primer coat",
      "2 coats of premium low-VOC washable paint",
      "Crisp trim, ceiling, and door finishing",
      "Complete post-paint cleanup"
    ],
    packages: [
      { name: "Single Accent Wall", price: "৳4,500", desc: "Designer texture or bold solid finish" },
      { name: "Standard Bedroom Refresh", price: "৳8,500", desc: "Walls + ceiling + primer & 2 coats" },
      { name: "Full Apartment Makeover", price: "৳24,000", desc: "Complete 2–3 bed interior painting" }
    ],
    faqs: [
      { q: "Do you use odorless paints?", a: "Yes, we recommend low-VOC, fast-drying paints safe for families." }
    ]
  },
  {
    id: "it-smart-home-setup",
    title: "IT Support & Smart Home Setup",
    category: "IT & Smart Tech",
    price: "৳1,000",
    priceUnit: "Per visit • Negotiable",
    duration: "60–120 mins",
    rating: "5.0",
    reviewsCount: 142,
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=80",
    shortDesc: "Mesh Wi-Fi optimization, CCTV security camera installation, smart locks, and office network setup.",
    fullDesc: "Eliminate dead Wi-Fi zones and secure your property with smart cameras, video doorbells, and reliable office networking configured cleanly with zero messy cables.",
    included: [
      "Dual-band / Mesh Wi-Fi router optimization",
      "CCTV / IP camera mounting & mobile app sync",
      "Smart lock & video doorbell installation",
      "PC/Laptop troubleshooting & data backup setup",
      "1-on-1 walkthrough of mobile controls"
    ],
    packages: [
      { name: "Wi-Fi & Network Tune-Up", price: "৳1,000", desc: "Router setup + dead-zone elimination" },
      { name: "2-Camera Security Setup", price: "৳3,500", desc: "Mounting, cabling & cloud/NVR setup" },
      { name: "Smart Office Starter", price: "৳6,500", desc: "Mesh network + printer + 4 CCTV cams" }
    ],
    faqs: [
      { q: "Can I view the cameras from my phone anywhere?", a: "Yes, we configure secure remote mobile viewing before leaving." }
    ]
  },
  {
    id: "appliance-repair-pro",
    title: "Washing Machine & Fridge Repair",
    category: "Appliance & HVAC",
    price: "৳800",
    priceUnit: "Diagnosis & fix • Negotiable",
    duration: "60 mins",
    rating: "4.8",
    reviewsCount: 215,
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=900&q=80",
    shortDesc: "Expert repair for front-load washers, inverter refrigerators, microwaves, and water purifiers.",
    fullDesc: "Don't rush to replace expensive home appliances. Our multi-brand specialists diagnose drum noise, drainage errors, cooling failures, and PCB faults on the spot.",
    included: [
      "Error code & PCB board diagnostics",
      "Drain pump, belt, and thermostat replacement",
      "Refrigerator compressor & door gasket check",
      "Genuine OEM spare parts with warranty",
      "Live test cycle before handover"
    ],
    packages: [
      { name: "Inspection & Minor Tune-Up", price: "৳800", desc: "Full diagnostics + minor adjustment" },
      { name: "Washer Drum & Pump Service", price: "৳1,800", desc: "Descaling + pump/hose servicing" }
    ],
    faqs: [
      { q: "What brands do you repair?", a: "LG, Samsung, Whirlpool, Bosch, Walton, Haier, and all major brands." }
    ]
  },
  {
    id: "pest-control-shield",
    title: "Odorless Pest Control Shield",
    category: "Cleaning",
    price: "৳1,500",
    priceUnit: "Per treatment • Negotiable",
    duration: "60–90 mins",
    rating: "4.9",
    reviewsCount: 189,
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=900&q=80",
    shortDesc: "Safe gel & herbal spray treatment for cockroaches, ants, termites, and mosquitoes.",
    fullDesc: "Protect your family from pests without harsh chemical smells. Our targeted gel baiting and barrier sprays eliminate nests at the source while keeping kitchens and bedrooms safe.",
    included: [
      "Gel baiting in kitchen hinges & cabinets",
      "Odorless perimeter spray for cracks & drains",
      "Child & pet-friendly certified formulation",
      "90-day pest-free service guarantee"
    ],
    packages: [
      { name: "Kitchen & Bath Shield", price: "৳1,500", desc: "Targeted cockroach & ant control" },
      { name: "Full Home Complete Shield", price: "৳2,800", desc: "All rooms + balcony + 90-day warranty" }
    ],
    faqs: [
      { q: "Do I need to empty my kitchen cabinets?", a: "For gel treatment, no! You don't even need to leave the house." }
    ]
  }
];

const TIPS_DATA = [
  {
    id: "ac-energy-saving-tips",
    title: "7 Easy Ways to Cut Your AC Electricity Bill by 30% This Summer",
    category: "Appliance Care",
    date: "Dec 02, 2026",
    readTime: "4 min read",
    author: "Engr. Tariq Hasan",
    relatedServiceId: "ac-repair-servicing",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80",
    excerpt: "Simple thermostat habits, filter cleaning schedules, and airflow tricks that keep your room cooler while saving power.",
    content: [
      "Air conditioners often account for over 50% of a household's summer electricity bill. Fortunately, you don't have to sacrifice comfort to bring those numbers down.",
      "1. Set your thermostat to 24°C–25°C (75°F–77°F): Every degree lower increases compressor energy consumption by roughly 6–8%. Pairing 24°C with a ceiling fan feels just as cool as 20°C.",
      "2. Clean indoor filters every 2 weeks: Dust-clogged filters force the blower motor to work harder and restrict cold air circulation.",
      "3. Seal window gaps & draw blinds during peak afternoon sun: Blocking direct sunlight reduces room heat gain by up to 40%.",
      "4. Schedule a professional jet-wash every 6 months: Dirt on the outdoor condenser coil prevents heat release, making the compressor run non-stop."
    ],
    keyTakeaways: [
      "Keep thermostat at 24°C–25°C with a ceiling fan on low.",
      "Rinse mesh filters every 14 days.",
      "Book a professional coil wash before peak summer."
    ]
  },
  {
    id: "electrical-safety-checklist",
    title: "Home Electrical Safety Checklist: 5 Warning Signs You Should Never Ignore",
    category: "Safety Guide",
    date: "Nov 25, 2026",
    readTime: "5 min read",
    author: "Arifur Rahman, Master Electrician",
    relatedServiceId: "electrical-wiring-repair",
    image: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=900&q=80",
    excerpt: "Flickering lights, warm outlets, and frequent breaker trips are early warnings. Learn when to call a licensed pro.",
    content: [
      "Electrical faults are one of the leading causes of preventable home hazards, yet most give clear warning signs weeks before a serious failure occurs.",
      "1. Warm or discolored wall outlets: If a socket feels warm to the touch or shows scorch marks, unplug devices immediately—loose internal wiring is creating dangerous resistance.",
      "2. Frequent MCB / breaker tripping: A breaker trips to protect your home from overload or a short circuit. Never force-reset it repeatedly without finding the cause.",
      "3. Buzzing sounds from switches or panels: Healthy wiring is completely silent. Crackling or buzzing indicates arcing.",
      "4. Flickering lights when heavy appliances start: This points to loose neutral connections or an undersized circuit."
    ],
    keyTakeaways: [
      "Never overload extension strips with heaters or ACs.",
      "Test your RCCB/ELCB safety button once a month.",
      "Call a certified electrician at the first sign of a warm outlet."
    ]
  },
  {
    id: "eco-friendly-deep-clean",
    title: "How to Keep Your Kitchen & Bathroom Germ-Free Without Harsh Chemicals",
    category: "Home & Cleaning",
    date: "Nov 18, 2026",
    readTime: "4 min read",
    author: "Nusrat Jahan, Hygiene Lead",
    relatedServiceId: "home-deep-cleaning",
    image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=900&q=80",
    excerpt: "Discover safe, non-toxic daily habits and natural descalers that protect kids, pets, and stone countertops.",
    content: [
      "Many commercial cleaners leave behind harsh fumes and chemical residues on food-prep surfaces. Switching to smart, eco-friendly routines keeps your home spotless and safe.",
      "1. Microfiber + warm water removes up to 99% of surface bacteria when used with proper wiping technique.",
      "2. Baking soda paste cuts through stubborn oven and stove grease without scratching stainless steel.",
      "3. Avoid vinegar on marble or granite: Acidic cleaners etch natural stone. Use pH-neutral stone soap instead.",
      "4. Schedule quarterly deep steam sanitization for grout lines, exhaust hoods, and upholstery."
    ],
    keyTakeaways: [
      "Color-code microfiber cloths for kitchen vs. bathroom.",
      "Never mix bleach with ammonia or vinegar.",
      "Use pH-neutral cleaners on marble and granite."
    ]
  },
  {
    id: "wifi-dead-zone-fix",
    title: "Fix Slow Wi-Fi & Dead Zones at Home: Placement & Mesh Tips",
    category: "Smart Tech",
    date: "Nov 10, 2026",
    readTime: "3 min read",
    author: "Sajid Karim, Network Specialist",
    relatedServiceId: "it-smart-home-setup",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=80",
    excerpt: "Before upgrading your internet plan, fix router placement, channel interference, and mesh node spacing.",
    content: [
      "Most people blame their internet provider for buffering, when 70% of home speed drops are caused by router placement and thick concrete walls.",
      "1. Elevate your router: Place it on a shelf 4–5 feet high in a central hallway—never inside a wooden TV cabinet or on the floor.",
      "2. Separate 2.4GHz and 5GHz bands: Use 5GHz for nearby laptops/TVs and 2.4GHz for smart bulbs or distant rooms.",
      "3. Upgrade to a Wi-Fi 6 Mesh system for multi-story homes so your phone roams seamlessly without dropping calls."
    ],
    keyTakeaways: [
      "Keep routers away from microwaves and thick mirrors.",
      "Use Ethernet backhaul for mesh nodes when possible.",
      "Reboot and update router firmware every 1–2 months."
    ]
  }
];

const GALLERY_DATA = [
  {
    id: 1,
    title: "Split AC Master Servicing & Diagnostics",
    category: "HVAC & Repair",
    location: "Gulshan 2, Dhaka",
    summary: "Complete indoor coil jet-wash, gas pressure calibration, and outdoor condenser cleaning.",
    image: "images/hero-1.jpg",
    images: [
      "images/hero-1.jpg",
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 2,
    title: "Modern Kitchen Deep Sanitization",
    category: "Cleaning",
    location: "Banani, Dhaka",
    summary: "Eco-safe hood degreasing, granite countertop polishing, and cabinet sanitization.",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 3,
    title: "Distribution Panel & Wiring Upgrade",
    category: "Electrical",
    location: "Dhanmondi, Dhaka",
    summary: "Replaced old breakers with surge-protected RCCB/MCB units and labeled all circuits.",
    image: "images/hero-2.jpg",
    images: [
      "images/hero-2.jpg",
      "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 4,
    title: "Contemporary Living Room Makeover",
    category: "Renovation",
    location: "Uttara, Dhaka",
    summary: "Dust-free sanding, damp-proof primer, and 2 coats of low-VOC washable matte paint.",
    image: "images/hero-3.jpg",
    images: [
      "images/hero-3.jpg",
      "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 5,
    title: "Smart Security & Mesh Network",
    category: "Smart Tech",
    location: "Baridhara, Dhaka",
    summary: "Dual-band Wi-Fi 6 mesh nodes with 4 HD IP cameras and mobile app remote viewing.",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=80"
    ]
  },
  {
    id: 6,
    title: "Bathroom Plumbing & Sanitary Fitting",
    category: "Plumbing",
    location: "Bashundhara R/A, Dhaka",
    summary: "Concealed mixer installation, pressure testing, and leak-free drain sealing.",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80",
    images: [
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=900&q=80"
    ]
  }
];

const REVIEWS_DATA = [
  {
    name: "Farhana Ahmed",
    role: "Homeowner, Gulshan",
    service: "Home & Office Deep Cleaning",
    rating: 5,
    comment: "Booked their 3-person deep cleaning team before Eid. They arrived right on time with eco-friendly machines, scrubbed every kitchen cabinet, bathroom tile, and window track, and left our entire apartment sparkling like brand new without any harsh chemical smell!"
  },
  {
    name: "Tanvir Mahmud",
    role: "Operations Lead, TechNova",
    service: "IT Support & Smart Home Setup",
    rating: 5,
    comment: "Our office Wi-Fi had dead zones in two meeting rooms. Their technician set up a clean mesh network, organized the patch cables neatly, and configured 4 CCTV cameras with mobile viewing in under two hours. Super professional service."
  },
  {
    name: "Nadia Islam",
    role: "Apartment Owner, Dhanmondi",
    service: "AC Repair & Master Servicing",
    rating: 5,
    comment: "Transparent pricing with zero hidden charges. The technician showed me the pressure gauge reading before and after, and my AC is cooling twice as fast now."
  },
  {
    name: "Kamrul Hasan",
    role: "Café Owner, Banani",
    service: "Certified Electrical & Wiring",
    rating: 5,
    comment: "We had an urgent breaker trip during peak hours. ProServe dispatched an electrician within 45 minutes and fixed the faulty line safely."
  },
  {
    name: "Sadia Rahman",
    role: "Apartment Owner, Uttara",
    service: "Interior & Exterior Painting",
    rating: 5,
    comment: "They masked all our furniture properly, used low-odor paint, and finished our 3-bedroom apartment makeover right on schedule."
  },
  {
    name: "Mehedi Hasan",
    role: "Homeowner, Mirpur",
    service: "Plumbing & Pipe Leak Solutions",
    rating: 5,
    comment: "Found a hidden bathroom pipe leak without breaking unnecessary tiles. Very neat work and fair pricing in Taka."
  }
];
