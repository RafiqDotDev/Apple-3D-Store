export interface AppleApp {
  id: string;
  name: string;
  subtitle: string;
  category: 'Spatial' | 'Creativity' | 'Productivity' | 'Telemetry' | 'Entertainment' | 'Developer';
  productId: string;
  rating: number;
  reviewsCount: number;
  size: string;
  price: string;
  isFree: boolean;
  icon: string;
  banner: string;
  description: string;
  features: string[];
  ageRating: string;
  developer: string;
  version: string;
  isEditorChoice?: boolean;
}

export interface AppleProduct {
  id: string;
  name: string;
  tagline: string;
  badge: string;
  price: string;
  accentColor: string;
  image: string;
  eyebrow: string;
  title: string;
  body: string;
  tags: string[];
  specs: {
    chip: string;
    display: string;
    material: string;
    highlight: string;
  };
  featuredAppIds: string[];
}

export const APPLE_PRODUCTS: AppleProduct[] = [
  {
    id: 'vision-pro',
    name: 'Apple Vision Pro',
    tagline: 'Welcome to the era of spatial computing.',
    badge: 'visionOS 2.0',
    price: '$3,499',
    accentColor: '#a855f7',
    image: '/assets/vision_pro.jpg',
    eyebrow: 'SPATIAL COMPUTING LAB',
    title: 'Transform your canvas into infinite space.',
    body: 'Scrub through spatial visionOS applications where gestures, eye tracking, and 3D audio merge into photorealistic diorama interfaces.',
    tags: ['4K Micro-OLED', 'Dual-Chip M2+R1', 'Eye & Hand Tracking', 'Spatial Audio'],
    specs: {
      chip: 'Apple M2 + R1 Sensor Co-Processor',
      display: 'Dual Micro-OLED 23 Million Pixels (4K per eye)',
      material: 'Custom Aluminum Alloy & Curved Laminate Glass',
      highlight: 'Sub-millisecond sensor latency with 12 cameras & 5 sensors'
    },
    featuredAppIds: ['keynote-spatial', 'cyberspace-ar', 'vision-cinema', 'skyguide-3d']
  },
  {
    id: 'iphone-16-pro',
    name: 'iPhone 16 Pro',
    tagline: 'Built for Apple Intelligence. Hello, Pro Camera.',
    badge: 'iOS 18',
    price: '$999',
    accentColor: '#38bdf8',
    image: '/assets/iphone16pro.jpg',
    eyebrow: 'TITANIUM PHOTO & AI STUDIO',
    title: 'Forged in Grade 5 Titanium.',
    body: 'The ultra-responsive A18 Pro silicon powers next-generation mobile pro video capture, Spatial Video, and instant Neural Engine app execution.',
    tags: ['A18 Pro Silicon', '48MP Fusion Camera', '4K 120 fps Dolby Vision', 'Action Button'],
    specs: {
      chip: 'A18 Pro with 6-core GPU & 16-core Neural Engine',
      display: '6.3" or 6.9" Super Retina XDR with ProMotion 120Hz',
      material: 'Grade 5 Titanium with Micro-blasted Finish',
      highlight: 'Dedicated Camera Control button & 4K 120 fps ProRes'
    },
    featuredAppIds: ['halide-mark2', 'lumafusion-pro', 'procreate-pocket', 'blackmagic-cam']
  },
  {
    id: 'macbook-pro-m4',
    name: 'MacBook Pro M4',
    tagline: 'A mind-blowing performance powerhouse.',
    badge: 'macOS Sequoia',
    price: '$1,599',
    accentColor: '#34d399',
    image: '/assets/macbookm4.jpg',
    eyebrow: 'PRO XDR WORKSTATION',
    title: 'Unrivaled M4 Max architecture.',
    body: 'Liquid Retina XDR display with nano-texture glass option and unprecedented battery life for heavy compiling, 3D rendering, and LLM inference.',
    tags: ['M4 Max Chip', 'Liquid Retina XDR', '128GB Unified Memory', 'Thunderbolt 5'],
    specs: {
      chip: 'M4 Max up to 16-core CPU & 40-core GPU',
      display: 'Extreme Dynamic Range with 1,600 nits peak brightness',
      material: '100% Recycled Space Black Aluminum Enclosure',
      highlight: 'Up to 24 hours battery life with zero fan noise in daily workflows'
    },
    featuredAppIds: ['xcode-16', 'final-cut-11', 'logic-pro-x', 'blender-studio']
  },
  {
    id: 'ipad-pro-m4',
    name: 'iPad Pro M4',
    tagline: 'Impossibly thin. Unbelievably powerful.',
    badge: 'iPadOS 18',
    price: '$999',
    accentColor: '#f43f5e',
    image: '/assets/ipadm4.jpg',
    eyebrow: 'ULTRA RETINA CREATIVE LOUNGE',
    title: 'Tandem OLED breakthrough.',
    body: 'Paired with Apple Pencil Pro featuring barrel roll, squeeze gesture, and haptic feedback to turn your touchscreen into a precision studio canvas.',
    tags: ['M4 Breakthrough Chip', 'Tandem OLED Screen', 'Apple Pencil Pro', '5.1mm Ultra Thin'],
    specs: {
      chip: 'Apple M4 Chip with Hardware Accelerated Ray Tracing',
      display: 'Ultra Retina XDR Tandem OLED (2,000,000:1 contrast)',
      material: 'Ultra-lightweight 100% Recycled Aluminum Enclosure',
      highlight: 'The thinnest Apple product ever made at just 5.1mm'
    },
    featuredAppIds: ['procreate-5x', 'nomad-sculpt', 'octane-x', 'goodnotes-pro']
  },
  {
    id: 'watch-ultra-2',
    name: 'Apple Watch Ultra 2',
    tagline: 'Next level adventure. Dark Titanium finish.',
    badge: 'watchOS 11',
    price: '$799',
    accentColor: '#ff6b00',
    image: '/assets/watchultra.jpg',
    eyebrow: 'SUMMIT & OCEANIC TELEMETRY',
    title: 'The ultimate sports & expedition tool.',
    body: '3,000 nits display, precision dual-frequency GPS, 36-hour battery, and custom telemetry apps for deep diving, alpine climbing, and ultra-endurance.',
    tags: ['S9 SiP Chip', '3,000 Nits Brightness', '100m Water Resistant', 'Custom Action Button'],
    specs: {
      chip: 'S9 SiP with 4-core Neural Engine & 64GB storage',
      display: 'Always-On Retina Display up to 3,000 nits',
      material: 'Satin Black Grade 5 Titanium Case with Sapphire Crystal',
      highlight: 'Precision dual-frequency GPS & EN13319 Scuba certified to 40m'
    },
    featuredAppIds: ['workoutdoors-3d', 'oceanic-scuba', 'strava-ultra', 'topomaps-pro']
  },
  {
    id: 'apple-ecosystem',
    name: 'Apple Flagship Hub',
    tagline: 'One Pass. Unlimited spatial possibilities.',
    badge: 'App Store Pass',
    price: '$19.99/mo',
    accentColor: '#0071e3',
    image: '/assets/flagship.jpg',
    eyebrow: 'ECOSYSTEM FLAGSHIP STORE',
    title: 'Unified experience across every screen.',
    body: 'Subscribe to Apple App Store Pass for zero ads, instant cross-device spatial syncing, and premium pro app unlocks across Vision Pro, Mac, iPad, iPhone & Watch.',
    tags: ['App Store One Pass', 'iCloud Spatial Sync', 'Arcade Pro Access', 'Family Sharing'],
    specs: {
      chip: 'Unified Apple Silicon Cloud Architecture',
      display: 'Seamless Handoff across all personal Apple devices',
      material: 'Carbon Neutral Ecosystem Services',
      highlight: 'Access over 200+ award-winning pro creative & gaming apps'
    },
    featuredAppIds: ['keynote-spatial', 'xcode-16', 'procreate-5x', 'workoutdoors-3d']
  }
];

export const APPLE_APPS: AppleApp[] = [
  {
    id: 'keynote-spatial',
    name: 'Keynote Spatial 3D',
    subtitle: 'Immersive presentations in visionOS',
    category: 'Spatial',
    productId: 'vision-pro',
    rating: 4.9,
    reviewsCount: 14200,
    size: '1.4 GB',
    price: 'Included',
    isFree: true,
    icon: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/vision_pro.jpg',
    description: 'Transform standard slide decks into life-sized 3D spatial dioramas. Manipulate 3D charts, holographic mockups, and spatial sound environments with natural eye movements and finger pinch gestures.',
    features: ['3D Holographic slide objects', 'Real-time spatial audio room acoustics', 'Multi-user visionOS SharePlay', 'Instant Mac Studio wireless sync'],
    ageRating: '4+',
    developer: 'Apple Inc.',
    version: '2.4.1',
    isEditorChoice: true
  },
  {
    id: 'cyberspace-ar',
    name: 'CyberSpace AR Studio',
    subtitle: 'Spatial 3D CAD modeling for Vision Pro',
    category: 'Spatial',
    productId: 'vision-pro',
    rating: 4.8,
    reviewsCount: 8900,
    size: '2.8 GB',
    price: '$29.99',
    isFree: false,
    icon: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/vision_pro.jpg',
    description: 'Build industrial dioramas, architectural blueprints, and organic mesh models right in your physical room space. Render photorealistic glass, metal, and volumetric lighting powered by the M2 chip.',
    features: ['Sub-millimeter hand sculpting', 'Real-time raytraced spatial previews', 'Export to USDZ, OBJ, and CAD formats', 'LiDAR room mesh alignment'],
    ageRating: '9+',
    developer: 'Spatial CyberWorks',
    version: '3.1.0',
    isEditorChoice: true
  },
  {
    id: 'vision-cinema',
    name: 'Vision Cinema Pro',
    subtitle: 'Personal 100ft IMAX Spatial Theater',
    category: 'Entertainment',
    productId: 'vision-pro',
    rating: 5.0,
    reviewsCount: 32000,
    size: '850 MB',
    price: 'Free',
    isFree: true,
    icon: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/vision_pro.jpg',
    description: 'Experience blockbuster movies, 8K 3D VR documentaries, and spatial concert recordings inside virtual environments like Mount Hood at night, Lake Tahoe, or the Moon surface.',
    features: ['Dynamic lighting matching video scenes', 'Dolby Atmos Spatial Audio tracking', '100-foot virtual screen scale', 'Offline download support'],
    ageRating: '12+',
    developer: 'Apple Inc.',
    version: '1.8.2'
  },
  {
    id: 'skyguide-3d',
    name: 'SkyGuide 3D Planetarium',
    subtitle: 'Explore constellations in true 3D space',
    category: 'Spatial',
    productId: 'vision-pro',
    rating: 4.9,
    reviewsCount: 19500,
    size: '1.1 GB',
    price: '$4.99',
    isFree: false,
    icon: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/vision_pro.jpg',
    description: 'Look up at your ceiling and watch it dissolve into interstellar nebulae, orbiting planets, and supernova remnants accurately mapped in 3D relative to your real geographic coordinates.',
    features: ['Real-time satellite & ISS tracking', 'Time travel star mapping across centuries', 'Ambient spatial soundtrack by Brian Eno', 'Astronomical event alerts'],
    ageRating: '4+',
    developer: 'Fifth Star Labs',
    version: '4.0.2'
  },
  {
    id: 'halide-mark2',
    name: 'Halide Mark II',
    subtitle: 'RAW Pro Camera for iPhone 16 Pro',
    category: 'Creativity',
    productId: 'iphone-16-pro',
    rating: 4.8,
    reviewsCount: 45000,
    size: '95 MB',
    price: '$11.99/yr',
    isFree: false,
    icon: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/iphone16pro.jpg',
    description: 'Designed exclusively for iPhone 16 Pro Camera Control button. Capture 48MP ProRAW photos with manual ISO, shutter speed, focus peaking, and custom film stock color profiles.',
    features: ['Haptic Camera Control integration', 'Zero-shutter-lag 48MP RAW', 'Zebras & Focus Peaking overlays', 'Process Zero raw sensor development'],
    ageRating: '4+',
    developer: 'Lux Optics Inc.',
    version: '2.14.0',
    isEditorChoice: true
  },
  {
    id: 'blackmagic-cam',
    name: 'Blackmagic Camera',
    subtitle: 'Hollywood digital film controls on iPhone',
    category: 'Creativity',
    productId: 'iphone-16-pro',
    rating: 4.9,
    reviewsCount: 28000,
    size: '180 MB',
    price: 'Free',
    isFree: true,
    icon: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/iphone16pro.jpg',
    description: 'Unlocks the operating controls of Blackmagic professional cameras on iPhone 16 Pro. Record directly to external USB-C SSDs in 4K 120fps Apple ProRes Log with custom 3D LUTs.',
    features: ['Direct Blackmagic Cloud project sync', '4K 120fps ProRes Log recording', 'Custom 3D LUT live monitoring', 'Multi-cam wireless sync'],
    ageRating: '4+',
    developer: 'Blackmagic Design',
    version: '2.0.1',
    isEditorChoice: true
  },
  {
    id: 'lumafusion-pro',
    name: 'LumaFusion 5 Studio',
    subtitle: 'Multitrack Pro Video Editor for iOS',
    category: 'Creativity',
    productId: 'iphone-16-pro',
    rating: 4.7,
    reviewsCount: 22000,
    size: '340 MB',
    price: '$29.99',
    isFree: false,
    icon: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/iphone16pro.jpg',
    description: 'The premiere video editing app for mobile creators. 6 video/audio tracks, magnetic timeline, color grading scopes, speed ramping, and keyframe motion graphics.',
    features: ['6-track 4K ProRes timeline', 'HDR HLG and Dolby Vision support', 'Speed ramping with audio pitch correction', 'Export to Final Cut Pro XML'],
    ageRating: '4+',
    developer: 'Ltouch LLC',
    version: '5.0.3'
  },
  {
    id: 'procreate-pocket',
    name: 'Procreate Pocket',
    subtitle: 'Paint & sketch everywhere',
    category: 'Creativity',
    productId: 'iphone-16-pro',
    rating: 4.9,
    reviewsCount: 98000,
    size: '410 MB',
    price: '$5.99',
    isFree: false,
    icon: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/iphone16pro.jpg',
    description: 'The award-winning illustration app tailored for handheld creativity. 136 handcrafted brushes, Valkyrie graphics engine, and 4K canvas creation.',
    features: ['Valkyrie 120fps painting engine', 'Animation Assist toolset', '3D Model painting with lighting', 'Timelapse recording in 4K'],
    ageRating: '4+',
    developer: 'Savage Interactive',
    version: '4.1.2'
  },
  {
    id: 'xcode-16',
    name: 'Xcode 16 Developer Suite',
    subtitle: 'Swift 6 & Predictive Code Completion',
    category: 'Developer',
    productId: 'macbook-pro-m4',
    rating: 4.9,
    reviewsCount: 54000,
    size: '12.5 GB',
    price: 'Free',
    isFree: true,
    icon: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/macbookm4.jpg',
    description: 'Everything you need to create apps for visionOS, iOS, macOS, iPadOS, and watchOS. Powered by local ML code completion models optimized for M4 Max neural acceleration.',
    features: ['On-device LLM Swift completion', 'Interactive SwiftUI Canvas live previews', 'Metal 3 shader debugging', 'Instruments 16 performance profiler'],
    ageRating: '4+',
    developer: 'Apple Inc.',
    version: '16.2.0',
    isEditorChoice: true
  },
  {
    id: 'final-cut-11',
    name: 'Final Cut Pro 11',
    subtitle: 'Magnetic Masking & Spatial Video Editing',
    category: 'Creativity',
    productId: 'macbook-pro-m4',
    rating: 4.8,
    reviewsCount: 38000,
    size: '4.2 GB',
    price: '$299.99',
    isFree: false,
    icon: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/macbookm4.jpg',
    description: 'Revolutionary video editing with AI Magnetic Masking for instant subject extraction, spatial video editing for Apple Vision Pro, and automatic captions.',
    features: ['AI Magnetic Masking without rotoscoping', 'Spatial Video 3D timeline editing', 'Real-time 8K multicam stream playout', 'Voice Isolation AI enhancement'],
    ageRating: '4+',
    developer: 'Apple Inc.',
    version: '11.0.1',
    isEditorChoice: true
  },
  {
    id: 'logic-pro-x',
    name: 'Logic Pro Studio',
    subtitle: 'Spatial Audio mixing & Session Players',
    category: 'Creativity',
    productId: 'macbook-pro-m4',
    rating: 4.9,
    reviewsCount: 42000,
    size: '6.8 GB',
    price: '$199.99',
    isFree: false,
    icon: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/macbookm4.jpg',
    description: 'Complete professional music production suite. Dolby Atmos spatial mixer, AI Session Musicians (Drummer, Bassist, Keyboardist), and Chroma Glow warm analog saturation.',
    features: ['Dolby Atmos 7.1.4 spatial audio monitoring', 'Stem Splitter AI track separation', 'Alchemy sample synthesizer engine', 'Mastering Assistant AI polishing'],
    ageRating: '4+',
    developer: 'Apple Inc.',
    version: '11.1.0'
  },
  {
    id: 'blender-studio',
    name: 'Blender Metal 3D',
    subtitle: 'Open-source 3D suite tuned for Apple Silicon',
    category: 'Developer',
    productId: 'macbook-pro-m4',
    rating: 4.9,
    reviewsCount: 88000,
    size: '890 MB',
    price: 'Free',
    isFree: true,
    icon: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/macbookm4.jpg',
    description: 'Fully accelerated by Metal RT hardware raytracing on M4 Pro and M4 Max. Modeling, rigging, animation, simulation, rendering, compositing, and motion tracking.',
    features: ['Cycles render engine with Metal RT', 'Geometry Nodes procedural modeling', 'Grease Pencil 3D hand-drawn animation', 'EEVEE Next real-time viewport'],
    ageRating: '4+',
    developer: 'Blender Foundation',
    version: '4.3.0'
  },
  {
    id: 'procreate-5x',
    name: 'Procreate for iPad',
    subtitle: 'The essential digital art studio',
    category: 'Creativity',
    productId: 'ipad-pro-m4',
    rating: 5.0,
    reviewsCount: 210000,
    size: '520 MB',
    price: '$12.99',
    isFree: false,
    icon: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/ipadm4.jpg',
    description: 'Built specifically for iPad Pro Tandem OLED display and Apple Pencil Pro. Squeeze to open hover palettes, barrel roll for brush rotation precision, and 120fps painting.',
    features: ['Apple Pencil Pro haptic squeeze & barrel roll', 'Dual-OLED true black color fidelity', 'Hover preview for brushes and color picker', '3D texture painting with USDZ export'],
    ageRating: '4+',
    developer: 'Savage Interactive',
    version: '5.3.5',
    isEditorChoice: true
  },
  {
    id: 'nomad-sculpt',
    name: 'Nomad Sculpt 3D',
    subtitle: 'Digital clay sculpting with Apple Pencil Pro',
    category: 'Creativity',
    productId: 'ipad-pro-m4',
    rating: 4.8,
    reviewsCount: 16400,
    size: '280 MB',
    price: '$14.99',
    isFree: false,
    icon: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/ipadm4.jpg',
    description: 'Sculpt, paint, and render 3D character dioramas on the go. Clay brushes, dynamic topology remeshing, PBR material painting, and real-time post-processing effects.',
    features: ['Pressure sensitive sculpting with pencil tilt', 'Voxel remeshing & multiresolution subdivision', 'Physical PBR lighting & depth of field', 'Export to STL for 3D printing'],
    ageRating: '4+',
    developer: 'Stephane Ginier',
    version: '1.88'
  },
  {
    id: 'octane-x',
    name: 'Octane X Cinema Render',
    subtitle: 'Unbiased GPU Raytracing for iPad Pro',
    category: 'Developer',
    productId: 'ipad-pro-m4',
    rating: 4.7,
    reviewsCount: 7800,
    size: '1.2 GB',
    price: 'Free',
    isFree: true,
    icon: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/ipadm4.jpg',
    description: 'OTOY bring Hollywood spectral GPU rendering to iPad Pro M4. Render photorealistic glass, interior arch-viz dioramas, and volumetric fog at lightning speed.',
    features: ['Hardware-accelerated raytracing on M4', 'OctaneRender Cloud rendering support', 'ACES color space workflows', 'Direct import from Cinema 4D'],
    ageRating: '4+',
    developer: 'OTOY Inc.',
    version: '2024.1'
  },
  {
    id: 'goodnotes-pro',
    name: 'Goodnotes 6 AI',
    subtitle: 'Handwritten notes & math assistance',
    category: 'Productivity',
    productId: 'ipad-pro-m4',
    rating: 4.8,
    reviewsCount: 160000,
    size: '210 MB',
    price: '$9.99/yr',
    isFree: false,
    icon: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/ipadm4.jpg',
    description: 'Smart digital paper for iPad. Spellcheck your handwriting, solve handwritten math equations instantly with AI, and customize planner stationery.',
    features: ['AI Math Assistance for handwritten formulas', 'Handwriting spellcheck & word completion', 'Apple Pencil Pro haptic toolbar switching', 'iCloud cross-device sync'],
    ageRating: '4+',
    developer: 'Time Base Technology',
    version: '6.4.10'
  },
  {
    id: 'workoutdoors-3d',
    name: 'WorkOutDoors 3D',
    subtitle: 'Vector topography maps for Watch Ultra 2',
    category: 'Telemetry',
    productId: 'watch-ultra-2',
    rating: 4.9,
    reviewsCount: 18500,
    size: '65 MB',
    price: '$6.99',
    isFree: false,
    icon: 'https://images.unsplash.com/photo-1510017803434-a899398421b3?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/watchultra.jpg',
    description: 'The ultimate vector mapping and workout metrics app for Apple Watch Ultra 2. Offline topographic maps, elevation graphs, breadcrumb navigation, and Action Button shortcuts.',
    features: ['Offline vector topo maps with contour lines', 'Custom Action Button trigger binding', '3,000 nits high contrast outdoor display', 'Live elevation profile tracking'],
    ageRating: '4+',
    developer: 'Vektor Works',
    version: '4.8.0',
    isEditorChoice: true
  },
  {
    id: 'oceanic-scuba',
    name: 'Oceanic+ Dive Computer',
    subtitle: 'Turn Watch Ultra 2 into a scuba computer',
    category: 'Telemetry',
    productId: 'watch-ultra-2',
    rating: 4.8,
    reviewsCount: 12400,
    size: '110 MB',
    price: '$9.99/mo',
    isFree: false,
    icon: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/watchultra.jpg',
    description: 'Designed in partnership with Huish Outdoors. Bühlmann ZHL-16C decompression algorithm, auto-depth gauge activation, safety stop countdowns, and logbook GPS coordinates.',
    features: ['Decompression & Safety stop alerts', 'Water temperature & ascent rate meter', 'Auto-launch upon ocean submersion', 'Haptic wrist vibration underwater'],
    ageRating: '4+',
    developer: 'Huish Outdoors',
    version: '2.3.1',
    isEditorChoice: true
  },
  {
    id: 'strava-ultra',
    name: 'Strava Ultra Run',
    subtitle: 'GPS tracking & segment leaderboards',
    category: 'Telemetry',
    productId: 'watch-ultra-2',
    rating: 4.7,
    reviewsCount: 310000,
    size: '90 MB',
    price: 'Free',
    isFree: true,
    icon: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/watchultra.jpg',
    description: 'Track your runs, rides, and trail adventures with precision dual-frequency GPS. Compare live segment efforts against friends with haptic audio cues.',
    features: ['Live segment audio feedback', 'Heart rate zone & power meter sync', 'Beacon live safety tracking', 'Route elevation overlays'],
    ageRating: '4+',
    developer: 'Strava Inc.',
    version: '350.0'
  },
  {
    id: 'topomaps-pro',
    name: 'TopoMaps Pro 3D',
    subtitle: '3D Mountain summit navigation & compass',
    category: 'Telemetry',
    productId: 'watch-ultra-2',
    rating: 4.9,
    reviewsCount: 8200,
    size: '75 MB',
    price: '$4.99',
    isFree: false,
    icon: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=200&q=80',
    banner: '/assets/watchultra.jpg',
    description: 'High-precision 3D topographic relief mapping for mountaineers and trail runners. Waypoint dropping, storm alert barometer, and night mode red illumination.',
    features: ['Night Mode red OLED illumination', 'Barometric altimeter & storm warnings', 'Custom GPS waypoint coordinates', 'Low Power Mode 60-hour tracking'],
    ageRating: '4+',
    developer: 'Peak Topo',
    version: '3.1.2'
  }
];
