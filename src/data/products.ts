export const CATEGORIES = [
  { id: 1, name: "cement", display_name: "Cement Products" },
  { id: 2, name: "steel", display_name: "Steel Products" },
  { id: 3, name: "nails", display_name: "Nails" },
  { id: 4, name: "sheets", display_name: "Sheets" },
  { id: 5, name: "tubes", display_name: "Square Tubes" },
];

export const INITIAL_PRODUCTS = [
  // Cement
  {
    id: 1,
    category_id: 1,
    name: "Simba Cement 32.5R",
    price: "KSh 550 per 50kg bag",
    description: "General purpose cement for masonry and plastering.",
    image_name: "https://drive.google.com/thumbnail?id=17lvtyFd4N2zts7HpAKf1ulOsnozznmdA&sz=w1000"
  },
  {
    id: 2,
    category_id: 1,
    name: "Simba Power Cement 42.5N",
    price: "KSh 680 per 50kg bag",
    description: "High strength cement for structural concrete.",
    image_name: "https://drive.google.com/thumbnail?id=14v7b4bxkbJi3pR9PmhJ3JAIzt_uZUj-N&sz=w1000"
  },
  // Steel
  {
    id: 3,
    category_id: 2,
    name: "D8 Steel",
    price: "KSh 450",
    description: "High tensile ribbed steel bar.",
    image_name: "https://drive.google.com/thumbnail?id=1O2ndHoTTNYcZGaK8ZSGpP-HIQudEN7z8&sz=w1000&v=1"
  },
  {
    id: 4,
    category_id: 2,
    name: "D10 Steel",
    price: "KSh 750",
    description: "High tensile ribbed steel bar.",
    image_name: "https://drive.google.com/thumbnail?id=1Mhud5MHwUddoH82_5zWzRXeHnjy1ICrU&sz=w1000"
  },
  {
    id: 5,
    category_id: 2,
    name: "D12 Steel",
    price: "KSh 950",
    description: "High tensile ribbed steel bar.",
    image_name: "https://drive.google.com/thumbnail?id=1bYuMBaD8cQWE7mTQTZdrHCAVcvSVjzNh&sz=w1000"
  },
  {
    id: 6,
    category_id: 2,
    name: "D16 Steel",
    price: "KSh 1,850",
    description: "High tensile ribbed steel bar.",
    image_name: "https://drive.google.com/thumbnail?id=1_wZLTbARPK6E-Ab06PFt9VcLA4IDR9_l&sz=w1000"
  },
  {
    id: 7,
    category_id: 2,
    name: "D20 Steel",
    price: "KSh 2,850",
    description: "High tensile ribbed steel bar.",
    image_name: "https://drive.google.com/thumbnail?id=1pI0YN2S7d_ra1XXXLtNW96gPAi5nowgV&sz=w1000"
  },
  {
    id: 8,
    category_id: 2,
    name: "Mesh BRC A610",
    price: "KSh 43,250",
    description: "Welded steel mesh for concrete reinforcement.",
    image_name: "https://drive.google.com/thumbnail?id=1Nd7Uol4SJETeSNyJk4YmUlsXhM31nu1N&sz=w1000"
  },
  {
    id: 9,
    category_id: 2,
    name: "Mesh BRC A98",
    price: "KSh 16,500",
    description: "Welded steel mesh for concrete reinforcement.",
    image_name: "https://drive.google.com/thumbnail?id=1Nd7Uol4SJETeSNyJk4YmUlsXhM31nu1N&sz=w1000"
  },
  {
    id: 10,
    category_id: 2,
    name: "Mesh BRC A142",
    price: "KSh 23,000",
    description: "Welded steel mesh for concrete reinforcement.",
    image_name: "https://drive.google.com/thumbnail?id=1ncAVYGlBnvpl4UdH5iGmaZfl0RvOVs9A&sz=w1000"
  },
  {
    id: 11,
    category_id: 2,
    name: "Mesh BRC A66",
    price: "KSh 12,500",
    description: "Welded steel mesh for concrete reinforcement.",
    image_name: "https://drive.google.com/thumbnail?id=1ncAVYGlBnvpl4UdH5iGmaZfl0RvOVs9A&sz=w1000"
  },
  {
    id: 12,
    category_id: 2,
    name: "Barbed Wire 610M",
    price: "KSh 2,800",
    description: "Galvanized barbed wire for fencing.",
    image_name: "https://drive.google.com/thumbnail?id=1hfSql5ZLX0p0sz8_aXBgmpFcDSjRm1iH&sz=w1000"
  },
  {
    id: 13,
    category_id: 2,
    name: "Hoop Iron (25kg)",
    price: "KSh 2,300",
    description: "Galvanized hoop iron for roofing.",
    image_name: "https://drive.google.com/thumbnail?id=170NDDe6qm88_fcx5njIXS9BAPiNVro5e&sz=w1000"
  },
  {
    id: 14,
    category_id: 2,
    name: "Binding Wire (25kg)",
    price: "KSh 2,200",
    description: "Quality annealed binding wire.",
    image_name: "https://drive.google.com/thumbnail?id=1-BV3irshUbwDnazoNJ1lKYkRG4eI9rqZ&sz=w1000"
  },
  // Nails
  {
    id: 15,
    category_id: 3,
    name: "Ordinary Nails",
    price: "KSh 160 per Kg",
    description: "Standard building nails.",
    image_name: "https://drive.google.com/thumbnail?id=18e2u6JfFouw_AuCBL5YpBMvj-NugPbwk&sz=w1000"
  },
  {
    id: 16,
    category_id: 3,
    name: "Roofing Nails",
    price: "KSh 220 per Kg",
    description: "Umbrella head roofing nails.",
    image_name: "https://drive.google.com/thumbnail?id=17Np1MbCec0HMNm0yWR5VDzsmdSsiqRv4&sz=w1000"
  },
  // Sheets
  {
    id: 17,
    category_id: 4,
    name: "Black Polythene Paper",
    price: "KSh 1,700",
    description: "Damp proof membrane.",
    image_name: "https://drive.google.com/thumbnail?id=1_7HNy5vCZ4w5kDNWzD1yTMISFIQBR_U6&sz=w1000"
  },
  {
    id: 18,
    category_id: 4,
    name: "Plain Sheet",
    price: "KSh 300 per m²",
    description: "Galvanized plain steel sheet.",
    image_name: "https://drive.google.com/thumbnail?id=1LFz2dFP9bMqhBv4gN1hXJRcWETfe1svz&sz=w1000"
  },
  // Tubes
  {
    id: 19,
    category_id: 5,
    name: "Square Tube 3\" × 3\" × 2.5mm",
    price: "KSh 3,600",
    description: "Structural square hollow section.",
    image_name: "https://drive.google.com/thumbnail?id=1OxzN3x_VKm2yahzKjvPwhSSnUSI7H656&sz=w1000"
  },
  {
    id: 20,
    category_id: 5,
    name: "Square Tube 4\" × 4\" × 2mm",
    price: "KSh 6,000",
    description: "Structural square hollow section.",
    image_name: "https://drive.google.com/thumbnail?id=1WPD5jrdhk7fWBZ0lMgG6K6wF1IB_QNNr&sz=w1000"
  },
  {
    id: 21,
    category_id: 5,
    name: "Square Tube 4\" × 4\" × 3mm",
    price: "KSh 6,200",
    description: "Structural square hollow section.",
    image_name: "https://drive.google.com/thumbnail?id=1WPD5jrdhk7fWBZ0lMgG6K6wF1IB_QNNr&sz=w1000"
  },
  {
    id: 22,
    category_id: 5,
    name: "Square Tube 1½\" × 1½\"",
    price: "KSh 750",
    description: "Structural square hollow section.",
    image_name: "https://drive.google.com/thumbnail?id=1zDK74alDwxaBZ8ypDR3-q67RHL7cNAvT&sz=w1000"
  },
  {
    id: 23,
    category_id: 5,
    name: "Square Tube 2\" × 2\"",
    price: "KSh 950",
    description: "Structural square hollow section.",
    image_name: "https://drive.google.com/thumbnail?id=1MCsGdmyfUPhtcW3FxrWkl-Qf00aSy110&sz=w1000"
  },
];
