/**
 * ============================================================
 *  RE-ENGINE — SITE CONFIGURATION
 * ============================================================
 *  Swap in your real phone, WhatsApp, email, address, hours,
 *  machines, prices, and services in this single file.
 *  Every section of the website updates automatically!
 */
window.SITE_CONFIG = {
  brand: {
    name: "RE-ENGINE",
    subName: "LASER & AUTOMATION",
    fullName: "RE-ENGINE Laser and Automation Solutions",
    tagline: "Certified refurbished laser machines, industrial automation repair, PLC/servo diagnostics, and precision machine rebuilds — calibrated, stress-tested, and backed by warranty.",
    heroKicker: "REVIVE  ·  UPGRADE  ·  MODERNIZE",
    heroLine1: "REVIVE.",
    heroLine2: "UPGRADE.",
    heroLine3: "MODERNIZE.",
    estYear: "2026",
    regionTag: "WORKSHOP + PAN-INDIA SUPPORT",
    coordinates: "26.9124° N, 75.7873° E",
    footerNote: "Sample contact details & prices shown — send your real details to update config.js anytime."
  },

  contact: {
    phoneDisplay: "+91 97849 22764",
    phoneHref: "+919784922764",
    // Digits only with country code (no + or spaces) for WhatsApp links
    whatsappNumber: "919784922764",
    email: "reeniginesolution@gmail.com",
    addressLine1: "Plot 14, Industrial Automation Area",
    addressLine2: "Your City, State — 302001",
    hours: "Mon – Sat  ·  10:00 AM – 8:00 PM",
    mapsUrl: "https://maps.google.com/",
    instagramUrl: "#",
    youtubeUrl: "#"
  },

  stats: [
    { value: "42-PT", label: "LASER & PLC QA CHECK" },
    { value: "6–12 MO", label: "REBUILD WARRANTY" },
    { value: "24–48 HR", label: "FAULT DIAGNOSTICS" },
    { value: "6 CORE", label: "AUTOMATION SOLUTIONS" }
  ],

  marqueeItems: [
    "MACHINE RETROFITTING",
    "PLC & HMI AUTOMATION",
    "LASER CUTTING SOLUTIONS",
    "CNC UPGRADATION",
    "INDUSTRIAL AUTOMATION",
    "TECHNICAL SUPPORT",
    "REVIVE · UPGRADE · MODERNIZE"
  ],

  productCategories: [
    { id: "all", label: "ALL ITEMS" },
    { id: "chiller", label: "CHILLERS" },
    { id: "heads", label: "CUTTING HEADS" },
    { id: "spares", label: "PROTECTIVE CAPS" },
    { id: "lenses", label: "LENSES & OPTICS" },
    { id: "nozzles", label: "NOZZLES & CERAMICS" }
  ],

  products: [
    // ==================== CHILLERS (HanLi) ====================
    {
      id: "HL-1500-CUT",
      category: "chiller",
      title: "HanLi 1500W Water Chiller for Cutting",
      grade: "CHILLER",
      price: "₹65,000",
      originalPrice: "₹78,000",
      warranty: "17% OFF",
      image: "assets/products/HL-1500-CUT.jpg",
      shortSpec: "1500W Fiber Laser Cutting · Dual-Temp Cooling",
      description: "Industrial HanLi water chiller designed for 1500W fiber laser cutting machines, providing stable dual-circuit cooling for both the laser source and cutting head.",
      specs: [
        { k: "BRAND", v: "HanLi Industrial Chiller" },
        { k: "APPLICATION", v: "1500W Fiber Laser Cutting Machine" },
        { k: "COOLING CIRCUIT", v: "Dual Temperature (Source + Cutting Head)" },
        { k: "OFFER PRICE", v: "₹65,000 (MRP ₹78,000)" },
        { k: "SUPPORT", v: "Installation Guidance & Service Support" }
      ],
      inStock: true
    },
    {
      id: "HL-2000-QG2",
      category: "chiller",
      title: "HanLi 2000W Water Chiller for Cutting HL-2000-QG2-2",
      grade: "CHILLER",
      price: "₹75,000",
      originalPrice: "₹90,000",
      warranty: "17% OFF",
      image: "assets/products/HL-2000-QG2.jpg",
      shortSpec: "Model HL-2000-QG2-2 · 2000W Fiber Cutting",
      description: "High-efficiency HanLi HL-2000-QG2-2 dual-circuit chiller built for 2000W fiber laser cutting systems with intelligent temperature control and built-in alarms.",
      specs: [
        { k: "MODEL", v: "HL-2000-QG2-2" },
        { k: "APPLICATION", v: "2000W Fiber Laser Cutting Machine" },
        { k: "PROTECTION", v: "Over-Temp, Flow & Pressure Alarms" },
        { k: "OFFER PRICE", v: "₹75,000 (MRP ₹90,000)" },
        { k: "DISPATCH", v: "Pan-India Delivery Available" }
      ],
      inStock: true
    },
    {
      id: "HL-3000-QG2",
      category: "chiller",
      title: "HanLi 3000W Water Chiller for Cutting HL-3000-QG2-2",
      grade: "CHILLER",
      price: "₹78,000",
      originalPrice: "₹93,600",
      warranty: "17% OFF",
      image: "assets/products/HL-3000-QG2.jpg",
      shortSpec: "Model HL-3000-QG2-2 · 3000W Fiber Cutting",
      description: "Heavy-duty HanLi HL-3000-QG2-2 industrial chiller engineered for 3kW fiber laser cutting setups requiring reliable 24/7 thermal stability.",
      specs: [
        { k: "MODEL", v: "HL-3000-QG2-2" },
        { k: "APPLICATION", v: "3000W Fiber Laser Cutting Machine" },
        { k: "COOLING CIRCUIT", v: "Dual Temperature Control" },
        { k: "OFFER PRICE", v: "₹78,000 (MRP ₹93,600)" },
        { k: "SUPPORT", v: "Technical Support & Spare Parts Available" }
      ],
      inStock: true
    },
    {
      id: "HL-6000-QG2",
      category: "chiller",
      title: "HanLi 6000W Water Chiller for Cutting HL-6000-QG2",
      grade: "CHILLER",
      price: "₹1,35,000",
      originalPrice: "₹1,66,000",
      warranty: "19% OFF",
      image: "assets/products/HL-6000-QG2.jpg",
      shortSpec: "Model HL-6000-QG2 · 6000W High-Power Cutting",
      description: "High-capacity HanLi HL-6000-QG2 industrial chiller built for 6kW fiber laser cutting machines with robust refrigeration compressor and flow monitoring.",
      specs: [
        { k: "MODEL", v: "HL-6000-QG2" },
        { k: "APPLICATION", v: "6000W Fiber Laser Cutting Machine" },
        { k: "COOLING CIRCUIT", v: "Dual Independent Temperature Loops" },
        { k: "OFFER PRICE", v: "₹1,35,000 (MRP ₹1,66,000)" },
        { k: "DISPATCH", v: "Pan-India Insured Freight" }
      ],
      inStock: true
    },
    {
      id: "SCHYTJ-1500",
      category: "chiller",
      title: "HanLi 1500W Water Chiller for Welding SCHYTJ-1500",
      grade: "WELDING CHILLER",
      price: "₹58,000",
      originalPrice: "₹69,200",
      warranty: "16% OFF",
      image: "assets/products/SCHYTJ-1500.jpg",
      shortSpec: "Model SCHYTJ-1500 · Handheld Laser Welding",
      description: "Compact HanLi SCHYTJ-1500 industrial chiller specifically sized for 1500W handheld fiber laser welding and cleaning machines.",
      specs: [
        { k: "MODEL", v: "SCHYTJ-1500" },
        { k: "APPLICATION", v: "1500W Fiber Laser Welding / Cleaning" },
        { k: "FORM FACTOR", v: "Compact Integrated Workshop Unit" },
        { k: "OFFER PRICE", v: "₹58,000 (MRP ₹69,200)" },
        { k: "SUPPORT", v: "After-Sales Technical Support" }
      ],
      inStock: true
    },
    {
      id: "SCHYTJ-2000",
      category: "chiller",
      title: "HanLi 2000W Water Chiller for Welding SCHYTJ-2000",
      grade: "WELDING CHILLER",
      price: "₹65,000",
      originalPrice: "₹76,400",
      warranty: "15% OFF",
      image: "assets/products/SCHYTJ-2000.jpg",
      shortSpec: "Model SCHYTJ-2000 · 2000W Laser Welding",
      description: "Dedicated HanLi SCHYTJ-2000 water chiller engineered for 2000W handheld fiber laser welding systems requiring steady cooling under continuous runs.",
      specs: [
        { k: "MODEL", v: "SCHYTJ-2000" },
        { k: "APPLICATION", v: "2000W Fiber Laser Welding Machine" },
        { k: "PROTECTION", v: "Thermal & Water Flow Alarm Safety" },
        { k: "OFFER PRICE", v: "₹65,000 (MRP ₹76,400)" },
        { k: "SUPPORT", v: "Technical Support & Servicing" }
      ],
      inStock: true
    },

    // ==================== CUTTING HEADS (Raytools & WSX) ====================
    {
      id: "RT-BM110-150",
      category: "heads",
      title: "3KW Raytools BM110 FC 2D AutoFocus Cutting Head (100:150)",
      grade: "RAYTOOLS",
      price: "₹78,000",
      originalPrice: "₹93,600",
      warranty: "17% OFF",
      image: "assets/products/RT-BM110-150.jpg",
      shortSpec: "0–3kW · AutoFocus · Focal 100:150 mm",
      description: "Raytools BM110 FC 2D auto-focusing fiber laser cutting head configured with 100:150 optics ratio for fast, clean sheet-metal cutting up to 3kW.",
      specs: [
        { k: "BRAND / MODEL", v: "Raytools BM110 FC 2D" },
        { k: "POWER RATING", v: "Up to 3 kW" },
        { k: "OPTICS RATIO", v: "100 : 150 mm" },
        { k: "FOCUS TYPE", v: "AutoFocus" },
        { k: "OFFER PRICE", v: "₹78,000 (MRP ₹93,600)" }
      ],
      inStock: true
    },
    {
      id: "RT-BM110-125",
      category: "heads",
      title: "3.3KW Raytools BM110 FC 2D AutoFocus Cutting Head (100:125)",
      grade: "RAYTOOLS",
      price: "₹78,000",
      originalPrice: "₹93,600",
      warranty: "17% OFF",
      image: "assets/products/RT-BM110-125.jpg",
      shortSpec: "0–3.3kW · AutoFocus · Focal 100:125 mm",
      description: "Raytools BM110 FC 2D auto-focus fiber laser cutting head with 100:125 focal configuration for high-speed thin to medium sheet cutting.",
      specs: [
        { k: "BRAND / MODEL", v: "Raytools BM110 FC 2D" },
        { k: "POWER RATING", v: "Up to 3.3 kW" },
        { k: "OPTICS RATIO", v: "100 : 125 mm" },
        { k: "FOCUS TYPE", v: "AutoFocus" },
        { k: "OFFER PRICE", v: "₹78,000 (MRP ₹93,600)" }
      ],
      inStock: true
    },
    {
      id: "RT-BM111-155",
      category: "heads",
      title: "Raytools BM111 0–3.3kW Auto Focusing Cutting Head (100:155)",
      grade: "RAYTOOLS",
      price: "₹1,35,000",
      originalPrice: "₹1,62,000",
      warranty: "17% OFF",
      image: "assets/products/RT-BM111-155.jpg",
      shortSpec: "0–3.3kW · AutoFocus · Focal 100:155 mm",
      description: "Precision Raytools BM111 auto-focusing fiber laser cutting head engineered with sealed optical path, quick-swap lens drawer, and high stability.",
      specs: [
        { k: "BRAND / MODEL", v: "Raytools BM111" },
        { k: "POWER RATING", v: "0 – 3.3 kW" },
        { k: "OPTICS RATIO", v: "100 : 155 mm" },
        { k: "FOCUS TYPE", v: "Auto Focusing" },
        { k: "OFFER PRICE", v: "₹1,35,000 (MRP ₹1,62,000)" }
      ],
      inStock: true
    },
    {
      id: "RT-BM111-200",
      category: "heads",
      title: "Raytools BM111 0–3.3kW Auto Focusing Cutting Head (100:200)",
      grade: "RAYTOOLS",
      price: "₹1,35,000",
      originalPrice: "₹1,62,000",
      warranty: "17% OFF",
      image: "assets/products/RT-BM111-200.jpg",
      shortSpec: "0–3.3kW · AutoFocus · Focal 100:200 mm",
      description: "Raytools BM111 0–3.3kW auto-focusing cutting head with 100:200 long focal configuration suited for thicker plate cutting and clean piercing.",
      specs: [
        { k: "BRAND / MODEL", v: "Raytools BM111" },
        { k: "POWER RATING", v: "0 – 3.3 kW" },
        { k: "OPTICS RATIO", v: "100 : 200 mm" },
        { k: "FOCUS TYPE", v: "Auto Focusing" },
        { k: "OFFER PRICE", v: "₹1,35,000 (MRP ₹1,62,000)" }
      ],
      inStock: true
    },
    {
      id: "RT-BM06K",
      category: "heads",
      title: "Raytools BM06K 0–6kW Fiber Laser Cutting Head (100:200)",
      grade: "RAYTOOLS 6KW",
      price: "₹1,55,000",
      originalPrice: "₹1,86,000",
      warranty: "17% OFF",
      image: "assets/products/RT-BM06K.jpg",
      shortSpec: "0–6kW High-Power · Focal 100:200 mm",
      description: "Industrial Raytools BM06K fiber laser cutting head rated up to 6kW with high-power cooling channels, multi-protective lenses, and precision autofocus.",
      specs: [
        { k: "BRAND / MODEL", v: "Raytools BM06K" },
        { k: "POWER RATING", v: "0 – 6 kW" },
        { k: "OPTICS RATIO", v: "100 : 200 mm" },
        { k: "COOLING", v: "Enhanced Water Cooling System" },
        { k: "OFFER PRICE", v: "₹1,55,000 (MRP ₹1,86,000)" }
      ],
      inStock: true
    },
    {
      id: "WSX-KC15",
      category: "heads",
      title: "0–2kW WSX KC15 Fiber Laser Cutting Head",
      grade: "WSX",
      price: "₹50,000",
      originalPrice: "₹60,000",
      warranty: "17% OFF",
      image: "assets/products/WSX-KC15.jpg",
      shortSpec: "0–2kW · Compact Sealed Head · Cost-Effective",
      description: "Compact and dependable WSX KC15 fiber laser cutting head built for 0–2kW machines with straightforward maintenance and sharp cutting accuracy.",
      specs: [
        { k: "BRAND / MODEL", v: "WSX KC15" },
        { k: "POWER RATING", v: "0 – 2 kW" },
        { k: "INTERFACE", v: "Standard QBH Connector" },
        { k: "OFFER PRICE", v: "₹50,000 (MRP ₹60,000)" },
        { k: "SUPPORT", v: "Optics & Alignment Service Available" }
      ],
      inStock: true
    },
    {
      id: "WSX-NC30E-125",
      category: "heads",
      title: "0–3kW WSX NC30E Auto Focus Cutting Head (100:125)",
      grade: "WSX",
      price: "₹78,000",
      originalPrice: "₹93,600",
      warranty: "17% OFF",
      image: "assets/products/WSX-NC30E-125.jpg",
      shortSpec: "0–3kW · AutoFocus · Focal 100:125 mm",
      description: "WSX NC30E auto-focus fiber laser cutting head featuring fast motorized focusing, drawer-type protective lens housing, and 100:125 optics ratio.",
      specs: [
        { k: "BRAND / MODEL", v: "WSX NC30E" },
        { k: "POWER RATING", v: "0 – 3 kW" },
        { k: "OPTICS RATIO", v: "100 : 125 mm" },
        { k: "FOCUS TYPE", v: "Auto Focus" },
        { k: "OFFER PRICE", v: "₹78,000 (MRP ₹93,600)" }
      ],
      inStock: true
    },
    {
      id: "WSX-NC30E-150",
      category: "heads",
      title: "0–3kW WSX NC30E Auto Focus Cutting Head (100:150)",
      grade: "WSX",
      price: "₹78,000",
      originalPrice: "₹93,600",
      warranty: "17% OFF",
      image: "assets/products/WSX-NC30E-150.jpg",
      shortSpec: "0–3kW · AutoFocus · Focal 100:150 mm",
      description: "WSX NC30E auto-focus fiber laser cutting head configured with 100:150 focal length for versatile metal fabrication up to 3kW.",
      specs: [
        { k: "BRAND / MODEL", v: "WSX NC30E" },
        { k: "POWER RATING", v: "0 – 3 kW" },
        { k: "OPTICS RATIO", v: "100 : 150 mm" },
        { k: "FOCUS TYPE", v: "Auto Focus" },
        { k: "OFFER PRICE", v: "₹78,000 (MRP ₹93,600)" }
      ],
      inStock: true
    },
    {
      id: "WSX-NC63A",
      category: "heads",
      title: "0–6kW WSX NC63A Fiber Laser Cutting Head",
      grade: "WSX 6KW",
      price: "₹1,50,000",
      originalPrice: "₹1,80,000",
      warranty: "17% OFF",
      image: "assets/products/WSX-NC63A.jpg",
      shortSpec: "0–6kW High-Power · Heavy-Duty Auto Focus",
      description: "WSX NC63A heavy-duty fiber laser cutting head rated for up to 6kW laser sources with superior cooling and multiple protective glass shields.",
      specs: [
        { k: "BRAND / MODEL", v: "WSX NC63A" },
        { k: "POWER RATING", v: "0 – 6 kW" },
        { k: "PROTECTION", v: "Multi-Window Sealed Optical Design" },
        { k: "OFFER PRICE", v: "₹1,50,000 (MRP ₹1,80,000)" },
        { k: "SUPPORT", v: "Installation & Spares Available" }
      ],
      inStock: true
    },

    // ==================== LASER SOURCE SPARE PARTS (Protective Caps) ====================
    {
      id: "CAP-RC-3KW",
      category: "spares",
      title: "Protective Cap for 0–3kW Raycus Fiber Laser",
      grade: "RAYCUS SPARE",
      price: "₹8,500",
      originalPrice: "₹10,200",
      warranty: "17% OFF",
      image: "assets/products/CAP-RC-3KW.jpg",
      shortSpec: "0–3kW Raycus QBH Quartz Protective Cap",
      description: "Precision replacement QBH quartz protective cap engineered for 0–3kW Raycus fiber laser sources to safeguard the fiber output crystal from dust and burns.",
      specs: [
        { k: "COMPATIBILITY", v: "0 – 3 kW Raycus Fiber Laser Source" },
        { k: "TYPE", v: "QBH Output Protective Cap" },
        { k: "OFFER PRICE", v: "₹8,500 (MRP ₹10,200)" },
        { k: "SUPPORT", v: "Exact Match via Source Photo / Label" }
      ],
      inStock: true
    },
    {
      id: "CAP-RC-6KW",
      category: "spares",
      title: "Protective Cap for 0–6kW Raycus Fiber Laser",
      grade: "RAYCUS SPARE",
      price: "₹10,000",
      originalPrice: "₹12,000",
      warranty: "17% OFF",
      image: "assets/products/CAP-RC-6KW.jpg",
      shortSpec: "0–6kW Raycus QBH Quartz Protective Cap",
      description: "High-power quartz protective cap built for 0–6kW Raycus fiber laser sources ensuring reliable beam transmission and clean output protection.",
      specs: [
        { k: "COMPATIBILITY", v: "0 – 6 kW Raycus Fiber Laser Source" },
        { k: "TYPE", v: "QBH Output Protective Cap" },
        { k: "OFFER PRICE", v: "₹10,000 (MRP ₹12,000)" },
        { k: "SUPPORT", v: "Technical Support & Replacement Help" }
      ],
      inStock: true
    },
    {
      id: "CAP-RC-15KW",
      category: "spares",
      title: "Protective Cap for 12–15kW Raycus Fiber Laser",
      grade: "RAYCUS 15KW",
      price: "₹15,000",
      originalPrice: "₹18,000",
      warranty: "17% OFF",
      image: "assets/products/CAP-RC-15KW.jpg",
      shortSpec: "12–15kW High-Power Raycus Protective Cap",
      description: "Ultra-high-power replacement protective cap designed for 12–15kW Raycus fiber laser cutting sources.",
      specs: [
        { k: "COMPATIBILITY", v: "12 – 15 kW Raycus Fiber Laser Source" },
        { k: "TYPE", v: "High-Power Output Protective Cap" },
        { k: "OFFER PRICE", v: "₹15,000 (MRP ₹18,000)" },
        { k: "DISPATCH", v: "Pan-India Express Shipping" }
      ],
      inStock: true
    },

    // ==================== LENS ASSEMBLIES & FOCUS / COLLIMATING LENSES ====================
    {
      id: "ASM-NC30E-D30F100",
      category: "lenses",
      title: "NC30E D30F100 Collimating Lens Assembly",
      grade: "ASSEMBLY",
      price: "₹5,000",
      originalPrice: "₹6,000",
      warranty: "17% OFF",
      image: "assets/products/ASM-NC30E-D30F100.jpg",
      shortSpec: "WSX NC30E · Diameter 30mm · Focal 100mm",
      description: "Ready-to-mount collimating lens assembly for WSX NC30E fiber laser cutting heads — precision-sealed for quick, dust-free optical replacement.",
      specs: [
        { k: "MODEL", v: "NC30E D30F100 Collimating Assembly" },
        { k: "DIAMETER / FL", v: "30 mm / F100 mm" },
        { k: "OFFER PRICE", v: "₹5,000 (MRP ₹6,000)" }
      ],
      inStock: true
    },
    {
      id: "ASM-NC30E-D30F150",
      category: "lenses",
      title: "NC30E D30F150 Focus Lens Assembly",
      grade: "ASSEMBLY",
      price: "₹5,000",
      originalPrice: "₹6,000",
      warranty: "17% OFF",
      image: "assets/products/ASM-NC30E-D30F150.jpg",
      shortSpec: "WSX NC30E · Diameter 30mm · Focal 150mm",
      description: "Complete focus lens assembly cartridge for WSX NC30E cutting heads providing sharp beam convergence and easy swap maintenance.",
      specs: [
        { k: "MODEL", v: "NC30E D30F150 Focus Assembly" },
        { k: "DIAMETER / FL", v: "30 mm / F150 mm" },
        { k: "OFFER PRICE", v: "₹5,000 (MRP ₹6,000)" }
      ],
      inStock: true
    },
    {
      id: "CL-D30F100",
      category: "lenses",
      title: "Collimating Lens D30F100",
      grade: "OPTICS",
      price: "₹2,800",
      originalPrice: "₹3,360",
      warranty: "17% OFF",
      image: "assets/products/CL-D30F100.jpg",
      shortSpec: "Diameter 30mm · Focal 100mm · 1064nm",
      description: "Precision optical-grade quartz collimating lens D30F100 with low-absorption AR coating for stable fiber beam alignment.",
      specs: [
        { k: "SIZE", v: "D30 × F100 mm" },
        { k: "WAVELENGTH", v: "1064 nm Fiber Laser" },
        { k: "OFFER PRICE", v: "₹2,800 (MRP ₹3,360)" }
      ],
      inStock: true
    },
    {
      id: "CL-D37F100",
      category: "lenses",
      title: "Collimating Lens D37F100",
      grade: "HIGH-POWER",
      price: "₹11,500",
      originalPrice: "₹13,800",
      warranty: "17% OFF",
      image: "assets/products/CL-D37F100.jpg",
      shortSpec: "Diameter 37mm · Focal 100mm · High-Power",
      description: "Large-aperture high-power D37F100 collimating lens engineered for minimal thermal focus shift in demanding fiber laser cutting heads.",
      specs: [
        { k: "SIZE", v: "D37 × F100 mm" },
        { k: "APPLICATION", v: "High-Power Fiber Cutting Heads" },
        { k: "OFFER PRICE", v: "₹11,500 (MRP ₹13,800)" }
      ],
      inStock: true
    },
    {
      id: "FL-D30F125",
      category: "lenses",
      title: "Focus Lens D30F125",
      grade: "OPTICS",
      price: "₹2,800",
      originalPrice: "₹3,360",
      warranty: "17% OFF",
      image: "assets/products/FL-D30F125.jpg",
      shortSpec: "Diameter 30mm · Focal 125mm · 1064nm",
      description: "Optical-grade D30F125 focus lens delivering crisp spot size and fast cutting speeds across thin and medium gauge sheets.",
      specs: [
        { k: "SIZE", v: "D30 × F125 mm" },
        { k: "WAVELENGTH", v: "1064 nm Fiber Laser" },
        { k: "OFFER PRICE", v: "₹2,800 (MRP ₹3,360)" }
      ],
      inStock: true
    },
    {
      id: "FL-D30F155",
      category: "lenses",
      title: "Focus Lens D30F155",
      grade: "OPTICS",
      price: "₹2,800",
      originalPrice: "₹3,360",
      warranty: "17% OFF",
      image: "assets/products/FL-D30F155.jpg",
      shortSpec: "Diameter 30mm · Focal 155mm · 1064nm",
      description: "Precision D30F155 focusing lens offering balanced depth of focus and smooth edge finish for general industrial cutting.",
      specs: [
        { k: "SIZE", v: "D30 × F155 mm" },
        { k: "WAVELENGTH", v: "1064 nm Fiber Laser" },
        { k: "OFFER PRICE", v: "₹2,800 (MRP ₹3,360)" }
      ],
      inStock: true
    },
    {
      id: "FL-D37F200",
      category: "lenses",
      title: "Focus Lens D37F200",
      grade: "HIGH-POWER",
      price: "₹11,500",
      originalPrice: "₹13,800",
      warranty: "17% OFF",
      image: "assets/products/FL-D37F200.jpg",
      shortSpec: "Diameter 37mm · Focal 200mm · High-Power",
      description: "High-power D37F200 focusing lens engineered for thick-plate cutting with superior thermal stability and low optical loss.",
      specs: [
        { k: "SIZE", v: "D37 × F200 mm" },
        { k: "APPLICATION", v: "High-Power Thick Plate Cutting" },
        { k: "OFFER PRICE", v: "₹11,500 (MRP ₹13,800)" }
      ],
      inStock: true
    },

    // ==================== PROTECTIVE LENSES (ALL 13 SIZES) ====================
    {
      id: "PL-24.9-1.5",
      category: "lenses",
      title: "Protective Lens 24.9×1.5 mm (Raytools BT240S/BM109/BM110/BM111)",
      grade: "PROTECTIVE",
      price: "₹200",
      originalPrice: "₹238",
      warranty: "16% OFF",
      image: "assets/products/PL-24.9-1.5.jpg",
      shortSpec: "24.9 × 1.5 mm · AR Coated · 1064nm",
      description: "Fused-silica protective window 24.9×1.5 mm compatible with Raytools BT240S, BM109, BM110, and BM111 cutting heads.",
      specs: [
        { k: "DIMENSIONS", v: "24.9 × 1.5 mm" },
        { k: "COMPATIBLE HEADS", v: "Raytools BT240S / BM109 / BM110 / BM111" },
        { k: "OFFER PRICE", v: "₹200 (MRP ₹238)" }
      ],
      inStock: true
    },
    {
      id: "PL-27.9-4.1",
      category: "lenses",
      title: "Protective Lens 27.9×4.1 mm (BM111 / BM110 / BT240S)",
      grade: "PROTECTIVE",
      price: "₹200",
      originalPrice: "₹238",
      warranty: "16% OFF",
      image: "assets/products/PL-27.9-4.1.jpg",
      shortSpec: "27.9 × 4.1 mm · High Transmittance",
      description: "Laser protective window 27.9×4.1 mm engineered for BM111, BM110, and BT240S fiber laser cutting heads.",
      specs: [
        { k: "DIMENSIONS", v: "27.9 × 4.1 mm" },
        { k: "COMPATIBLE HEADS", v: "BM111 / BM110 / BT240S" },
        { k: "OFFER PRICE", v: "₹200 (MRP ₹238)" }
      ],
      inStock: true
    },
    {
      id: "PL-30-5",
      category: "lenses",
      title: "30×5 mm Glass Laser Protective Window",
      grade: "PROTECTIVE",
      price: "₹200",
      originalPrice: "₹238",
      warranty: "16% OFF",
      image: "assets/products/PL-30-5.jpg",
      shortSpec: "30 × 5 mm · 1064nm Fiber Cutting Window",
      description: "Standard 30×5 mm AR-coated laser cutting protective glass window shielding internal focusing lenses from spatter and debris.",
      specs: [
        { k: "DIMENSIONS", v: "30 × 5 mm" },
        { k: "OFFER PRICE", v: "₹200 (MRP ₹238)" }
      ],
      inStock: true
    },
    {
      id: "PL-22.35-4.1",
      category: "lenses",
      title: "22.35×4.1 mm Fiber Laser Protective Lens",
      grade: "PROTECTIVE",
      price: "₹200",
      originalPrice: "₹238",
      warranty: "16% OFF",
      image: "assets/products/PL-22.35-4.1.jpg",
      shortSpec: "22.35 × 4.1 mm · Quartz AR-Coated",
      description: "Precision 22.35×4.1 mm fiber laser protective window coated for high damage threshold and minimal beam loss.",
      specs: [
        { k: "DIMENSIONS", v: "22.35 × 4.1 mm" },
        { k: "OFFER PRICE", v: "₹200 (MRP ₹238)" }
      ],
      inStock: true
    },
    {
      id: "PL-34-5-10K",
      category: "lenses",
      title: "34×5 mm Protective Lens (10000W · 1064nm)",
      grade: "10KW",
      price: "₹200",
      originalPrice: "₹236",
      warranty: "15% OFF",
      image: "assets/products/PL-34-5-10K.jpg",
      shortSpec: "34 × 5 mm · Rated up to 10kW",
      description: "34×5 mm AR-coated 1064nm fiber laser protective lens suitable for cutting heads up to 10000W.",
      specs: [
        { k: "DIMENSIONS", v: "34 × 5 mm" },
        { k: "POWER RATING", v: "Up to 10,000W (1064nm)" },
        { k: "OFFER PRICE", v: "₹200 (MRP ₹236)" }
      ],
      inStock: true
    },
    {
      id: "PL-34-5-15K",
      category: "lenses",
      title: "34×5 mm Protective Lens (15000W · 1064nm)",
      grade: "15KW",
      price: "₹230",
      originalPrice: "₹272",
      warranty: "15% OFF",
      image: "assets/products/PL-34-5-15K.jpg",
      shortSpec: "34 × 5 mm · Rated up to 15kW",
      description: "High-grade 34×5 mm quartz protective window engineered for up to 15000W 1064nm fiber cutting heads.",
      specs: [
        { k: "DIMENSIONS", v: "34 × 5 mm" },
        { k: "POWER RATING", v: "Up to 15,000W (1064nm)" },
        { k: "OFFER PRICE", v: "₹230 (MRP ₹272)" }
      ],
      inStock: true
    },
    {
      id: "PL-34-5-30K",
      category: "lenses",
      title: "34×5 mm Protective Lens (30000W · 1064nm)",
      grade: "30KW",
      price: "₹430",
      originalPrice: "₹516",
      warranty: "17% OFF",
      image: "assets/products/PL-34-5-30K.jpg",
      shortSpec: "34 × 5 mm · Ultra High-Power 30kW",
      description: "Ultra-low-absorption 34×5 mm protective lens rated for high-power cutting heads up to 30000W.",
      specs: [
        { k: "DIMENSIONS", v: "34 × 5 mm" },
        { k: "POWER RATING", v: "Up to 30,000W (1064nm)" },
        { k: "OFFER PRICE", v: "₹430 (MRP ₹516)" }
      ],
      inStock: true
    },
    {
      id: "PL-37-7-10K",
      category: "lenses",
      title: "37×7 mm Protective Lens (10000W · 1064nm)",
      grade: "10KW",
      price: "₹310",
      originalPrice: "₹348",
      warranty: "11% OFF",
      image: "assets/products/PL-37-7-10K.jpg",
      shortSpec: "37 × 7 mm · Rated up to 10kW",
      description: "Heavy-duty 37×7 mm protective lens engineered for 1064nm high-power cutting heads up to 10000W.",
      specs: [
        { k: "DIMENSIONS", v: "37 × 7 mm" },
        { k: "POWER RATING", v: "Up to 10,000W (1064nm)" },
        { k: "OFFER PRICE", v: "₹310 (MRP ₹348)" }
      ],
      inStock: true
    },
    {
      id: "PL-37-7-20K",
      category: "lenses",
      title: "37×7 mm Protective Lens (20000W · 1064nm)",
      grade: "20KW",
      price: "₹350",
      originalPrice: "₹408",
      warranty: "14% OFF",
      image: "assets/products/PL-37-7-20K.jpg",
      shortSpec: "37 × 7 mm · Rated up to 20kW",
      description: "High-damage-threshold 37×7 mm quartz window for fiber laser cutting heads up to 20000W.",
      specs: [
        { k: "DIMENSIONS", v: "37 × 7 mm" },
        { k: "POWER RATING", v: "Up to 20,000W (1064nm)" },
        { k: "OFFER PRICE", v: "₹350 (MRP ₹408)" }
      ],
      inStock: true
    },
    {
      id: "PL-37-7-30K",
      category: "lenses",
      title: "37×7 mm Protective Lens (30000W · 1064nm)",
      grade: "30KW",
      price: "₹450",
      originalPrice: "₹560",
      warranty: "20% OFF",
      image: "assets/products/PL-37-7-30K.jpg",
      shortSpec: "37 × 7 mm · Ultra High-Power 30kW",
      description: "Flagship 37×7 mm ultra-high-power AR-coated protective glass for cutting systems up to 30000W.",
      specs: [
        { k: "DIMENSIONS", v: "37 × 7 mm" },
        { k: "POWER RATING", v: "Up to 30,000W (1064nm)" },
        { k: "OFFER PRICE", v: "₹450 (MRP ₹560)" }
      ],
      inStock: true
    },
    {
      id: "PL-W-20-3",
      category: "lenses",
      title: "20×3 mm Protective Lens for Welding Head",
      grade: "WELDING",
      price: "₹180",
      originalPrice: "₹210",
      warranty: "14% OFF",
      image: "assets/products/PL-W-20-3.jpg",
      shortSpec: "20 × 3 mm · Handheld Welding Head",
      description: "Compact 20×3 mm protective glass window designed for handheld fiber laser welding heads.",
      specs: [
        { k: "DIMENSIONS", v: "20 × 3 mm" },
        { k: "APPLICATION", v: "Fiber Laser Welding Head" },
        { k: "OFFER PRICE", v: "₹180 (MRP ₹210)" }
      ],
      inStock: true
    },
    {
      id: "PL-W-20-2",
      category: "lenses",
      title: "20×2 mm Protective Lens for Welding Head",
      grade: "WELDING",
      price: "₹180",
      originalPrice: "₹210",
      warranty: "14% OFF",
      image: "assets/products/PL-W-20-2.jpg",
      shortSpec: "20 × 2 mm · Handheld Welding Head",
      description: "High-transmittance 20×2 mm protective lens for handheld fiber laser welding guns.",
      specs: [
        { k: "DIMENSIONS", v: "20 × 2 mm" },
        { k: "APPLICATION", v: "Fiber Laser Welding Head" },
        { k: "OFFER PRICE", v: "₹180 (MRP ₹210)" }
      ],
      inStock: true
    },
    {
      id: "PL-W-18-2",
      category: "lenses",
      title: "18×2 mm Protective Lens for Welding Head",
      grade: "WELDING",
      price: "₹180",
      originalPrice: "₹210",
      warranty: "14% OFF",
      image: "assets/products/PL-W-18-2.jpg",
      shortSpec: "18 × 2 mm · Handheld Welding Head",
      description: "Replacement 18×2 mm AR-coated protective lens tailored for compact fiber laser welding heads.",
      specs: [
        { k: "DIMENSIONS", v: "18 × 2 mm" },
        { k: "APPLICATION", v: "Fiber Laser Welding Head" },
        { k: "OFFER PRICE", v: "₹180 (MRP ₹210)" }
      ],
      inStock: true
    },

    // ==================== NOZZLES, CERAMIC RINGS, CABLES & CLEANING TOOLS ====================
    {
      id: "NZ-D28-SGL",
      category: "nozzles",
      title: "Single-Layer D28 Series Laser Nozzles",
      grade: "NOZZLE",
      price: "₹200",
      originalPrice: "₹238",
      warranty: "16% OFF",
      image: "assets/products/NZ-D28-SGL.jpg",
      shortSpec: "Sizes: 1.0 / 1.2 / 1.5 / 2.0 / 2.5 / 3.0 / 4.0 mm",
      description: "Precision D28 single-layer copper cutting nozzles for nitrogen & air cutting of stainless steel and aluminum. All orifice diameters available.",
      specs: [
        { k: "SERIES", v: "D28 Single-Layer" },
        { k: "AVAILABLE SIZES", v: "1.0, 1.2, 1.5, 2.0, 2.5, 3.0, 4.0 mm" },
        { k: "OFFER PRICE", v: "₹200 each (MRP ₹238)" }
      ],
      inStock: true
    },
    {
      id: "NZ-D28-DBL",
      category: "nozzles",
      title: "Double-Layer D28 Series Laser Nozzles",
      grade: "NOZZLE",
      price: "₹210",
      originalPrice: "₹248",
      warranty: "15% OFF",
      image: "assets/products/NZ-D28-DBL.jpg",
      shortSpec: "Sizes: 1.2 / 1.5 / 2.0 / 2.5 / 3.0 mm",
      description: "D28 double-layer laser cutting nozzles built for high-speed oxygen cutting of mild steel with smooth, clean gas flow.",
      specs: [
        { k: "SERIES", v: "D28 Double-Layer" },
        { k: "AVAILABLE SIZES", v: "1.2, 1.5, 2.0, 2.5, 3.0 mm" },
        { k: "OFFER PRICE", v: "₹210 each (MRP ₹248)" }
      ],
      inStock: true
    },
    {
      id: "NZ-D32-DBL",
      category: "nozzles",
      title: "Double-Layer D32 Series Laser Nozzles",
      grade: "NOZZLE",
      price: "₹210",
      originalPrice: "₹248",
      warranty: "15% OFF",
      image: "assets/products/NZ-D32-DBL.jpg",
      shortSpec: "Sizes: 1.0 / 1.2 / 1.5 / 2.0 / 2.5 / 3.0 / 4.0 / 4.5 / 5.0 mm",
      description: "Heavy-duty D32 double-layer copper nozzles for high-power oxygen cutting across thin to thick steel plates.",
      specs: [
        { k: "SERIES", v: "D32 Double-Layer" },
        { k: "AVAILABLE SIZES", v: "1.0, 1.2, 1.5, 2.0, 2.5, 3.0, 4.0, 4.5, 5.0 mm" },
        { k: "OFFER PRICE", v: "₹210 each (MRP ₹248)" }
      ],
      inStock: true
    },
    {
      id: "CR-D28",
      category: "nozzles",
      title: "D28 Laser Nozzle Ceramic Ring",
      grade: "CERAMIC RING",
      price: "₹200",
      originalPrice: "₹238",
      warranty: "16% OFF",
      image: "assets/products/CR-D28.jpg",
      shortSpec: "D28 Fiber Laser Cutting Head Ceramic Body",
      description: "High-density thermal-shock-resistant D28 ceramic ring providing accurate capacitive height signal transfer.",
      specs: [
        { k: "SIZE", v: "D28 Standard" },
        { k: "APPLICATION", v: "Fiber Laser Cutting Heads" },
        { k: "OFFER PRICE", v: "₹200 (MRP ₹238)" }
      ],
      inStock: true
    },
    {
      id: "CR-D32",
      category: "nozzles",
      title: "D32 Laser Nozzle Ceramic Ring",
      grade: "CERAMIC RING",
      price: "₹200",
      originalPrice: "₹238",
      warranty: "16% OFF",
      image: "assets/products/CR-D32.jpg",
      shortSpec: "D32 Fiber Laser Cutting Head Ceramic Body",
      description: "Precision D32 ceramic ring nozzle holder engineered for stable stand-off sensing and collision protection.",
      specs: [
        { k: "SIZE", v: "D32 Standard" },
        { k: "APPLICATION", v: "Fiber Laser Cutting Heads" },
        { k: "OFFER PRICE", v: "₹200 (MRP ₹238)" }
      ],
      inStock: true
    },
    {
      id: "SC-QUICK-PLUG",
      category: "nozzles",
      title: "Sensing Line Quick Plug Thread (Sensor Cable)",
      grade: "CABLE",
      price: "₹780",
      originalPrice: "₹936",
      warranty: "17% OFF",
      image: "assets/products/SC-QUICK-PLUG.jpg",
      shortSpec: "Shielded Height Sensor Cable · Quick-Plug Thread",
      description: "Low-noise coaxial sensing line with quick-plug threaded connector linking the cutting head ceramic ring to the capacitive height amplifier.",
      specs: [
        { k: "TYPE", v: "Quick-Plug Thread Sensing Line" },
        { k: "FUNCTION", v: "Capacitive Height Sensor Signal Transfer" },
        { k: "OFFER PRICE", v: "₹780 (MRP ₹936)" }
      ],
      inStock: true
    },
    {
      id: "TOOL-SWAB",
      category: "nozzles",
      title: "Optical Cleaning Swab",
      grade: "CLEANING TOOL",
      price: "₹300",
      originalPrice: "₹360",
      warranty: "17% OFF",
      image: "assets/products/TOOL-SWAB.jpg",
      shortSpec: "Lint-Free Cleanroom Swab for Laser Optics",
      description: "Precision low-residue cleaning swabs designed to safely clean protective windows, focus lenses, and collimating optics without scratching AR coatings.",
      specs: [
        { k: "TYPE", v: "Cleanroom Lint-Free Optical Swab" },
        { k: "APPLICATION", v: "Fiber Laser Lenses & Protective Windows" },
        { k: "OFFER PRICE", v: "₹300 (MRP ₹360)" }
      ],
      inStock: true
    }
  ],

  services: [
    {
      index: "01",
      icon: "retrofit",
      title: "MACHINE RETROFITTING",
      description: "Revive aging industrial machines with fresh wiring, linear guides, servo drives, safety interlocks, and modern control architecture — extending service life at a fraction of new-machine cost."
    },
    {
      index: "02",
      icon: "plc",
      title: "PLC & HMI AUTOMATION",
      description: "Custom PLC programming, touchscreen HMI design, panel integration, I/O upgrades, and component-level repair for reliable automated production control."
    },
    {
      index: "03",
      icon: "laser",
      title: "LASER CUTTING SOLUTIONS",
      description: "Refurbished fiber & CO₂ laser systems, laser head & source diagnostics, precision beam alignment, optics replacement, PSU repair, and chiller servicing."
    },
    {
      index: "04",
      icon: "cnc",
      title: "CNC UPGRADATION",
      description: "Modernize legacy CNC controllers, motion cards, VFD spindles, and electrical cabinets for faster cycle times, tighter tolerances, and easier operator control."
    },
    {
      index: "05",
      icon: "industrial",
      title: "INDUSTRIAL AUTOMATION",
      description: "End-to-end automation engineering for factories and workshops — sensors, servo motion axes, conveyor synchronization, panel builds, and line modernization."
    },
    {
      index: "06",
      icon: "support",
      title: "TECHNICAL SUPPORT",
      description: "Responsive fault diagnostics, remote troubleshooting, spare-parts matching, preventive maintenance (AMC), and on-site commissioning support to minimize downtime."
    }
  ],

  process: [
    {
      step: "STEP 01",
      title: "INSPECT & DIAGNOSE",
      text: "Send your machine/drive details or drop it at our workshop. We run power-output, insulation, encoder, and thermal diagnostics within 24–48 hours."
    },
    {
      step: "STEP 02",
      title: "CLEAR ESTIMATE",
      text: "You get a transparent breakdown of the fault, replacement parts, calibration scope, lead time, and cost before any repair work starts."
    },
    {
      step: "STEP 03",
      title: "RE-ENGINEER & REBUILD",
      text: "Precision component-level repair, fresh optics or wear parts, neat ferruled wiring, firmware backup, and mechanical re-alignment."
    },
    {
      step: "STEP 04",
      title: "TEST & WARRANTY",
      text: "Every machine or drive clears our 42-point load and alignment run, then ships with a test report and written 6–12 month warranty."
    }
  ],

  checklist: [
    "Laser power-meter output stability & beam-profile audit",
    "Optical path, mirrors, focal lens & protective window check",
    "IGBT, DC bus capacitor & power-rail insulation testing",
    "Servo encoder alignment & closed-loop torque run",
    "PLC I/O switching, Modbus comms & HMI touch calibration",
    "Linear rail backlash, belt tension & gantry squareness check",
    "Industrial chiller flow rate, cooling delta & pump load test",
    "Safety interlocks, E-stop circuit & continuous burn-in run"
  ],

  gallery: [
    {
      image: "assets/gallery-lab.jpg",
      tag: "LAB 01 // BOARD & OPTICS",
      title: "Precision Electronics & Optics Bench",
      caption: "Oscilloscope diagnostics, component-level drive repair, and precision laser control card testing."
    },
    {
      image: "assets/prod-server.jpg",
      tag: "BAY 02 // LASER & RACK",
      title: "Fiber, CO₂ & Controller Rebuilds",
      caption: "Complete mechanical alignment, optical cleaning, and output power verification before customer delivery."
    },
    {
      image: "assets/prod-workstation.jpg",
      tag: "BENCH 03 // AUTOMATION",
      title: "PLC, HMI & Servo Drive Testing",
      caption: "Closed-loop load rigs verifying refurbished drives, inverters, and controllers under continuous duty."
    }
  ],

  faqs: [
    {
      q: "Which types of machines do you repair and refurbish?",
      a: "We focus on fiber & CO₂ laser marking/cutting machines, CNC motion systems, industrial PLCs, HMIs, VFDs, AC servo drives & motors, laser power supplies, and automation control cabinets."
    },
    {
      q: "Do refurbished machines and repairs include a warranty?",
      a: "Yes. Every refurbished machine, rebuilt cabinet, and repaired drive leaves with a written 6 to 12 month warranty covering replaced components and workmanship, clearly printed on your invoice."
    },
    {
      q: "Can I ship a faulty drive, PLC, or control card to you?",
      a: "Yes! Customers send drives, power supplies, and laser control cards via courier from across India. We test, share a quote for approval, repair, run a live load test, and ship back securely packed."
    },
    {
      q: "Do you handle installation, calibration, or retrofits on-site?",
      a: "Yes. For full laser machines, CNC retrofits, and automation panels, we offer remote commissioning guidance as well as scheduled on-site alignment and support depending on location."
    },
    {
      q: "How do I get a quick repair estimate or machine price?",
      a: "Click WhatsApp or fill out the quote form below with your machine/drive brand, model number, fault photo or error code, and requirement — we respond fast during working hours."
    },
    {
      q: "Are your spare parts compatible with existing machines?",
      a: "Share a photo of your part label or connector and our team will match the exact OEM or verified compatible lens, mirror, sensor, drive, or power supply before dispatch."
    }
  ]
};
