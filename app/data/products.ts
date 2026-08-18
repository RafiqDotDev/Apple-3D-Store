import type { Product } from "../types/mobile";

export const PRODUCTS: Product[] = [
  {
    id: "iphone-16-pro-max",
    name: "iPhone 16 Pro Max",
    brand: "Apple",
    category: "Flagship",
    tagline: "Forged in Grade 5 Titanium. Powered by A18 Pro.",
    basePrice: 1199,
    rating: 4.9,
    reviewsCount: 342,
    releaseYear: 2025,
    featured: true,
    heroImage: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80"
    ],
    colors: [
      { name: "Desert Titanium", hex: "#c4a382", image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1200&q=80" },
      { name: "Natural Titanium", hex: "#a4a5a7", image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1200&q=80" },
      { name: "Black Titanium", hex: "#2f3133", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80" }
    ],
    storageOptions: [
      { size: "256GB", priceOffset: 0 },
      { size: "512GB", priceOffset: 200 },
      { size: "1TB", priceOffset: 400 }
    ],
    specs: {
      chipset: "Apple A18 Pro (3nm)",
      display: '6.9" Super Retina XDR LTPO OLED 120Hz',
      mainCamera: "48MP Fusion + 48MP Ultra-Wide + 12MP 5x Periscope Telephoto",
      frontCamera: "12MP TrueDepth with AutoFocus",
      battery: "4,685 mAh (Up to 33h Video Playback)",
      charging: "45W Wired + 25W MagSafe Wireless",
      weight: "227 grams",
      materials: "Grade 5 Titanium frame, Ceramic Shield front, Textured matte glass back",
      ipRating: "IP68 (6m depth for up to 30 mins)",
      os: "iOS 18 with Apple Intelligence"
    },
    description: "The peak of smartphone engineering. Featuring a micro-blasted Grade 5 Titanium frame, the thinnest borders ever on an Apple device, tactile Camera Control button, and unyielding 3nm silicon compute power.",
    hotspots: [
      { id: "cam", title: "48MP Fusion Camera", xPercent: 42, yPercent: 28, description: "2nd-gen Quad-pixel sensor with 0-shutter lag 4K 120 fps Dolby Vision capture.", specValue: "48MP f/1.78 OIS" },
      { id: "chip", title: "A18 Pro Engine", xPercent: 50, yPercent: 52, description: "6-core CPU, 6-core GPU with 20% faster hardware-accelerated ray tracing.", specValue: "35 TOPS Neural" },
      { id: "btn", title: "Tactile Camera Control", xPercent: 78, yPercent: 65, description: "Capacitive touch switch with haptic feedback for instant focus & zoom response.", specValue: "Pressure Sensitive" }
    ]
  },
  {
    id: "samsung-galaxy-s25-ultra",
    name: "Samsung Galaxy S25 Ultra",
    brand: "Samsung",
    category: "Flagship",
    tagline: "Titanium Frame. Snapdragon 8 Elite. Galaxy AI Unbound.",
    basePrice: 1299,
    rating: 4.8,
    reviewsCount: 289,
    releaseYear: 2025,
    featured: true,
    heroImage: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=1200&q=80"
    ],
    colors: [
      { name: "Titanium Black", hex: "#1f2022", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1200&q=80" },
      { name: "Titanium Silver", hex: "#d1d5db", image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=1200&q=80" },
      { name: "Titanium Jade", hex: "#4b6059", image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=1200&q=80" }
    ],
    storageOptions: [
      { size: "256GB", priceOffset: 0 },
      { size: "512GB", priceOffset: 180 },
      { size: "1TB", priceOffset: 420 }
    ],
    specs: {
      chipset: "Qualcomm Snapdragon 8 Elite (3nm)",
      display: '6.9" Dynamic AMOLED 2X 120Hz (2600 nits)',
      mainCamera: "200MP Main + 50MP 5x Periscope + 50MP Ultra-Wide + 10MP 3x Telephoto",
      frontCamera: "12MP Dual Pixel AF",
      battery: "5,000 mAh Intelligent Power Manager",
      charging: "45W Fast Wired + 15W Fast Wireless 2.0",
      weight: "219 grams",
      materials: "Titanium Chassis, Corning Gorilla Armor front (75% anti-reflection)",
      ipRating: "IP68 (Built-in S-Pen storage)",
      os: "One UI 7 (Android 15) with 7 years OS updates"
    },
    description: "An ultra-premium powerhouse with an integrated Bluetooth S Pen, 200MP resolution clarity, antireflective Gorilla Armor panel, and real-time live translation AI engine.",
    hotspots: [
      { id: "sensor", title: "200MP Adaptive Pixel Sensor", xPercent: 38, yPercent: 24, description: "Enables lossless 2x, 3x, 5x, and 10x optical quality zoom.", specValue: "200MP f/1.7 OIS" },
      { id: "spen", title: "Integrated Ultra S Pen", xPercent: 82, yPercent: 75, description: "4,096 pressure sensitivity levels with sub-2.8ms ultra low latency writing.", specValue: "Built-in Stylus" }
    ]
  },
  {
    id: "oppo-find-x8-pro",
    name: "Oppo Find X8 Pro",
    brand: "Oppo",
    category: "Pro Camera",
    tagline: "Dual Periscope Hasselblad Camera System. Dimensity 9400.",
    basePrice: 1099,
    rating: 4.9,
    reviewsCount: 194,
    releaseYear: 2025,
    featured: true,
    heroImage: "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=1200&q=80"
    ],
    colors: [
      { name: "Pearl White", hex: "#f3f4f6", image: "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?auto=format&fit=crop&w=1200&q=80" },
      { name: "Space Black", hex: "#18181b", image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?auto=format&fit=crop&w=1200&q=80" }
    ],
    storageOptions: [
      { size: "256GB", priceOffset: 0 },
      { size: "512GB", priceOffset: 150 },
      { size: "1TB", priceOffset: 350 }
    ],
    specs: {
      chipset: "MediaTek Dimensity 9400 (3nm)",
      display: '6.78" Quad-Curved AMOLED LTPO 120Hz (4500 nits peak)',
      mainCamera: "50MP Main (LYT-808) + 50MP 3x Periscope + 50MP 6x Periscope + 50MP UW",
      frontCamera: "32MP Sony IMX709",
      battery: "5,910 mAh Silicon-Carbon Anode Battery",
      charging: "80W SuperVOOC Wired + 50W AirVOOC Wireless",
      weight: "215 grams",
      materials: "Curved Ceramic Glass back, Aircraft-grade Aluminum alloy frame",
      ipRating: "IP68 / IP69 Water & Dust Resistance",
      os: "ColorOS 15 (Android 15)"
    },
    description: "The world's first smartphone with Dual Periscope Telephoto lenses tuned in collaboration with Hasselblad. Outfitted with a revolutionary 5910mAh silicon-carbon battery in an ultra-slim body.",
    hotspots: [
      { id: "hasselblad", title: "Dual Periscope Hasselblad Optics", xPercent: 40, yPercent: 26, description: "Dedicated 3x portrait periscope and 6x long-range periscope lens system.", specValue: "Quad 50MP Matrix" },
      { id: "battery", title: "5910mAh Silicon-Carbon Battery", xPercent: 52, yPercent: 60, description: "Next-gen high-density energy cell delivering 2-day battery endurance.", specValue: "80W SuperVOOC" }
    ]
  },
  {
    id: "google-pixel-9-pro-xl",
    name: "Google Pixel 9 Pro XL",
    brand: "Google Pixel",
    category: "Pro Camera",
    tagline: "Built for Gemini AI. Precision pro camera suite.",
    basePrice: 1099,
    rating: 4.7,
    reviewsCount: 215,
    releaseYear: 2024,
    heroImage: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1200&q=80"
    ],
    colors: [
      { name: "Obsidian", hex: "#1c1c1e", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1200&q=80" },
      { name: "Porcelain", hex: "#f5f5f0", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1200&q=80" },
      { name: "Hazel", hex: "#7a8275", image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1200&q=80" }
    ],
    storageOptions: [
      { size: "128GB", priceOffset: 0 },
      { size: "256GB", priceOffset: 100 },
      { size: "512GB", priceOffset: 250 }
    ],
    specs: {
      chipset: "Google Tensor G4 with Titan M2 security coprocessor",
      display: '6.8" Super Actua LTPO OLED 120Hz (3000 nits)',
      mainCamera: "50MP Octa PD Main + 48MP Quad PD 5x Telephoto + 48MP UW",
      frontCamera: "42MP Dual PD with AutoFocus",
      battery: "5,060 mAh",
      charging: "37W Wired + 23W Pixel Stand Wireless",
      weight: "221 grams",
      materials: "Polished metal frame, Matte glass back",
      ipRating: "IP68 Water-resistant",
      os: "Pure Android 15 with 7 years pixel feature drops"
    },
    description: "Designed by Google to showcase Gemini Advanced AI multimodal processing directly on-device. Features cinematic blur video, Add Me camera composition, and 30x Super Res Zoom.",
    hotspots: [
      { id: "tensor", title: "Google Tensor G4 Chip", xPercent: 50, yPercent: 48, description: "Co-designed with Google DeepMind for ultra-fast multimodal AI inference.", specValue: "Tensor G4 + Titan M2" }
    ]
  },
  {
    id: "xiaomi-15-ultra",
    name: "Xiaomi 15 Ultra",
    brand: "Xiaomi",
    category: "Pro Camera",
    tagline: "Leica Quad Camera System. 1-Inch Sony Sensor.",
    basePrice: 1199,
    rating: 4.8,
    reviewsCount: 168,
    releaseYear: 2025,
    heroImage: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=1200&q=80"
    ],
    colors: [
      { name: "Black Leather", hex: "#111111", image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=1200&q=80" },
      { name: "White Ceramic", hex: "#e2e2e2", image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=1200&q=80" }
    ],
    storageOptions: [
      { size: "256GB", priceOffset: 0 },
      { size: "512GB", priceOffset: 160 },
      { size: "1TB", priceOffset: 380 }
    ],
    specs: {
      chipset: "Qualcomm Snapdragon 8 Elite (3nm)",
      display: '6.73" WQHD+ 120Hz LTPO AMOLED (3200 nits)',
      mainCamera: "50MP 1-inch LYT-900 Main + 200MP Periscope + 50MP Telephoto + 50MP UW",
      frontCamera: "32MP 4K Camera",
      battery: "5,300 mAh Surge G1 battery",
      charging: "90W HyperCharge Wired + 80W Wireless",
      weight: "220 grams",
      materials: "Leica optics glass, Nano-tech vegan leather or ceramic plate",
      ipRating: "IP68 Waterproof",
      os: "Xiaomi HyperOS 2.0"
    },
    description: "An optical photography marvel featuring Leica Vario-Summilux lenses and a dedicated 1-inch Sony LYT-900 sensor paired with a 200MP periscope telephoto.",
    hotspots: [
      { id: "leica", title: "Leica Vario-Summilux Lenses", xPercent: 35, yPercent: 25, description: "Authentic Leica color profiles and stepless variable physical aperture.", specValue: "1-inch Sensor + 200MP" }
    ]
  },
  {
    id: "oneplus-13",
    name: "OnePlus 13",
    brand: "OnePlus",
    category: "Performance",
    tagline: "Snapdragon 8 Elite. 6000mAh Battery. 100W SuperVOOC.",
    basePrice: 899,
    rating: 4.8,
    reviewsCount: 230,
    releaseYear: 2025,
    heroImage: "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=1200&q=80"
    ],
    colors: [
      { name: "Emerald Green", hex: "#1b4d3e", image: "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=1200&q=80" },
      { name: "Midnight Black", hex: "#121212", image: "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=1200&q=80" }
    ],
    storageOptions: [
      { size: "256GB", priceOffset: 0 },
      { size: "512GB", priceOffset: 120 }
    ],
    specs: {
      chipset: "Qualcomm Snapdragon 8 Elite (3nm)",
      display: '6.82" 2K 120Hz Oriental Display (4500 nits)',
      mainCamera: "50MP Sony LYT-808 + 50MP 3x Periscope + 50MP Ultra-Wide",
      frontCamera: "32MP AutoFocus",
      battery: "6,000 mAh Glacier Battery",
      charging: "100W SuperVOOC Wired + 50W AIRVOOC Wireless",
      weight: "213 grams",
      materials: "Wood grain textured glass / Silk microfiber skin",
      ipRating: "IP68 / IP69 Water & Dustproof",
      os: "OxygenOS 15 (Android 15)"
    },
    description: "Fast and Smooth redefined. Packed with a 6,000mAh Glacier battery, 100W flash charging, and a quad-curved 2K Oriental display.",
    hotspots: [
      { id: "charge", title: "100W SuperVOOC Flash Charge", xPercent: 55, yPercent: 65, description: "Powers from 1% to 100% in just 34 minutes.", specValue: "100W Wired + 50W Wireless" }
    ]
  },
  {
    id: "sony-xperia-1-vi",
    name: "Sony Xperia 1 VI",
    brand: "Sony",
    category: "Pro Camera",
    tagline: "True Optical Zoom 85-170mm. CineAlta Creator Mode.",
    basePrice: 1399,
    rating: 4.6,
    reviewsCount: 112,
    releaseYear: 2024,
    heroImage: "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=1200&q=80"
    ],
    colors: [
      { name: "Khaki Green", hex: "#485344", image: "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=1200&q=80" },
      { name: "Black", hex: "#1a1a1a", image: "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=1200&q=80" }
    ],
    storageOptions: [
      { size: "256GB", priceOffset: 0 },
      { size: "512GB", priceOffset: 150 }
    ],
    specs: {
      chipset: "Qualcomm Snapdragon 8 Gen 3",
      display: '6.5" FHD+ HDR OLED 120Hz (Bravia powered)',
      mainCamera: "48MP Exmor T for mobile + 12MP 85-170mm Optical Zoom + 12MP UW",
      frontCamera: "12MP Exmor RS",
      battery: "5,000 mAh (2-day battery life)",
      charging: "30W Fast Wired + Qi Wireless",
      weight: "192 grams",
      materials: "Tactile glass texture back, aluminum side ribs, 3.5mm jack",
      ipRating: "IP65/IP68 Waterproof",
      os: "Android 14"
    },
    description: "Designed for content creators and audio purists. Features continuous optical zoom from 85mm to 170mm, 3.5mm audiophile jack, dedicated shutter button, and Sony Alpha camera UI.",
    hotspots: [
      { id: "zoom", title: "Continuous Optical Zoom", xPercent: 45, yPercent: 28, description: "True mechanical lens element movement from 85mm up to 170mm.", specValue: "85mm - 170mm Optical" }
    ]
  },
  {
    id: "oppo-find-n3-fold",
    name: "Oppo Find N3 Fold",
    brand: "Oppo",
    category: "Foldable",
    tagline: "Master Architecture. Zero Crease Flexion Hinge.",
    basePrice: 1499,
    rating: 4.9,
    reviewsCount: 145,
    releaseYear: 2024,
    heroImage: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1200&q=80"
    ],
    colors: [
      { name: "Champagne Gold", hex: "#d8c4a0", image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1200&q=80" },
      { name: "Classic Black", hex: "#1c1c1c", image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1200&q=80" }
    ],
    storageOptions: [
      { size: "512GB", priceOffset: 0 }
    ],
    specs: {
      chipset: "Qualcomm Snapdragon 8 Gen 2",
      display: '7.82" Inner 120Hz OLED + 6.31" Outer 120Hz OLED (2800 nits)',
      mainCamera: "48MP Sony LYT-T808 Stacked Pixel + 64MP 3x Periscope + 48MP UW",
      frontCamera: "20MP Inner + 32MP Outer",
      battery: "4,805 mAh dual-cell",
      charging: "67W SuperVOOC Wired",
      weight: "239 grams",
      materials: "Carbon fiber core, Flexion Hinge titanium alloy structure",
      ipRating: "Splash Resistant",
      os: "ColorOS for Fold"
    },
    description: "The gold standard in foldable ergonomics. Boasts a virtually invisible screen crease, PC-class Boundless View multitasking, and Hasselblad camera tuning.",
    hotspots: [
      { id: "hinge", title: "Titanium Flexion Hinge", xPercent: 50, yPercent: 50, description: "Tested for 1,000,000 folds with zero degradation.", specValue: "Aero-Grade Titanium" }
    ]
  }
];
