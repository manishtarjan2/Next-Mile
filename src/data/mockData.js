// Next Mile Mock Database
// Realistic data for major Indian Railways trains, stations, water brands, and passenger feedback.

export const trains = [
  {
    id: "12626",
    number: "12626",
    name: "Kerala Express",
    route: ["Trivandrum (TVC)", "Ernakulam (ERS)", "Coimbatore (CBE)", "Nagpur (NGP)", "Bhopal (BPL)", "Jhansi (VGLJ)", "New Delhi (NDLS)"],
    ratings: {
      pantry: { taste: 3.4, hygiene: 2.8, value: 3.0, packaging: 3.2, delivery: 4.8, total: 3.4 },
      ecatering: { taste: 4.5, hygiene: 4.4, value: 3.8, packaging: 4.3, delivery: 4.2, total: 4.2 },
      stalls: { taste: 3.6, hygiene: 2.5, value: 4.2, packaging: 2.2, delivery: 3.8, total: 3.3 }
    },
    pantryMenu: [
      { name: "Veg Thali (Rice, Dal, Roti, Paneer)", price: 80, type: "veg", rating: 3.1 },
      { name: "Non-Veg Thali (Chicken Curry, Rice, Roti)", price: 90, type: "non-veg", rating: 3.5 },
      { name: "Egg Biryani", price: 70, type: "non-veg", rating: 3.2 },
      { name: "Veg Cutlet with Bread (2 pcs)", price: 40, type: "veg", rating: 3.8 },
      { name: "Standard Tea", price: 10, type: "veg", rating: 2.9 }
    ]
  },
  {
    id: "12951",
    number: "12951",
    name: "Mumbai Rajdhani Express",
    route: ["Mumbai Central (MMCT)", "Surat (ST)", "Vadodara (BRC)", "Ratlam (RTM)", "Kota (KOTA)", "New Delhi (NDLS)"],
    ratings: {
      pantry: { taste: 4.2, hygiene: 4.3, value: 3.5, packaging: 4.4, delivery: 4.9, total: 4.3 },
      ecatering: { taste: 4.6, hygiene: 4.5, value: 3.9, packaging: 4.4, delivery: 4.5, total: 4.4 },
      stalls: { taste: 3.8, hygiene: 3.0, value: 4.0, packaging: 2.8, delivery: 4.0, total: 3.5 }
    },
    pantryMenu: [
      { name: "Premium Paneer Tikka Meal", price: 150, type: "veg", rating: 4.4 },
      { name: "Butter Chicken Rice Bowl", price: 180, type: "non-veg", rating: 4.5 },
      { name: "Continental Breakfast (Omelette/Cutlet)", price: 110, type: "veg", rating: 4.1 },
      { name: "Samosa & Chai Combo", price: 50, type: "veg", rating: 4.0 },
      { name: "Premium Mineral Water (Rail Neer)", price: 15, type: "veg", rating: 4.8 }
    ]
  },
  {
    id: "12002",
    number: "12002",
    name: "New Delhi Shatabdi Express",
    route: ["New Delhi (NDLS)", "Mathura (MTJ)", "Agra Cantt (AGC)", "Gwalior (GWL)", "Jhansi (VGLJ)", "Bhopal (BPL)"],
    ratings: {
      pantry: { taste: 4.0, hygiene: 4.1, value: 3.7, packaging: 4.2, delivery: 4.9, total: 4.2 },
      ecatering: { taste: 4.4, hygiene: 4.3, value: 3.6, packaging: 4.2, delivery: 4.4, total: 4.2 },
      stalls: { taste: 3.5, hygiene: 2.8, value: 3.9, packaging: 2.6, delivery: 3.9, total: 3.3 }
    },
    pantryMenu: [
      { name: "North Indian Veg Thali", price: 120, type: "veg", rating: 4.1 },
      { name: "Kadai Paneer & Paratha Combo", price: 110, type: "veg", rating: 4.0 },
      { name: "Masala Dosa", price: 80, type: "veg", rating: 3.9 },
      { name: "Upma & Vada", price: 70, type: "veg", rating: 3.8 }
    ]
  },
  {
    id: "22436",
    number: "22436",
    name: "Vande Bharat Express (Varanasi)",
    route: ["New Delhi (NDLS)", "Kanpur Central (CNB)", "Prayagraj Jn (PRYJ)", "Varanasi Jn (BSB)"],
    ratings: {
      pantry: { taste: 4.6, hygiene: 4.7, value: 4.0, packaging: 4.7, delivery: 4.9, total: 4.6 },
      ecatering: { taste: 4.5, hygiene: 4.4, value: 3.7, packaging: 4.3, delivery: 4.1, total: 4.2 },
      stalls: { taste: 3.4, hygiene: 2.9, value: 3.8, packaging: 2.5, delivery: 3.5, total: 3.2 }
    },
    pantryMenu: [
      { name: "Executive Kadhai Mushroom Meal", price: 220, type: "veg", rating: 4.7 },
      { name: "Mughlai Chicken Meal", price: 250, type: "non-veg", rating: 4.6 },
      { name: "Dry Fruit Kheer & Sweets Box", price: 90, type: "veg", rating: 4.8 },
      { name: "South Indian Idli-Vada Platter", price: 110, type: "veg", rating: 4.4 }
    ]
  }
];

export const stations = {
  // Trivandrum to NDLS route details
  "12626": [
    {
      name: "Trivandrum (TVC)",
      halt: 0,
      cateringVendors: [
        { name: "Kerala Kitchen", rating: 4.2, specialty: "Idiyappam & Egg Roast", minHaltTimeRequired: 0 }
      ]
    },
    {
      name: "Ernakulam (ERS)",
      halt: 5,
      cateringVendors: [
        { name: "Aryaas Veg Restaurant", rating: 4.4, specialty: "Paper Masala Dosa", minHaltTimeRequired: 10 },
        { name: "Malabar Bites", rating: 4.1, specialty: "Malabar Parotta & Beef Fry", minHaltTimeRequired: 15 }
      ]
    },
    {
      name: "Coimbatore (CBE)",
      halt: 5,
      cateringVendors: [
        { name: "Hotel Annapoorna", rating: 4.6, specialty: "Sambhar Vadai & Ghee Roast", minHaltTimeRequired: 10 },
        { name: "A2B Adyar Ananda Bhavan", rating: 4.3, specialty: "Mini South Indian Meals", minHaltTimeRequired: 5 }
      ]
    },
    {
      name: "Nagpur (NGP)",
      halt: 20,
      cateringVendors: [
        { name: "Haldiram's Express", rating: 4.7, specialty: "Nagpur Orange Barfi & Chola Bhatura", minHaltTimeRequired: 10 },
        { name: "Sree Krishna Veg", rating: 4.0, specialty: "Poha Jalebi", minHaltTimeRequired: 5 },
        { name: "Domino's Pizza", rating: 4.3, specialty: "Peppy Paneer Pizza", minHaltTimeRequired: 15 }
      ]
    },
    {
      name: "Bhopal (BPL)",
      halt: 15,
      cateringVendors: [
        { name: "Sagar Gaire", rating: 4.5, specialty: "Bhopali Veg Cheese Sandwich", minHaltTimeRequired: 10 },
        { name: "Bapu Ki Kutia", rating: 4.4, specialty: "Kadhai Paneer & Butter Roti Thali", minHaltTimeRequired: 10 }
      ]
    },
    {
      name: "Jhansi (VGLJ)",
      halt: 8,
      cateringVendors: [
        { name: "Jan Ahaar (IRCTC)", rating: 3.2, specialty: "Standard Veg Thali", minHaltTimeRequired: 5 },
        { name: "Bundelkhand Zaika", rating: 4.1, specialty: "Poori Sabzi Combo", minHaltTimeRequired: 10 }
      ]
    },
    {
      name: "New Delhi (NDLS)",
      halt: 0,
      cateringVendors: [
        { name: "Haldiram's NDLS", rating: 4.4, specialty: "Raj Kachori & Lassi", minHaltTimeRequired: 0 }
      ]
    }
  ],
  // Mumbai to NDLS route details
  "12951": [
    {
      name: "Mumbai Central (MMCT)",
      halt: 0,
      cateringVendors: [
        { name: "Tibbs Frankie", rating: 4.3, specialty: "Veg Cheese Frankie", minHaltTimeRequired: 0 }
      ]
    },
    {
      name: "Surat (ST)",
      halt: 3,
      cateringVendors: [
        { name: "Gopal Locho", rating: 4.5, specialty: "Surati Locho & Khaman", minHaltTimeRequired: 10 },
        { name: "Kailash Sweets", rating: 4.2, specialty: "Undhiyu & Puri Combo", minHaltTimeRequired: 15 }
      ]
    },
    {
      name: "Vadodara (BRC)",
      halt: 10,
      cateringVendors: [
        { name: "Jagdish Farsan", rating: 4.6, specialty: "Lilo Shev Khamani & Bhakharwadi", minHaltTimeRequired: 5 },
        { name: "Domino's Vadodara", rating: 4.2, specialty: "Margherita Pizza Trio", minHaltTimeRequired: 10 }
      ]
    },
    {
      name: "Ratlam (RTM)",
      halt: 5,
      cateringVendors: [
        { name: "Ratlam Sev Stall", rating: 4.7, specialty: "Ratlam Sev Poha & Kachori", minHaltTimeRequired: 3 }
      ]
    },
    {
      name: "Kota (KOTA)",
      halt: 10,
      cateringVendors: [
        { name: "Kota Kachori Hub", rating: 4.4, specialty: "Kota Pyaaz Kachori & Lassi", minHaltTimeRequired: 5 },
        { name: "Amar Punjabi Restaurant", rating: 4.2, specialty: "Paneer Butter Masala Thali", minHaltTimeRequired: 10 }
      ]
    },
    {
      name: "New Delhi (NDLS)",
      halt: 0,
      cateringVendors: []
    }
  ]
};

// Map default routes for trains that don't have detailed routes mapped out
stations["12002"] = [
  { name: "New Delhi (NDLS)", halt: 0, cateringVendors: [] },
  { name: "Mathura (MTJ)", halt: 2, cateringVendors: [{ name: "Brijwasi Sweets", rating: 4.6, specialty: "Mathura Peda & Kulhad Lassi", minHaltTimeRequired: 5 }] },
  { name: "Agra Cantt (AGC)", halt: 5, cateringVendors: [{ name: "Panchhi Petha", rating: 4.5, specialty: "Angoori Petha & Dalmoth", minHaltTimeRequired: 5 }] },
  { name: "Gwalior (GWL)", halt: 2, cateringVendors: [{ name: "Bahadura Sweets", rating: 4.4, specialty: "Bedai Poori & Rabri", minHaltTimeRequired: 5 }] },
  { name: "Jhansi (VGLJ)", halt: 8, cateringVendors: [{ name: "Bundelkhand Zaika", rating: 4.1, specialty: "Poori Sabzi Combo", minHaltTimeRequired: 10 }] },
  { name: "Bhopal (BPL)", halt: 0, cateringVendors: [] }
];

stations["22436"] = [
  { name: "New Delhi (NDLS)", halt: 0, cateringVendors: [] },
  { name: "Kanpur Central (CNB)", halt: 5, cateringVendors: [{ name: "Thaggu Ke Laddu", rating: 4.5, specialty: "Special Kaju Laddu & Badam Milk", minHaltTimeRequired: 5 }] },
  { name: "Prayagraj Jn (PRYJ)", halt: 5, cateringVendors: [{ name: "Hari Ram & Sons", rating: 4.3, specialty: "Prayagraj Dum Aloo & Poori", minHaltTimeRequired: 5 }] },
  { name: "Varanasi Jn (BSB)", halt: 0, cateringVendors: [] }
];

export const reviews = [
  {
    id: 1,
    passengerName: "Rajesh Kumar",
    trainNumber: "12626",
    trainName: "Kerala Express",
    date: "July 08, 2026",
    rating: 2,
    comment: "Pantry car lunch was served cold. The Paneer subji smelled sour. Water bottle was local brand, not Rail Neer! Had to throw it away.",
    category: "Pantry",
    status: "Alert"
  },
  {
    id: 2,
    passengerName: "Ananya Sharma",
    trainNumber: "12951",
    trainName: "Mumbai Rajdhani Express",
    date: "July 07, 2026",
    rating: 5,
    comment: "Ordered via E-catering from Haldiram's at Kota. Hot, fresh, and delivered right to my seat in Coach A2. Absolutely amazing service!",
    category: "E-Catering",
    status: "Verified"
  },
  {
    id: 3,
    passengerName: "Vijay Prasad",
    trainNumber: "12002",
    trainName: "New Delhi Shatabdi Express",
    date: "July 06, 2026",
    rating: 4,
    comment: "Pantry food is quite hygienic. Got warm upma and safe water. Could be slightly less oily, but overall very good compared to other trains.",
    category: "Pantry",
    status: "Verified"
  },
  {
    id: 4,
    passengerName: "Siddharth Sen",
    trainNumber: "12626",
    trainName: "Kerala Express",
    date: "July 05, 2026",
    rating: 1,
    comment: "Severely disappointed with the hygiene at Nagpur station stalls. The vendor was serving samosas without gloves, flies all over. Avoid local platform stalls!",
    category: "Stalls",
    status: "Warning"
  },
  {
    id: 5,
    passengerName: "Meera Nair",
    trainNumber: "22436",
    trainName: "Vande Bharat (Varanasi)",
    date: "July 05, 2026",
    rating: 5,
    comment: "Highly recommend the catering on this train. Food is packed in premium airtight trays. The dessert was fresh. Rail Neer water bottle seal was perfectly intact.",
    category: "Pantry",
    status: "Verified"
  }
];

export const waterBrands = [
  { id: "railneer", name: "Rail Neer (IRCTC)", purityScore: 99.2, price: 15, sealQuality: "Excellent", description: "Official IRCTC water. Most reliable and affordable. Double-sealed caps.", certified: true },
  { id: "bisleri", name: "Bisleri (Original)", purityScore: 98.5, price: 20, sealQuality: "Excellent", description: "Standard premium brand, widely sold at major e-catering points.", certified: true },
  { id: "kinley", name: "Kinley (Coca-Cola)", purityScore: 98.1, price: 20, sealQuality: "Excellent", description: "Reliable brand, available at premium station stalls.", certified: true },
  { id: "aquafina", name: "Aquafina (PepsiCo)", purityScore: 98.3, price: 20, sealQuality: "Excellent", description: "Purified drinking water with verified safety seal.", certified: true },
  { id: "local", name: "Local Fake/Unbranded (e.g. 'Bilsri', 'Kinli')", purityScore: 42.0, price: 15, sealQuality: "Poor/Broken", description: "Counterfeit water bottles. High risk of bacterial contamination. Watch for misspelled labels!", certified: false }
];

export const preloadedComplaints = [
  {
    id: "COMP-2026-9041",
    trainNumber: "12626",
    trainName: "Kerala Express",
    coach: "B3",
    berth: "42",
    type: "Spoiled Food",
    description: "The pantry lunch (Rice & Dal) served at 1:30 PM was stale and had a foul smell.",
    status: "Resolved",
    date: "July 08, 2026",
    timeline: [
      { status: "Reported", time: "01:45 PM", desc: "Complaint logged on Next Mile dashboard." },
      { status: "Notified", time: "01:52 PM", desc: "Notification routed to Train Captain & Pantry Manager." },
      { status: "Action Taken", time: "02:15 PM", desc: "Pantry manager inspected B3/42. Food replaced, batch samples sent for checking." },
      { status: "Resolved", time: "03:00 PM", desc: "Refund initiated. Penalty coupon of Rs. 100 sent to passenger." }
    ]
  },
  {
    id: "COMP-2026-9042",
    trainNumber: "12002",
    trainName: "New Delhi Shatabdi",
    coach: "C4",
    berth: "12",
    type: "Overpricing",
    description: "Stall vendor at Mathura station charged Rs. 25 for a Rs. 15 Rail Neer bottle.",
    status: "In Progress",
    date: "July 08, 2026",
    timeline: [
      { status: "Reported", time: "06:10 PM", desc: "Complaint logged with photo of the vendor." },
      { status: "Notified", time: "06:25 PM", desc: "Sent to Station Superintendent Mathura (MTJ)." },
      { status: "In Progress", time: "06:40 PM", desc: "Enquiry officer dispatched to stall MTJ-S3." }
    ]
  }
];
