const boxTitles = [
  "Mailer Boxes",
  "Coloured Boxes",
  "Cap Boxes",
  "Flat Boxes",
  "Tuck In Type Boxes",
  "Pizza Boxes",
  "Printed Corrugated Boxes",
  "Long Boxes",
  "Folder Box",
  "Universal Box",
  "Available Corrugated Flutes",
  "Corrugated Display Stand",
  "Corrugated Pallet",
  "Corrugated Separator",
  "Mono Carton Boxes",
  "Corrugated Partition",
  "Corrugated Tray Box",
  "Fruit Boxes",
  "Reverse Tuck in Boxes",
  "Mobile phone/Laptop/Tablet Boxes",
  "Heavy Duty Boxes",
  "Storage Boxes",
];

const tapeItems = [
  {
    name: "Printed Tapes",
    shortDesc: "Brand-printed tapes for identity and transit security.",
    features: ["CMYK / Spot printing", "Tamper-evident cues", "Custom roll lengths"],
  },
  {
    name: "Paper Tapes",
    shortDesc: "Eco-friendly kraft paper tapes for sustainable carton sealing.",
    features: ["100% recyclable", "Good print surface", "Solid adhesion"],
  },
  {
    name: "Transparent Tapes",
    shortDesc: "High-clarity BOPP adhesive tapes for clean carton sealing.",
    features: ["Crystal clear finish", "Strong acrylic adhesive", "48mm / 72mm widths"],
  },
  {
    name: "Brown Tapes",
    shortDesc: "Standard kraft-colored BOPP tapes matched to corrugated boxes.",
    features: ["Consistent tack", "Moisture resistant", "Bulk industrial packs"],
  },
  {
    name: "Floor Marking Tape",
    shortDesc: "High-visibility PVC safety tapes for warehouse lanes and aisles.",
    features: ["Abrasion resistant", "High-contrast colors", "Clean removal"],
  },
  {
    name: "Cross Filament Tape",
    shortDesc: "Fiberglass-reinforced high-tensile tape for heavy carton bundling.",
    features: ["High tensile strength", "Tear resistant", "Heavy-duty strapping"],
  },
  {
    name: "Coloured Tapes",
    shortDesc: "Color-coded BOPP tapes for SKU sorting and warehouse identification.",
    features: ["Multiple shade options", "Strong seal", "Inventory coding"],
  },
  {
    name: "Masking Tapes",
    shortDesc: "Crepe paper masking tapes for industrial painting and surface protection.",
    features: ["Clean peel", "Heat-resistant grades", "Easy tear by hand"],
  },
  {
    name: "Special Tapes",
    shortDesc: "Application-specific industrial adhesive tapes engineered to order.",
    features: ["Custom specs", "High-temperature grades", "Industrial reliability"],
  },
];

const rollItems = [
  {
    name: "EPE Foam Rolls",
    shortDesc: "Lightweight cushioning foam rolls for scratch and impact protection.",
    features: ["Non-abrasive surface", "Water resistant", "Multiple thickness grades"],
  },
  {
    name: "Strapping Rolls",
    shortDesc: "High-strength PP strapping rolls for securing heavy cartons and pallets.",
    features: ["9mm to 19mm widths", "High break strength", "Manual & machine grades"],
  },
  {
    name: "Stretch Wrap Rolls",
    shortDesc: "Pallet stretch films engineered for tight load stability in transit.",
    features: ["Superior cling", "Puncture resistant", "High clarity"],
  },
  {
    name: "Bubble Wrap",
    shortDesc: "Air-cushioned protective wrap for fragile electronics and glass items.",
    features: ["Shock absorption", "Lightweight", "Available in 2-layer & 3-layer"],
  },
  {
    name: "Thermal (POS) Rolls",
    shortDesc: "Lint-free high-sensitivity thermal paper rolls for billing and POS printers.",
    features: ["Sharp dark print", "Jam-free core", "Standard POS widths"],
  },
  {
    name: "Shrink Wrap Rolls",
    shortDesc: "Heat-shrinkable film rolls for tamper-evident multi-pack bundling.",
    features: ["Tight contour seal", "Dust & moisture barrier", "High optical gloss"],
  },
  {
    name: "Honeycomb Rolls",
    shortDesc: "Eco-friendly kraft honeycomb paper wrap replacing plastic bubble cushioning.",
    features: ["100% biodegradable", "Interlocking hexagonal mesh", "Plastic-free cushioning"],
  },
];

const toSlug = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const productCategories = ["All", "Corrugated Boxes", "Tapes", "Rolls"];

export const productsData = [
  ...boxTitles.map((name) => ({
    slug: toSlug(name),
    name,
    category: "Corrugated Boxes",
    shortDesc: "Reliable, brand-ready corrugated packaging engineered to your specifications.",
    image: `/images/products/${toSlug(name)}.jpg`,
    fallbackImage: "/images/products/corrugated-boxes.jpg",
    features: [
      "Custom dimensions & ply options (3-Ply, 5-Ply, 7-Ply)",
      "100% recyclable kraft & virgin board grades",
      "ECT & burst-strength quality tested",
      "Flexo & offset custom brand printing available",
    ],
    specs: {
      Material: "Kraft / Corrugated Paperboard",
      Customization: "Size, Flute Profile, GSM & Print",
      Sustainability: "100% Recyclable & Renewable",
      Supply: "Bulk & Custom Orders Across Pune & Pan-India",
    },
  })),
  ...tapeItems.map((item) => ({
    slug: toSlug(item.name),
    name: item.name,
    category: "Tapes",
    shortDesc: item.shortDesc,
    image: `/images/products/${toSlug(item.name)}.jpg`,
    fallbackImage: "/images/products/industrial-tapes.jpg",
    features: item.features,
    specs: {
      Category: "Industrial Packaging Tapes",
      Customization: "Width, Micron Thickness, Length & Print",
      Application: "Carton Sealing, Bundling & Warehouse Safety",
      Supply: "Bulk Industrial Packs Available",
    },
  })),
  ...rollItems.map((item) => ({
    slug: toSlug(item.name),
    name: item.name,
    category: "Rolls",
    shortDesc: item.shortDesc,
    image: `/images/products/${toSlug(item.name)}.jpg`,
    fallbackImage: "/images/products/packaging-rolls.jpg",
    features: item.features,
    specs: {
      Category: "Protective Wrapping & Industrial Rolls",
      Customization: "Roll Width, Length, GSM / Gauge",
      Application: "Cushioning, Palletization & Transit Protection",
      Supply: "Bulk & Custom Industrial Supply",
    },
  })),
];