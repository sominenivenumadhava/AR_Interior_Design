import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Heart, Plus, Check, Info, Star } from 'lucide-react';

// Pre-defined catalog data from PRD
export const CATALOG_PRODUCTS = [
  // ================= LIVING ROOM (11 items) =================
  {
    id: 'f-sofa-01',
    sku: 'SOFA-INDIGO-001',
    name: 'Stella Velvet Sofa',
    brand: 'Aethera Home',
    category: 'Living Room',
    price: 1299,
    dimensions: { length: 210, width: 85, height: 75, weight: 45 },
    materials: { primary: 'Velvet', secondary: 'Birch wood', finish: 'Matte' },
    color_variants: [
      { name: 'Indigo Blue', hex: '#1A237E' },
      { name: 'Forest Green', hex: '#1B5E20' },
      { name: 'Charcoal Grey', hex: '#37474F' }
    ],
    aiMatch: 96,
    shapeType: 'sofa',
    defaultColor: '#1A237E',
    description: 'A luxurious deep velvet sofa with handcrafted wooden legs, designed for maximum comfort and style.',
    sustainabilityScore: 88
  },
  {
    id: 'f-chair-01',
    sku: 'CHAIR-SCAND-002',
    name: 'Nordic Accent Armchair',
    brand: 'Kapp & Søn',
    category: 'Living Room',
    price: 450,
    dimensions: { length: 80, width: 80, height: 95, weight: 15 },
    materials: { primary: 'Linen', secondary: 'Oak wood', finish: 'Varnish' },
    color_variants: [
      { name: 'Mustard Yellow', hex: '#FBC02D' },
      { name: 'Oatmeal', hex: '#D7CCC8' },
      { name: 'Sage Green', hex: '#A5D6A7' }
    ],
    aiMatch: 98,
    shapeType: 'armchair',
    defaultColor: '#FBC02D',
    description: 'Minimalist Scandinavian design armchair. Ergonomically shaped with supportive back cushioning.',
    sustainabilityScore: 92
  },
  {
    id: 'f-coffee-01',
    sku: 'COFFEE-MET-004',
    name: 'Horizon Glass Coffee Table',
    brand: 'Moderne',
    category: 'Living Room',
    price: 320,
    dimensions: { length: 110, width: 60, height: 42, weight: 18 },
    materials: { primary: 'Tempered Glass', secondary: 'Brass', finish: 'Polished' },
    color_variants: [
      { name: 'Polished Brass', hex: '#D4AF37' },
      { name: 'Matte Black', hex: '#212121' }
    ],
    aiMatch: 87,
    shapeType: 'coffee-table',
    defaultColor: '#D4AF37',
    description: 'Sleek geometric metal frames holding a durable transparent tempered glass shelf top.',
    sustainabilityScore: 78
  },
  {
    id: 'f-shelf-01',
    sku: 'SHELF-IND-005',
    name: 'Industrial Iron Bookcase',
    brand: 'Ironwood Corp',
    category: 'Living Room',
    price: 599,
    dimensions: { length: 120, width: 35, height: 180, weight: 28 },
    materials: { primary: 'Reclaimed Elm', secondary: 'Wrought Iron', finish: 'Waxed' },
    color_variants: [
      { name: 'Dark Iron / Elm', hex: '#4E342E' }
    ],
    aiMatch: 93,
    shapeType: 'bookshelf',
    defaultColor: '#4E342E',
    description: 'Multi-level vertical storage unit displaying natural wood grains held by solid dark iron framework.',
    sustainabilityScore: 95
  },
  {
    id: 'f-tv-01',
    sku: 'TV-SMART-010',
    name: 'Horizon Ultra-HD Smart TV Set',
    brand: 'Lumina Electronics',
    category: 'Living Room',
    price: 999,
    dimensions: { length: 180, width: 45, height: 145, weight: 32 },
    materials: { primary: 'Tempered Glass', secondary: 'Walnut Wood', finish: 'Varnished' },
    color_variants: [
      { name: 'Piano Black / Walnut', hex: '#1C1C1C' },
      { name: 'Space Grey / Oak', hex: '#4A4A4A' }
    ],
    aiMatch: 95,
    shapeType: 'tv-set',
    defaultColor: '#1C1C1C',
    description: 'A 65-inch ultra-thin smart OLED TV standing on a beautifully constructed low-profile walnut wood console unit with integrated soundbar.',
    sustainabilityScore: 82
  },
  {
    id: 'f-sofa-02',
    sku: 'SOFA-MIDCENT-002',
    name: 'Mid-Century Walnut Sideboard',
    brand: 'Vanguard Crafts',
    category: 'Living Room',
    price: 780,
    dimensions: { length: 160, width: 45, height: 70, weight: 38 },
    materials: { primary: 'Walnut Wood', secondary: 'Brass legs', finish: 'Satin' },
    color_variants: [
      { name: 'Smoked Walnut', hex: '#3E2723' },
      { name: 'Natural Ash', hex: '#D7CCC8' }
    ],
    aiMatch: 92,
    shapeType: 'sofa',
    defaultColor: '#3E2723',
    description: 'A handsome sideboard featuring tapered legs, gold-tipped hardware, and sliding wooden doors.',
    sustainabilityScore: 86
  },
  {
    id: 'f-sofa-03',
    sku: 'SOFA-SLEEPER-003',
    name: 'Modern Loveseat Sleeper Sofa',
    brand: 'Aethera Home',
    category: 'Living Room',
    price: 850,
    dimensions: { length: 160, width: 90, height: 80, weight: 42 },
    materials: { primary: 'Linen Blend', secondary: 'Steel mechanism', finish: 'Soft-touch' },
    color_variants: [
      { name: 'Pearl Grey', hex: '#CFD8DC' },
      { name: 'Oatmeal', hex: '#ECEFF1' }
    ],
    aiMatch: 94,
    shapeType: 'sofa',
    defaultColor: '#CFD8DC',
    description: 'A compact and functional 2-seater sofa that converts smoothly into a comfortable queen bed for guests.',
    sustainabilityScore: 91
  },
  {
    id: 'f-sofa-04',
    sku: 'SOFA-CLOUD-004',
    name: 'Cloud Sectional Corner Sofa',
    brand: 'Aethera Home',
    category: 'Living Room',
    price: 1850,
    dimensions: { length: 280, width: 160, height: 72, weight: 65 },
    materials: { primary: 'Chenille', secondary: 'Pine Wood', finish: 'Matte' },
    color_variants: [
      { name: 'Chalk White', hex: '#FAFAFA' },
      { name: 'Warm Taupe', hex: '#D7CCC8' }
    ],
    aiMatch: 90,
    shapeType: 'sofa',
    defaultColor: '#FAFAFA',
    description: 'Ultra-plush modular sectional couch filled with down alternatives, offering an sinking cloud-like seating experience.',
    sustainabilityScore: 85
  },
  {
    id: 'f-chair-02',
    sku: 'CHAIR-WING-005',
    name: 'Leather Wingback Recliner',
    brand: 'Moderne',
    category: 'Living Room',
    price: 699,
    dimensions: { length: 85, width: 90, height: 102, weight: 24 },
    materials: { primary: 'Top Grain Leather', secondary: 'Steel', finish: 'Distressed' },
    color_variants: [
      { name: 'Chestnut Brown', hex: '#5D4037' },
      { name: 'Vintage Black', hex: '#212121' }
    ],
    aiMatch: 88,
    shapeType: 'armchair',
    defaultColor: '#5D4037',
    description: 'Classic wingback armchair featuring top-grain distressed leather upholstery and a smooth push-back reclining mechanism.',
    sustainabilityScore: 80
  },
  {
    id: 'f-tv-02',
    sku: 'TV-CONSOLE-006',
    name: 'Solid Wood Media Console',
    brand: 'Ironwood Corp',
    category: 'Living Room',
    price: 520,
    dimensions: { length: 150, width: 40, height: 50, weight: 26 },
    materials: { primary: 'Solid Pine', secondary: 'Iron hinges', finish: 'Distressed Oil' },
    color_variants: [
      { name: 'Rustic Amber', hex: '#A1887F' }
    ],
    aiMatch: 93,
    shapeType: 'tv-set',
    defaultColor: '#A1887F',
    description: 'A charming rustic entertainment center cabinet crafted from aged pine with iron meshes and storage shelves.',
    sustainabilityScore: 94
  },
  {
    id: 'f-shelf-02',
    sku: 'SHELF-WALL-007',
    name: 'Minimalist Floating Wall Shelf',
    brand: 'Moderne',
    category: 'Living Room',
    price: 110,
    dimensions: { length: 90, width: 22, height: 15, weight: 4 },
    materials: { primary: 'MDF', secondary: 'Metal bracket', finish: 'Gloss' },
    color_variants: [
      { name: 'Glossy White', hex: '#FFFFFF' },
      { name: 'Matte Black', hex: '#212121' }
    ],
    aiMatch: 89,
    shapeType: 'bookshelf',
    defaultColor: '#FFFFFF',
    description: 'Clean floating ledge shelves with hidden mounting hardware, perfect for displaying picture frames and collectibles.',
    sustainabilityScore: 75
  },

  // ================= DINING (11 items) =================
  {
    id: 'f-table-01',
    sku: 'TABLE-WOOD-003',
    name: 'Heritage Oak Dining Table',
    brand: 'Vanguard Crafts',
    category: 'Dining',
    price: 899,
    dimensions: { length: 180, width: 90, height: 75, weight: 35 },
    materials: { primary: 'Solid Oak', secondary: 'Powder-coated steel', finish: 'Satin oil' },
    color_variants: [
      { name: 'Natural Oak', hex: '#CD853F' },
      { name: 'Smoked Oak', hex: '#8B5A2B' }
    ],
    aiMatch: 91,
    shapeType: 'dining-table',
    defaultColor: '#CD853F',
    description: 'A solid rustic oak wood table supported by modern, heavy-duty industrial metal base frames.',
    sustainabilityScore: 85
  },
  {
    id: 'f-dchair-01',
    sku: 'CH-DINING-013',
    name: 'Aura Fabric Dining Chair',
    brand: 'Aethera Home',
    category: 'Dining',
    price: 180,
    dimensions: { length: 42, width: 42, height: 90, weight: 8 },
    materials: { primary: 'Woven Fabric', secondary: 'Oak Wood', finish: 'Varnished' },
    color_variants: [
      { name: 'Oatmeal Beige', hex: '#D7CCC8' },
      { name: 'Teal Blue', hex: '#006064' },
      { name: 'Sage Green', hex: '#81C784' }
    ],
    aiMatch: 94,
    shapeType: 'dining-chair',
    defaultColor: '#D7CCC8',
    description: 'A comfortable dining room accent chair with a textured fabric seat cushion, high-back support, and tapered solid oak legs.',
    sustainabilityScore: 89
  },
  {
    id: 'f-table-02',
    sku: 'TABLE-GLASS-008',
    name: 'Modern Round Glass Dining Table',
    brand: 'Moderne',
    category: 'Dining',
    price: 640,
    dimensions: { length: 120, width: 120, height: 75, weight: 29 },
    materials: { primary: 'Tempered Glass', secondary: 'Chrome legs', finish: 'Polished' },
    color_variants: [
      { name: 'Chrome / Glass', hex: '#E0E0E0' }
    ],
    aiMatch: 88,
    shapeType: 'dining-table',
    defaultColor: '#E0E0E0',
    description: 'Circular dining table with geometric interlocking chrome legs and clear tempered glass top, seating up to four.',
    sustainabilityScore: 77
  },
  {
    id: 'f-dchair-02',
    sku: 'CH-BISTRO-009',
    name: 'Industrial Wooden Bistro Chair',
    brand: 'Ironwood Corp',
    category: 'Dining',
    price: 120,
    dimensions: { length: 40, width: 40, height: 85, weight: 6 },
    materials: { primary: 'Elm Wood', secondary: 'Steel Frame', finish: 'Distressed Lacquer' },
    color_variants: [
      { name: 'Gunmetal / Elm', hex: '#3E2723' }
    ],
    aiMatch: 90,
    shapeType: 'dining-chair',
    defaultColor: '#3E2723',
    description: 'Classic Tolix-style dining chairs constructed with a heavy-duty steel skeleton and natural elm wood seat inserts.',
    sustainabilityScore: 92
  },
  {
    id: 'f-table-03',
    sku: 'TABLE-CREDENZA-010',
    name: 'Marble Top Buffet Credenza',
    brand: 'Vanguard Crafts',
    category: 'Dining',
    price: 950,
    dimensions: { length: 150, width: 42, height: 80, weight: 45 },
    materials: { primary: 'Faux Marble', secondary: 'Oak veneer', finish: 'High Gloss' },
    color_variants: [
      { name: 'White Marble / Black Wood', hex: '#212121' }
    ],
    aiMatch: 95,
    shapeType: 'dining-table',
    defaultColor: '#212121',
    description: 'A sophisticated credenza for dining rooms providing ample storage drawers and topped with a marble serving slab.',
    sustainabilityScore: 81
  },
  {
    id: 'f-stool-01',
    sku: 'STOOL-VELVET-011',
    name: 'Velvet Upholstered Bar Stool',
    brand: 'Aethera Home',
    category: 'Dining',
    price: 160,
    dimensions: { length: 40, width: 40, height: 75, weight: 7 },
    materials: { primary: 'Velvet', secondary: 'Black Steel', finish: 'Gold tipped' },
    color_variants: [
      { name: 'Forest Green', hex: '#1B5E20' },
      { name: 'Royal Indigo', hex: '#1A237E' }
    ],
    aiMatch: 92,
    shapeType: 'bar-stool',
    defaultColor: '#1B5E20',
    description: 'Luxurious high bar stool featuring vertical channel tufted velvet backrests and gold tipped metal legs.',
    sustainabilityScore: 84
  },
  {
    id: 'f-table-04',
    sku: 'TABLE-BENCH-012',
    name: 'Wood & Metal Dining Bench',
    brand: 'Ironwood Corp',
    category: 'Dining',
    price: 299,
    dimensions: { length: 150, width: 35, height: 45, weight: 16 },
    materials: { primary: 'Solid Pine', secondary: 'Wrought Iron', finish: 'Varnished' },
    color_variants: [
      { name: 'Walnut Finish', hex: '#5D4037' }
    ],
    aiMatch: 91,
    shapeType: 'dining-table',
    defaultColor: '#5D4037',
    description: 'A matching rustic bench seating option to complement industrial dining tables, accommodating three people easily.',
    sustainabilityScore: 93
  },
  {
    id: 'f-table-05',
    sku: 'TABLE-EXTEND-013',
    name: 'Walnut Extendable Dining Table',
    brand: 'Kapp & Søn',
    category: 'Dining',
    price: 1199,
    dimensions: { length: 220, width: 95, height: 75, weight: 48 },
    materials: { primary: 'Walnut Wood', secondary: 'Aluminum sliders', finish: 'Satin lacquer' },
    color_variants: [
      { name: 'American Walnut', hex: '#4E342E' }
    ],
    aiMatch: 96,
    shapeType: 'dining-table',
    defaultColor: '#4E342E',
    description: 'Features an innovative leaf insert that extends seating capacity from six to ten guests comfortably.',
    sustainabilityScore: 90
  },
  {
    id: 'f-dchair-03',
    sku: 'CHAIR-SCAND-014',
    name: 'Scandinavian Dining Armchair',
    brand: 'Kapp & Søn',
    category: 'Dining',
    price: 210,
    dimensions: { length: 50, width: 48, height: 82, weight: 9 },
    materials: { primary: 'Molded Plastic', secondary: 'Beech legs', finish: 'Matte' },
    color_variants: [
      { name: 'Chalk White', hex: '#FFFFFF' },
      { name: 'Matte Black', hex: '#212121' }
    ],
    aiMatch: 97,
    shapeType: 'dining-chair',
    defaultColor: '#FFFFFF',
    description: 'An iconic retro molded dining armchair with wood cross legs and comfy integrated armrests.',
    sustainabilityScore: 82
  },
  {
    id: 'f-stool-02',
    sku: 'STOOL-RATTAN-015',
    name: 'Woven Rattan High Stool',
    brand: 'Greenery Co',
    category: 'Dining',
    price: 140,
    dimensions: { length: 38, width: 38, height: 70, weight: 5 },
    materials: { primary: 'Natural Rattan', secondary: 'Bamboo', finish: 'Waxed' },
    color_variants: [
      { name: 'Natural Straw', hex: '#E0C068' }
    ],
    aiMatch: 89,
    shapeType: 'bar-stool',
    defaultColor: '#E0C068',
    description: 'A beautiful woven rattan breakfast bar chair bringing breezy tropical vibes to your kitchen or bar space.',
    sustainabilityScore: 100
  },
  {
    id: 'f-table-06',
    sku: 'TABLE-HUTCH-016',
    name: 'Mid-Century Sideboard Hutch',
    brand: 'Vanguard Crafts',
    category: 'Dining',
    price: 899,
    dimensions: { length: 120, width: 40, height: 160, weight: 52 },
    materials: { primary: 'Walnut veneer', secondary: 'Tempered glass', finish: 'Varnished' },
    color_variants: [
      { name: 'Rich Walnut', hex: '#3E2723' }
    ],
    aiMatch: 94,
    shapeType: 'dining-table',
    defaultColor: '#3E2723',
    description: 'Tall dining display cabinet containing glass shelves and down-lighting to exhibit your fine chinaware.',
    sustainabilityScore: 88
  },

  // ================= BEDROOM (11 items) =================
  {
    id: 'f-bed-01',
    sku: 'BED-PLAT-006',
    name: 'Zenith Platform Bed',
    brand: 'Kapp & Søn',
    category: 'Bedroom',
    price: 1150,
    dimensions: { length: 215, width: 165, height: 100, weight: 55 },
    materials: { primary: 'Walnut Wood', secondary: 'Textured fabric', finish: 'Natural oil' },
    color_variants: [
      { name: 'Walnut / Charcoal', hex: '#3E2723' },
      { name: 'Walnut / Grey', hex: '#5D4037' }
    ],
    aiMatch: 95,
    shapeType: 'bed',
    defaultColor: '#3E2723',
    description: 'Low-profile elegant bed frame with soft woven fabric headboard padding and integrated floating shelves.',
    sustainabilityScore: 90
  },
  {
    id: 'f-wardrobe-01',
    sku: 'WD-CLOSET-012',
    name: 'Nordic Tall Closet Wardrobe',
    brand: 'Kapp & Søn',
    category: 'Bedroom',
    price: 1100,
    dimensions: { length: 120, width: 55, height: 190, weight: 62 },
    materials: { primary: 'Oak Wood', secondary: 'Brushed Brass', finish: 'Natural Oil' },
    color_variants: [
      { name: 'Natural Oak', hex: '#CD853F' },
      { name: 'Dark Walnut', hex: '#3E2723' }
    ],
    aiMatch: 93,
    shapeType: 'wardrobe',
    defaultColor: '#CD853F',
    description: 'A spacious floor-to-ceiling bedroom wardrobe with double-panel doors, solid wood construction, and brushed brass handle detailing.',
    sustainabilityScore: 94
  },
  {
    id: 'f-night-01',
    sku: 'NIGHT-OAK-017',
    name: 'Floating Oak Nightstand',
    brand: 'Kapp & Søn',
    category: 'Bedroom',
    price: 199,
    dimensions: { length: 45, width: 35, height: 20, weight: 8 },
    materials: { primary: 'Solid Oak', secondary: 'Steel brackets', finish: 'Satin oil' },
    color_variants: [
      { name: 'Light Oak', hex: '#CD853F' },
      { name: 'Charcoal Black', hex: '#212121' }
    ],
    aiMatch: 96,
    shapeType: 'nightstand',
    defaultColor: '#CD853F',
    description: 'Wall-mounted single drawer bedside cabinet, saving floor area while giving full support.',
    sustainabilityScore: 92
  },
  {
    id: 'f-dresser-01',
    sku: 'DRESS-DRAWER-018',
    name: 'Modern 6-Drawer Dresser',
    brand: 'Moderne',
    category: 'Bedroom',
    price: 680,
    dimensions: { length: 120, width: 45, height: 80, weight: 35 },
    materials: { primary: 'MDF / Veneer', secondary: 'Metal runners', finish: 'Matte lacquer' },
    color_variants: [
      { name: 'Crisp White', hex: '#FFFFFF' },
      { name: 'Slate Grey', hex: '#546E7A' }
    ],
    aiMatch: 92,
    shapeType: 'dresser',
    defaultColor: '#FFFFFF',
    description: 'Bedroom chest of drawers with clean lines, smooth glides, and modern handle-less design.',
    sustainabilityScore: 84
  },
  {
    id: 'f-bed-02',
    sku: 'BED-VELVET-019',
    name: 'Tufted Velvet King Bed',
    brand: 'Aethera Home',
    category: 'Bedroom',
    price: 1399,
    dimensions: { length: 225, width: 210, height: 135, weight: 68 },
    materials: { primary: 'Velvet', secondary: 'MDF frame', finish: 'Plush tufted' },
    color_variants: [
      { name: 'Emerald Green', hex: '#004D40' },
      { name: 'Navy Blue', hex: '#0D47A1' }
    ],
    aiMatch: 94,
    shapeType: 'bed',
    defaultColor: '#004D40',
    description: 'Majestic king size bed framed in vertical tufted high-quality velvet, featuring orthopaedic slat support.',
    sustainabilityScore: 86
  },
  {
    id: 'f-wardrobe-02',
    sku: 'WD-SLIDER-020',
    name: 'Mirror Sliding Closet',
    brand: 'Moderne',
    category: 'Bedroom',
    price: 1290,
    dimensions: { length: 160, width: 60, height: 210, weight: 75 },
    materials: { primary: 'Mirror Glass', secondary: 'Oak Board', finish: 'Glazed' },
    color_variants: [
      { name: 'Mirror / Oak', hex: '#CD853F' }
    ],
    aiMatch: 91,
    shapeType: 'wardrobe',
    defaultColor: '#CD853F',
    description: 'Saves room space with dual sliding doors, one being a full-length reflection safety mirror.',
    sustainabilityScore: 80
  },
  {
    id: 'f-night-02',
    sku: 'NIGHT-WALNUT-021',
    name: 'Classic Walnut Bedside Table',
    brand: 'Vanguard Crafts',
    category: 'Bedroom',
    price: 240,
    dimensions: { length: 50, width: 40, height: 55, weight: 12 },
    materials: { primary: 'Walnut Wood', secondary: 'Gold knobs', finish: 'Natural wax' },
    color_variants: [
      { name: 'Rich Walnut', hex: '#3E2723' }
    ],
    aiMatch: 95,
    shapeType: 'nightstand',
    defaultColor: '#3E2723',
    description: 'Double-drawer storage table in warm walnut tones, featuring elegant curved corner edges.',
    sustainabilityScore: 95
  },
  {
    id: 'f-bed-03',
    sku: 'BED-LOW-022',
    name: 'Low-Profile Platform Bed',
    brand: 'Kapp & Søn',
    category: 'Bedroom',
    price: 920,
    dimensions: { length: 210, width: 160, height: 40, weight: 45 },
    materials: { primary: 'Japanese Ash', secondary: 'Plywood slats', finish: 'Natural Stain' },
    color_variants: [
      { name: 'Bleached Ash', hex: '#F5F5DC' }
    ],
    aiMatch: 97,
    shapeType: 'bed',
    defaultColor: '#F5F5DC',
    description: 'Tatami style extra-low bed frame focusing on raw wood textures and airy minimal space design.',
    sustainabilityScore: 98
  },
  {
    id: 'f-bed-04',
    sku: 'BED-CURVED-023',
    name: 'Curved Fabric Headboard Bed',
    brand: 'Aethera Home',
    category: 'Bedroom',
    price: 1100,
    dimensions: { length: 218, width: 175, height: 115, weight: 52 },
    materials: { primary: 'Bouclé Fabric', secondary: 'Pine wood', finish: 'Cream textured' },
    color_variants: [
      { name: 'Cream Bouclé', hex: '#ECEFF1' }
    ],
    aiMatch: 93,
    shapeType: 'bed',
    defaultColor: '#ECEFF1',
    description: 'Stunning curved wingback headboard lined with highly trendy textured cream bouclé upholstery.',
    sustainabilityScore: 89
  },
  {
    id: 'f-dresser-02',
    sku: 'DRESS-TALL-024',
    name: 'Tall Chest of Drawers',
    brand: 'Vanguard Crafts',
    category: 'Bedroom',
    price: 540,
    dimensions: { length: 70, width: 45, height: 130, weight: 38 },
    materials: { primary: 'Solid Cherry Wood', secondary: 'Brass tracks', finish: 'Satin oil' },
    color_variants: [
      { name: 'Warm Cherry', hex: '#8D6E63' }
    ],
    aiMatch: 94,
    shapeType: 'dresser',
    defaultColor: '#8D6E63',
    description: '5-drawer tallboy cabinet optimized for bedroom floorplans with limited width room.',
    sustainabilityScore: 96
  },
  {
    id: 'f-wardrobe-03',
    sku: 'WD-OPEN-025',
    name: 'Open Metal Clothes Rack',
    brand: 'Ironwood Corp',
    category: 'Bedroom',
    price: 280,
    dimensions: { length: 100, width: 40, height: 180, weight: 15 },
    materials: { primary: 'Steel', secondary: 'Oak base boards', finish: 'Powder Coat' },
    color_variants: [
      { name: 'Industrial Black', hex: '#212121' }
    ],
    aiMatch: 88,
    shapeType: 'wardrobe',
    defaultColor: '#212121',
    description: 'Minimalist industrial wardrobe rack exposing your garments with shelves for shoes and luggage.',
    sustainabilityScore: 91
  },

  // ================= LIGHTING (11 items) =================
  {
    id: 'f-lamp-01',
    sku: 'LAMP-MET-007',
    name: 'Orion Brass Floor Lamp',
    brand: 'Lumina Spatial',
    category: 'Lighting',
    price: 199,
    dimensions: { length: 35, width: 35, height: 160, weight: 6 },
    materials: { primary: 'Brass', secondary: 'Marble', finish: 'Brushed' },
    color_variants: [
      { name: 'Brushed Gold', hex: '#CFB53B' },
      { name: 'Satin Chrome', hex: '#E0E0E0' }
    ],
    aiMatch: 94,
    shapeType: 'floor-lamp',
    defaultColor: '#CFB53B',
    description: 'An elegant arching floor lamp with a heavy white solid marble stabilization base.',
    sustainabilityScore: 82
  },
  {
    id: 'f-lamp-02',
    sku: 'LAMP-ARC-026',
    name: 'Modern Arc Floor Lamp',
    brand: 'Lumina Spatial',
    category: 'Lighting',
    price: 249,
    dimensions: { length: 120, width: 38, height: 195, weight: 11 },
    materials: { primary: 'Stainless Steel', secondary: 'Marble Base', finish: 'Polished Chrome' },
    color_variants: [
      { name: 'Polished Chrome', hex: '#ECEFF1' }
    ],
    aiMatch: 92,
    shapeType: 'floor-lamp',
    defaultColor: '#ECEFF1',
    description: 'An overarching floor lamp throwing light downward, ideal for reading sections next to sofas.',
    sustainabilityScore: 80
  },
  {
    id: 'f-lamp-03',
    sku: 'LAMP-CERAMIC-027',
    name: 'Ceramic Bedside Table Lamp',
    brand: 'Aethera Home',
    category: 'Lighting',
    price: 95,
    dimensions: { length: 25, width: 25, height: 48, weight: 2.5 },
    materials: { primary: 'Ribbed Ceramic', secondary: 'Linen Shade', finish: 'Matte glaze' },
    color_variants: [
      { name: 'Terra Cotta', hex: '#D84315' },
      { name: 'Sand White', hex: '#F5F5DC' }
    ],
    aiMatch: 95,
    shapeType: 'floor-lamp',
    defaultColor: '#D84315',
    description: 'Small bedroom accent lighting styled with organic textured ceramic pots and a linen drum shade.',
    sustainabilityScore: 93
  },
  {
    id: 'f-pend-01',
    sku: 'PEND-RING-028',
    name: 'Minimalist LED Ring Pendant',
    brand: 'Lumina Spatial',
    category: 'Lighting',
    price: 320,
    dimensions: { length: 60, width: 60, height: 80, weight: 3.5 },
    materials: { primary: 'Aluminum', secondary: 'Silicone LED', finish: 'Brushed Charcoal' },
    color_variants: [
      { name: 'Anodized Black', hex: '#212121' }
    ],
    aiMatch: 96,
    shapeType: 'pendant-light',
    defaultColor: '#212121',
    description: 'Sleek circular ceiling hanging lamp providing uniform, dimmable indirect light sweeps.',
    sustainabilityScore: 86
  },
  {
    id: 'f-pend-02',
    sku: 'PEND-WIRE-029',
    name: 'Industrial Wire Pendant Light',
    brand: 'Ironwood Corp',
    category: 'Lighting',
    price: 85,
    dimensions: { length: 20, width: 20, height: 100, weight: 1.8 },
    materials: { primary: 'Wrought Iron', secondary: 'Copper accents', finish: 'Matte' },
    color_variants: [
      { name: 'Wrought Black', hex: '#111111' }
    ],
    aiMatch: 87,
    shapeType: 'pendant-light',
    defaultColor: '#111111',
    description: 'Cage shade hanging pendant displaying an exposed retro Edison style filament bulb.',
    sustainabilityScore: 85
  },
  {
    id: 'f-lamp-04',
    sku: 'LAMP-GLOBE-030',
    name: 'Sphere Glass Table Lamp',
    brand: 'Moderne',
    category: 'Lighting',
    price: 110,
    dimensions: { length: 22, width: 22, height: 35, weight: 2 },
    materials: { primary: 'Frosted Glass', secondary: 'Brass Base', finish: 'Polished' },
    color_variants: [
      { name: 'Frosted White / Gold', hex: '#FFFFFF' }
    ],
    aiMatch: 91,
    shapeType: 'floor-lamp',
    defaultColor: '#FFFFFF',
    description: 'Table decoration orb emitting soft diffused ambient glow, sitting on a brass ring.',
    sustainabilityScore: 78
  },
  {
    id: 'f-lamp-05',
    sku: 'LAMP-DESK-031',
    name: 'Adjustable Brass Desk Lamp',
    brand: 'Moderne',
    category: 'Lighting',
    price: 130,
    dimensions: { length: 30, width: 18, height: 50, weight: 3 },
    materials: { primary: 'Steel / Brass', secondary: 'Iron base', finish: 'Brushed brass' },
    color_variants: [
      { name: 'Brushed Brass', hex: '#CFB53B' }
    ],
    aiMatch: 93,
    shapeType: 'floor-lamp',
    defaultColor: '#CFB53B',
    description: 'Classic task lighting desk accessory with multi-jointed arms for direction shifts.',
    sustainabilityScore: 82
  },
  {
    id: 'f-pend-03',
    sku: 'PEND-GLOBES-032',
    name: 'Triple Globe Pendant Chandelier',
    brand: 'Lumina Spatial',
    category: 'Lighting',
    price: 450,
    dimensions: { length: 80, width: 25, height: 90, weight: 5.5 },
    materials: { primary: 'Opal Glass', secondary: 'Powder steel', finish: 'Matte black' },
    color_variants: [
      { name: 'Opal / Black', hex: '#FFFFFF' }
    ],
    aiMatch: 94,
    shapeType: 'pendant-light',
    defaultColor: '#FFFFFF',
    description: 'A linear triple frosted-globe hanging ceiling light fixture, fitting above dining tables.',
    sustainabilityScore: 83
  },
  {
    id: 'f-pend-04',
    sku: 'PEND-RATTAN-033',
    name: 'Woven Rattan Dome Pendant',
    brand: 'Greenery Co',
    category: 'Lighting',
    price: 175,
    dimensions: { length: 45, width: 45, height: 110, weight: 2.2 },
    materials: { primary: 'Natural Rattan', secondary: 'Jute cable', finish: 'Handwoven' },
    color_variants: [
      { name: 'Straw Beige', hex: '#E5C158' }
    ],
    aiMatch: 95,
    shapeType: 'pendant-light',
    defaultColor: '#E5C158',
    description: 'A large, light-weight woven straw dome pendant shade casting dramatic warm ray shapes.',
    sustainabilityScore: 100
  },
  {
    id: 'f-lamp-06',
    sku: 'LAMP-CORNER-034',
    name: 'Smart Ambient Corner Bar',
    brand: 'Lumina Spatial',
    category: 'Lighting',
    price: 180,
    dimensions: { length: 10, width: 10, height: 140, weight: 2.5 },
    materials: { primary: 'Anodized Aluminum', secondary: 'LED strips', finish: 'Smooth Black' },
    color_variants: [
      { name: 'RGB Black', hex: '#111111' }
    ],
    aiMatch: 86,
    shapeType: 'floor-lamp',
    defaultColor: '#111111',
    description: 'An app-controlled wall corner light bar that casts adjustable colors for room mood adjustments.',
    sustainabilityScore: 78
  },
  {
    id: 'f-lamp-07',
    sku: 'LAMP-SCONCE-035',
    name: 'Geometric Metal Sconce Light',
    brand: 'Lumina Spatial',
    category: 'Lighting',
    price: 89,
    dimensions: { length: 15, width: 12, height: 28, weight: 1.5 },
    materials: { primary: 'Steel', secondary: 'Glass bulb cover', finish: 'Golden bronze' },
    color_variants: [
      { name: 'Antique Gold', hex: '#CD7F32' }
    ],
    aiMatch: 90,
    shapeType: 'floor-lamp',
    defaultColor: '#CD7F32',
    description: 'Wall mounted structural sconce lamp giving soft upper and down casts to corridors.',
    sustainabilityScore: 81
  },

  // ================= DÉCOR (11 items) =================
  {
    id: 'f-plant-01',
    sku: 'PLANT-NAT-008',
    name: 'Fiddle Leaf Fig Pot',
    brand: 'Greenery Co',
    category: 'Décor',
    price: 85,
    dimensions: { length: 45, width: 45, height: 120, weight: 5 },
    materials: { primary: 'Ceramic Pot', secondary: 'Natural Plant', finish: 'Glazed' },
    color_variants: [
      { name: 'Matte White Pot', hex: '#FFFFFF' },
      { name: 'Terracotta Pot', hex: '#E67E22' }
    ],
    aiMatch: 89,
    shapeType: 'plant',
    defaultColor: '#27AE60',
    description: 'Lush green Fiddle Leaf Fig tree housed in an organic textured glazed ceramic drainage planter.',
    sustainabilityScore: 100
  },
  {
    id: 'f-rug-01',
    sku: 'RUG-WOOL-009',
    name: 'Marrakech Textured Rug',
    brand: 'Vanguard Crafts',
    category: 'Décor',
    price: 380,
    dimensions: { length: 240, width: 170, height: 2, weight: 12 },
    materials: { primary: 'New Zealand Wool', secondary: 'Cotton warp', finish: 'Shag woven' },
    color_variants: [
      { name: 'Cream / Charcoal', hex: '#F5F5F0' }
    ],
    aiMatch: 92,
    shapeType: 'rug',
    defaultColor: '#F5F5F0',
    description: 'Thick, hand-knotted diamond geometric pattern wool rug with soft tassels along borders.',
    sustainabilityScore: 97
  },
  {
    id: 'f-mirror-01',
    sku: 'DECOR-MIRROR-036',
    name: 'Circular Gold Wall Mirror',
    brand: 'Moderne',
    category: 'Décor',
    price: 220,
    dimensions: { length: 80, width: 80, height: 4, weight: 6 },
    materials: { primary: 'Mirror Glass', secondary: 'Brass frame', finish: 'Polished Brass' },
    color_variants: [
      { name: 'Circular Gold', hex: '#D4AF37' }
    ],
    aiMatch: 95,
    shapeType: 'mirror',
    defaultColor: '#D4AF37',
    description: 'An elegant round accent mirror bordered with a slim polished brass metal rim.',
    sustainabilityScore: 80
  },
  {
    id: 'f-rug-02',
    sku: 'DECOR-ART-037',
    name: 'Abstract Canvas Wall Art',
    brand: 'Vanguard Crafts',
    category: 'Décor',
    price: 150,
    dimensions: { length: 100, width: 75, height: 3, weight: 3 },
    materials: { primary: 'Canvas', secondary: 'Pine inner frame', finish: 'Painted acrylic' },
    color_variants: [
      { name: 'Terracotta / Navy', hex: '#D84315' }
    ],
    aiMatch: 87,
    shapeType: 'rug',
    defaultColor: '#D84315',
    description: 'Large hand-stretched canvas print displaying organic earth tone shapes and lines.',
    sustainabilityScore: 94
  },
  {
    id: 'f-plant-02',
    sku: 'PLANT-MONSTERA-038',
    name: 'Modern Monstera Plant Pot',
    brand: 'Greenery Co',
    category: 'Décor',
    price: 75,
    dimensions: { length: 50, width: 50, height: 85, weight: 4.5 },
    materials: { primary: 'Plastic liner', secondary: 'Terracotta Pot', finish: 'Matte clay' },
    color_variants: [
      { name: 'Clay Terracotta', hex: '#D84315' }
    ],
    aiMatch: 96,
    shapeType: 'plant',
    defaultColor: '#2E7D32',
    description: 'A thriving Monstera Deliciosa with split glossy green leaves housed in a rustic terracotta pot.',
    sustainabilityScore: 100
  },
  {
    id: 'f-plant-03',
    sku: 'DECOR-VASE-039',
    name: 'Solid White Ceramic Tall Vase',
    brand: 'Aethera Home',
    category: 'Décor',
    price: 55,
    dimensions: { length: 18, width: 18, height: 45, weight: 2 },
    materials: { primary: 'Stoneware', secondary: 'None', finish: 'Sandy textured' },
    color_variants: [
      { name: 'Stone White', hex: '#FAFAFA' }
    ],
    aiMatch: 88,
    shapeType: 'plant',
    defaultColor: '#FAFAFA',
    description: 'A tall stoneware vase with a narrow neck, perfect to hold dry pampas grass decorations.',
    sustainabilityScore: 92
  },
  {
    id: 'f-rug-03',
    sku: 'RUG-TURKISH-040',
    name: 'Geometric Turkish Area Rug',
    brand: 'Vanguard Crafts',
    category: 'Décor',
    price: 490,
    dimensions: { length: 300, width: 200, height: 1.5, weight: 15 },
    materials: { primary: 'Organic Cotton', secondary: 'Vegetable dyes', finish: 'Flat woven' },
    color_variants: [
      { name: 'Vintage Crimson', hex: '#B71C1C' }
    ],
    aiMatch: 93,
    shapeType: 'rug',
    defaultColor: '#B71C1C',
    description: 'A traditional low-pile Turkish kilim rug showcasing intricate crimson and indigo tribal patterns.',
    sustainabilityScore: 99
  },
  {
    id: 'f-rug-04',
    sku: 'RUG-JUTE-041',
    name: 'Natural Jute Braided Rug',
    brand: 'Greenery Co',
    category: 'Décor',
    price: 199,
    dimensions: { length: 180, width: 180, height: 2, weight: 8 },
    materials: { primary: 'Natural Jute fibre', secondary: 'Cotton thread', finish: 'Braided circle' },
    color_variants: [
      { name: 'Natural Tan', hex: '#D7CCC8' }
    ],
    aiMatch: 91,
    shapeType: 'rug',
    defaultColor: '#D7CCC8',
    description: 'A durable circular braided rug woven entirely from eco-friendly, fast-growing jute fibres.',
    sustainabilityScore: 100
  },
  {
    id: 'f-rug-05',
    sku: 'DECOR-DIVIDER-042',
    name: 'Metal Frame Room Divider',
    brand: 'Ironwood Corp',
    category: 'Décor',
    price: 270,
    dimensions: { length: 120, width: 4, height: 180, weight: 18 },
    materials: { primary: 'Iron', secondary: 'Oak slats', finish: 'Powder Black' },
    color_variants: [
      { name: 'Black Steel / Oak', hex: '#212121' }
    ],
    aiMatch: 90,
    shapeType: 'rug',
    defaultColor: '#212121',
    description: 'A 3-panel folding screen divider with wood slats, structuring workspace zones in rooms.',
    sustainabilityScore: 91
  },
  {
    id: 'f-plant-04',
    sku: 'PLANT-SNAKE-043',
    name: 'Tall Snake Plant Planter',
    brand: 'Greenery Co',
    category: 'Décor',
    price: 65,
    dimensions: { length: 30, width: 30, height: 75, weight: 4 },
    materials: { primary: 'Fiberstone Pot', secondary: 'Snake Plant', finish: 'Matte Grey' },
    color_variants: [
      { name: 'Basalt Grey Pot', hex: '#757575' }
    ],
    aiMatch: 94,
    shapeType: 'plant',
    defaultColor: '#1B5E20',
    description: 'Hardy vertical Sansevieria plant sitting in a modern lightweight fiberstone gray pot.',
    sustainabilityScore: 100
  },
  {
    id: 'f-plant-05',
    sku: 'PLANT-SUCCULENTS-044',
    name: 'Set of 3 Succulent Pots',
    brand: 'Greenery Co',
    category: 'Décor',
    price: 39,
    dimensions: { length: 12, width: 12, height: 15, weight: 1.2 },
    materials: { primary: 'Ceramic cups', secondary: 'Pebbles / Plants', finish: 'Glazed' },
    color_variants: [
      { name: 'White & Sage', hex: '#E0F2F1' }
    ],
    aiMatch: 88,
    shapeType: 'plant',
    defaultColor: '#4DB6AC',
    description: 'Cute trio of miniature succulent plants planted in glazed round stoneware pots.',
    sustainabilityScore: 100
  },

  // ================= KITCHEN (11 items) =================
  {
    id: 'f-kitchen-01',
    sku: 'KT-ISLAND-011',
    name: 'Carrara Marble Kitchen Island',
    brand: 'Vanguard Crafts',
    category: 'Kitchen',
    price: 1499,
    dimensions: { length: 170, width: 90, height: 91, weight: 85 },
    materials: { primary: 'Carrara Marble', secondary: 'Oak Wood', finish: 'Polished' },
    color_variants: [
      { name: 'Slate Grey & Marble', hex: '#2A3439' },
      { name: 'Polar White & Marble', hex: '#FFFFFF' }
    ],
    aiMatch: 97,
    shapeType: 'kitchen-island',
    defaultColor: '#2A3439',
    description: 'A premium double-wide kitchen island with a genuine polished Italian marble top, deep sink basin, and integrated slate cabinet storage.',
    sustainabilityScore: 90
  },
  {
    id: 'f-kitchen-02',
    sku: 'KT-CART-045',
    name: 'Butcher Block Prep Cart',
    brand: 'Ironwood Corp',
    category: 'Kitchen',
    price: 380,
    dimensions: { length: 85, width: 50, height: 90, weight: 22 },
    materials: { primary: 'Maple End-grain', secondary: 'Steel legs', finish: 'Food safe oil' },
    color_variants: [
      { name: 'Natural Maple', hex: '#E5C158' }
    ],
    aiMatch: 94,
    shapeType: 'kitchen-island',
    defaultColor: '#E5C158',
    description: 'Heavy end-grain maple wood top utility table on lockable rubber wheels with towel rails.',
    sustainabilityScore: 95
  },
  {
    id: 'f-kitchen-03',
    sku: 'KT-SHELF-046',
    name: 'Industrial Baker Kitchen Rack',
    brand: 'Ironwood Corp',
    category: 'Kitchen',
    price: 240,
    dimensions: { length: 90, width: 38, height: 165, weight: 25 },
    materials: { primary: 'Elm Wood boards', secondary: 'Steel frame', finish: 'Varnish' },
    color_variants: [
      { name: 'Aged Elm / Black', hex: '#4E342E' }
    ],
    aiMatch: 92,
    shapeType: 'bookshelf',
    defaultColor: '#4E342E',
    description: 'Multi-tiered storage organizer rack for microwaves, ovens, spice jars, and kitchen accessories.',
    sustainabilityScore: 93
  },
  {
    id: 'f-kitchen-04',
    sku: 'KT-POTRACK-047',
    name: 'Ceiling Mounted Pot Rack',
    brand: 'Ironwood Corp',
    category: 'Kitchen',
    price: 110,
    dimensions: { length: 90, width: 45, height: 60, weight: 6 },
    materials: { primary: 'Steel wire grid', secondary: '10 hooks', finish: 'Brushed nickel' },
    color_variants: [
      { name: 'Brushed Nickel', hex: '#E0E0E0' }
    ],
    aiMatch: 89,
    shapeType: 'bookshelf',
    defaultColor: '#E0E0E0',
    description: 'Hanging ceiling pan and pot organizer shelf with 10 hooks to save cabinet space.',
    sustainabilityScore: 90
  },
  {
    id: 'f-kcab-01',
    sku: 'KT-WALLCAB-048',
    name: 'Matte Black Wall Cabinet',
    brand: 'Moderne',
    category: 'Kitchen',
    price: 320,
    dimensions: { length: 80, width: 35, height: 70, weight: 14 },
    materials: { primary: 'MDF', secondary: 'Soft close hinges', finish: 'Matte Black' },
    color_variants: [
      { name: 'Matte Onyx', hex: '#212121' }
    ],
    aiMatch: 91,
    shapeType: 'kitchen-cabinet',
    defaultColor: '#212121',
    description: 'Stylish upper wall-mounted double door storage cabinet with sleek black hardware.',
    sustainabilityScore: 84
  },
  {
    id: 'f-kcab-02',
    sku: 'KT-OAKCAB-049',
    name: 'White Oak Upper Cabinet',
    brand: 'Kapp & Søn',
    category: 'Kitchen',
    price: 360,
    dimensions: { length: 80, width: 35, height: 70, weight: 16 },
    materials: { primary: 'White Oak Wood', secondary: 'Magnetic latches', finish: 'Matte Varnish' },
    color_variants: [
      { name: 'White Oak', hex: '#CD853F' }
    ],
    aiMatch: 93,
    shapeType: 'kitchen-cabinet',
    defaultColor: '#CD853F',
    description: 'Scandi-inspired upper wall storage unit crafted from gorgeous blonde oak veneers.',
    sustainabilityScore: 94
  },
  {
    id: 'f-kitchen-05',
    sku: 'KT-LAZY-050',
    name: 'Corner Pantry Cabinet Unit',
    brand: 'Vanguard Crafts',
    category: 'Kitchen',
    price: 580,
    dimensions: { length: 80, width: 80, height: 90, weight: 34 },
    materials: { primary: 'Plywood', secondary: 'Rotating trays', finish: 'Laminated' },
    color_variants: [
      { name: 'Warm Birch', hex: '#F5F5DC' }
    ],
    aiMatch: 95,
    shapeType: 'kitchen-island',
    defaultColor: '#F5F5DC',
    description: 'L-shape corner kitchen base cabinet with integrated rotating metal lazy-susan wire baskets.',
    sustainabilityScore: 88
  },
  {
    id: 'f-kitchen-06',
    sku: 'KT-MICROW-051',
    name: 'Compact Pantry Microwave Cart',
    brand: 'Moderne',
    category: 'Kitchen',
    price: 199,
    dimensions: { length: 60, width: 45, height: 120, weight: 15 },
    materials: { primary: 'Composite Board', secondary: 'Nylon rollers', finish: 'White laminate' },
    color_variants: [
      { name: 'Solid White', hex: '#FFFFFF' }
    ],
    aiMatch: 86,
    shapeType: 'kitchen-island',
    defaultColor: '#FFFFFF',
    description: 'Mobile rolling microwave oven stand with open wire drawer and lower cabinet.',
    sustainabilityScore: 78
  },
  {
    id: 'f-kitchen-07',
    sku: 'KT-BARCART-052',
    name: 'Luxurious Golden Bar Cart',
    brand: 'Aethera Home',
    category: 'Kitchen',
    price: 290,
    dimensions: { length: 80, width: 40, height: 85, weight: 12 },
    materials: { primary: 'Tempered Glass', secondary: 'Brass plated frame', finish: 'Mirror gloss' },
    color_variants: [
      { name: 'Polished Gold', hex: '#D4AF37' }
    ],
    aiMatch: 92,
    shapeType: 'coffee-table',
    defaultColor: '#D4AF37',
    description: 'Art-deco double tiered rolling drink cart with wine bottle and glass stemware holders.',
    sustainabilityScore: 80
  },
  {
    id: 'f-kitchen-08',
    sku: 'KT-PREPTABLE-053',
    name: 'Professional Prep Counter',
    brand: 'Ironwood Corp',
    category: 'Kitchen',
    price: 450,
    dimensions: { length: 120, width: 60, height: 90, weight: 30 },
    materials: { primary: 'Stainless Steel', secondary: 'None', finish: 'Brushed metal' },
    color_variants: [
      { name: 'Stainless Steel', hex: '#CCCCCC' }
    ],
    aiMatch: 87,
    shapeType: 'kitchen-island',
    defaultColor: '#CCCCCC',
    description: 'Heavy duty commercial kitchen grade prep table with height-adjustable wire under-shelf.',
    sustainabilityScore: 90
  },
  {
    id: 'f-kitchen-09',
    sku: 'KT-SPICEFLOAT-054',
    name: 'Walnut Floating Spice Shelves',
    brand: 'Kapp & Søn',
    category: 'Kitchen',
    price: 75,
    dimensions: { length: 60, width: 12, height: 8, weight: 2.2 },
    materials: { primary: 'Walnut Wood', secondary: 'Steel hooks', finish: 'Oiled' },
    color_variants: [
      { name: 'Warm Walnut', hex: '#3E2723' }
    ],
    aiMatch: 94,
    shapeType: 'bookshelf',
    defaultColor: '#3E2723',
    description: 'Set of two wall-mounted spice rack ledges with a lower bar containing 6 S-hooks for utensils.',
    sustainabilityScore: 96
  },

  // ================= BATHROOM (11 items) =================
  {
    id: 'f-tub-01',
    sku: 'BT-LUXURY-014',
    name: 'Serene Freestanding Bathtub',
    brand: 'Aura Bathrooms',
    category: 'Bathroom',
    price: 1350,
    dimensions: { length: 160, width: 85, height: 55, weight: 70 },
    materials: { primary: 'Acrylic Ceramic', secondary: 'Stainless Steel', finish: 'Gloss' },
    color_variants: [
      { name: 'Gloss White', hex: '#FDFDFD' },
      { name: 'Matte Charcoal', hex: '#212121' }
    ],
    aiMatch: 91,
    shapeType: 'bathtub',
    defaultColor: '#FDFDFD',
    description: 'A beautifully sculpted ergonomic freestanding oval bathtub made of high-grade heat-retaining ceramic composite with chrome fixtures.',
    sustainabilityScore: 87
  },
  {
    id: 'f-bvan-01',
    sku: 'BT-VANITY-055',
    name: 'Modern Oak Single Vanity',
    brand: 'Aura Bathrooms',
    category: 'Bathroom',
    price: 799,
    dimensions: { length: 90, width: 50, height: 82, weight: 42 },
    materials: { primary: 'White Oak Wood', secondary: 'Ceramic Sink', finish: 'Natural Oil' },
    color_variants: [
      { name: 'Natural Oak', hex: '#CD853F' }
    ],
    aiMatch: 95,
    shapeType: 'bathroom-vanity',
    defaultColor: '#CD853F',
    description: 'Single-basin bathroom vanity cabinet featuring soft-close drawer storage and integrated white sink basin top.',
    sustainabilityScore: 94
  },
  {
    id: 'f-toilet-01',
    sku: 'BT-TOILET-056',
    name: 'Classic Porcelain Toilet',
    brand: 'Aura Bathrooms',
    category: 'Bathroom',
    price: 350,
    dimensions: { length: 42, width: 68, height: 80, weight: 32 },
    materials: { primary: 'Vitreous China', secondary: 'Dual flush', finish: 'Gloss white' },
    color_variants: [
      { name: 'Glossy White', hex: '#FFFFFF' }
    ],
    aiMatch: 92,
    shapeType: 'toilet',
    defaultColor: '#FFFFFF',
    description: 'An elongated comfort-height two-piece toilet equipped with an eco dual-flush system.',
    sustainabilityScore: 96
  },
  {
    id: 'f-bvan-02',
    sku: 'BT-MEDCAB-057',
    name: 'Medicine Mirror Cabinet',
    brand: 'Moderne',
    category: 'Bathroom',
    price: 180,
    dimensions: { length: 60, width: 15, height: 75, weight: 8.5 },
    materials: { primary: 'Mirror Glass', secondary: 'Steel cabinet', finish: 'Polished edges' },
    color_variants: [
      { name: 'Silver Mirror', hex: '#FFFFFF' }
    ],
    aiMatch: 88,
    shapeType: 'bathroom-vanity',
    defaultColor: '#FFFFFF',
    description: 'Recessed or surface wall-mount bathroom mirror cabinet containing adjustable inner shelves.',
    sustainabilityScore: 83
  },
  {
    id: 'f-tub-02',
    sku: 'BT-CLAWFOOT-058',
    name: 'Clawfoot Vintage Bathtub',
    brand: 'Vanguard Crafts',
    category: 'Bathroom',
    price: 1450,
    dimensions: { length: 168, width: 80, height: 65, weight: 95 },
    materials: { primary: 'Cast Iron', secondary: 'Brass feet', finish: 'Porcelain enamel' },
    color_variants: [
      { name: 'White & Brass Claw', hex: '#FDFDFD' }
    ],
    aiMatch: 90,
    shapeType: 'bathtub',
    defaultColor: '#FDFDFD',
    description: 'Stunning traditional roll-top bathtub standing on cast iron imperial lion claw feet.',
    sustainabilityScore: 82
  },
  {
    id: 'f-bvan-03',
    sku: 'BT-DBLVANITY-059',
    name: 'Dual Marble Top Vanity',
    brand: 'Aura Bathrooms',
    category: 'Bathroom',
    price: 1499,
    dimensions: { length: 150, width: 55, height: 85, weight: 88 },
    materials: { primary: 'Marble Top', secondary: 'Birch cabinet', finish: 'Satin paint' },
    color_variants: [
      { name: 'Charcoal / Marble', hex: '#37474F' },
      { name: 'White / Marble', hex: '#FFFFFF' }
    ],
    aiMatch: 96,
    shapeType: 'bathroom-vanity',
    defaultColor: '#37474F',
    description: 'Double undermount sinks sitting in a Carrara white marble slab on a solid birch cabinet framework.',
    sustainabilityScore: 90
  },
  {
    id: 'f-toilet-02',
    sku: 'BT-WALLHUNG-060',
    name: 'Compact Wall-Hung Toilet',
    brand: 'Moderne',
    category: 'Bathroom',
    price: 499,
    dimensions: { length: 38, width: 54, height: 40, weight: 20 },
    materials: { primary: 'Ceramic', secondary: 'In-wall tank frame', finish: 'Gloss' },
    color_variants: [
      { name: 'Alpine White', hex: '#FAFAFA' }
    ],
    aiMatch: 94,
    shapeType: 'toilet',
    defaultColor: '#FAFAFA',
    description: 'Space-saving floating toilet bowl with an in-wall concealed cistern frame and dual flush panel.',
    sustainabilityScore: 85
  },
  {
    id: 'f-bvan-04',
    sku: 'BT-LINENCAB-061',
    name: 'Tall Bathroom Linen Cabinet',
    brand: 'Kapp & Søn',
    category: 'Bathroom',
    price: 450,
    dimensions: { length: 45, width: 40, height: 180, weight: 28 },
    materials: { primary: 'MDF', secondary: 'Glass door upper', finish: 'Waterproof lacquer' },
    color_variants: [
      { name: 'Satin Grey', hex: '#B0BEC5' }
    ],
    aiMatch: 91,
    shapeType: 'bathroom-vanity',
    defaultColor: '#B0BEC5',
    description: 'Tall tower linen organizer containing upper glass display door and bottom laundry hamper drawer.',
    sustainabilityScore: 88
  },
  {
    id: 'f-bvan-05',
    sku: 'BT-BAMBOOSHELF-062',
    name: 'Bamboo Towel Shelving',
    brand: 'Greenery Co',
    category: 'Bathroom',
    price: 85,
    dimensions: { length: 35, width: 30, height: 110, weight: 4.5 },
    materials: { primary: 'Natural Bamboo', secondary: 'Stainless steel', finish: 'Waterproof wax' },
    color_variants: [
      { name: 'Natural Amber', hex: '#CD853F' }
    ],
    aiMatch: 93,
    shapeType: 'bookshelf',
    defaultColor: '#CD853F',
    description: '4-tier lightweight bamboo ladder shelving unit optimized for holding bath towels and organic oils.',
    sustainabilityScore: 100
  },
  {
    id: 'f-bmirror-01',
    sku: 'BT-LEDMIRROR-063',
    name: 'Backlit LED Bathroom Mirror',
    brand: 'Lumina Spatial',
    category: 'Bathroom',
    price: 260,
    dimensions: { length: 80, width: 80, height: 3, weight: 7 },
    materials: { primary: 'Glass mirror', secondary: 'LED strips', finish: 'Anti-fog heater' },
    color_variants: [
      { name: 'Frosted Backlit', hex: '#FAFAFA' }
    ],
    aiMatch: 97,
    shapeType: 'mirror',
    defaultColor: '#FAFAFA',
    description: 'Circular wall vanity mirror featuring integrated smart touch dimming LEDs and built-in anti-fog heater.',
    sustainabilityScore: 85
  },
  {
    id: 'f-bvan-06',
    sku: 'BT-TOWELDRY-064',
    name: 'Chrome Towel Heated Dryer',
    brand: 'Lumina Spatial',
    category: 'Bathroom',
    price: 180,
    dimensions: { length: 55, width: 15, height: 95, weight: 5 },
    materials: { primary: 'Stainless steel', secondary: 'Heating wires', finish: 'Polished chrome' },
    color_variants: [
      { name: 'Polished Chrome', hex: '#CCCCCC' }
    ],
    aiMatch: 89,
    shapeType: 'floor-lamp',
    defaultColor: '#CCCCCC',
    description: 'Wall-mounted plug-in heated drying rail with 6 rungs keeping your towels warm and dry.',
    sustainabilityScore: 78
  },

  // ================= OFFICE (11 items) =================
  {
    id: 'f-desk-01',
    sku: 'DK-OFFICE-015',
    name: 'Kensington Ergonomic Office Desk',
    brand: 'Moderne',
    category: 'Office',
    price: 650,
    dimensions: { length: 140, width: 70, height: 75, weight: 40 },
    materials: { primary: 'Walnut Wood', secondary: 'Powder-coated steel', finish: 'Satin oil' },
    color_variants: [
      { name: 'Walnut & Black Steel', hex: '#8B5A2B' },
      { name: 'Ash & White Steel', hex: '#E0E0E0' }
    ],
    aiMatch: 96,
    shapeType: 'office-desk',
    defaultColor: '#8B5A2B',
    description: 'A modern computer desk with a solid walnut top, left-side drawer cabinets, heavy duty steel support frames, and built-in workspace organization.',
    sustainabilityScore: 92
  },
  {
    id: 'f-ochair-01',
    sku: 'DK-CHAIR-065',
    name: 'Pro-Mesh Ergonomic Chair',
    brand: 'Moderne',
    category: 'Office',
    price: 340,
    dimensions: { length: 65, width: 65, height: 110, weight: 16 },
    materials: { primary: 'Breathable Mesh', secondary: 'Nylon base', finish: 'Ergonomic' },
    color_variants: [
      { name: 'Onyx Black', hex: '#212121' },
      { name: 'Slate Grey', hex: '#78909C' }
    ],
    aiMatch: 98,
    shapeType: 'office-chair',
    defaultColor: '#212121',
    description: 'Executive high back task chair offering full lumbar support adjustments, 3D armrests, and synchro-tilt.',
    sustainabilityScore: 88
  },
  {
    id: 'f-desk-02',
    sku: 'DK-EXEC-066',
    name: 'L-Shaped Executive Corner Desk',
    brand: 'Vanguard Crafts',
    category: 'Office',
    price: 1150,
    dimensions: { length: 180, width: 120, height: 75, weight: 65 },
    materials: { primary: 'Mahogany wood', secondary: 'Leather blotter', finish: 'High polish' },
    color_variants: [
      { name: 'Royal Mahogany', hex: '#4E342E' }
    ],
    aiMatch: 91,
    shapeType: 'office-desk',
    defaultColor: '#4E342E',
    description: 'Stately L-shaped office corner desk providing enormous workspace area and file cabinets.',
    sustainabilityScore: 85
  },
  {
    id: 'f-ochair-02',
    sku: 'DK-LEATHERCH-067',
    name: 'Leather Swivel Office Chair',
    brand: 'Vanguard Crafts',
    category: 'Office',
    price: 420,
    dimensions: { length: 68, width: 68, height: 105, weight: 18 },
    materials: { primary: 'Vegan Leather', secondary: 'Aluminum frame', finish: 'Padded' },
    color_variants: [
      { name: 'Tan Brown', hex: '#A1887F' },
      { name: 'Charcoal Black', hex: '#212121' }
    ],
    aiMatch: 93,
    shapeType: 'office-chair',
    defaultColor: '#A1887F',
    description: 'Mid-century modern design padded office chair upholstered in synthetic caramel brown leather.',
    sustainabilityScore: 89
  },
  {
    id: 'f-desk-03',
    sku: 'DK-MINIMAL-068',
    name: 'Minimalist Metal Writing Desk',
    brand: 'Moderne',
    category: 'Office',
    price: 240,
    dimensions: { length: 100, width: 50, height: 75, weight: 14 },
    materials: { primary: 'Tempered glass', secondary: 'Steel legs', finish: 'Powder white' },
    color_variants: [
      { name: 'Glass / White', hex: '#FFFFFF' }
    ],
    aiMatch: 87,
    shapeType: 'office-desk',
    defaultColor: '#FFFFFF',
    description: 'Clean writing table with a thick frosted glass surface and sleek hairpin white legs.',
    sustainabilityScore: 78
  },
  {
    id: 'f-desk-04',
    sku: 'DK-FILE-069',
    name: 'Rolling File Storage Drawer',
    brand: 'Ironwood Corp',
    category: 'Office',
    price: 160,
    dimensions: { length: 40, width: 45, height: 60, weight: 12 },
    materials: { primary: 'Steel sheets', secondary: 'Key lock', finish: 'Black enamel' },
    color_variants: [
      { name: 'Matte Black File', hex: '#212121' }
    ],
    aiMatch: 89,
    shapeType: 'nightstand',
    defaultColor: '#212121',
    description: '3-drawer rolling legal file cabinet with central locking system, designed to roll beneath office desks.',
    sustainabilityScore: 92
  },
  {
    id: 'f-desk-05',
    sku: 'DK-WALLDESK-070',
    name: 'Floating Wall Writing Desk',
    brand: 'Kapp & Søn',
    category: 'Office',
    price: 210,
    dimensions: { length: 90, width: 45, height: 50, weight: 10 },
    materials: { primary: 'Oak veneer', secondary: 'Hidden brackets', finish: 'Satin oil' },
    color_variants: [
      { name: 'Soft Oak', hex: '#CD853F' }
    ],
    aiMatch: 95,
    shapeType: 'office-desk',
    defaultColor: '#CD853F',
    description: 'Wall-mounted secretary desk that folds shut when finished to conceal work notes.',
    sustainabilityScore: 94
  },
  {
    id: 'f-desk-06',
    sku: 'DK-BOOKCASE-071',
    name: 'Tall Walnut Office Bookcase',
    brand: 'Vanguard Crafts',
    category: 'Office',
    price: 499,
    dimensions: { length: 80, width: 30, height: 180, weight: 32 },
    materials: { primary: 'Walnut wood', secondary: 'Steel rods', finish: 'Oiled' },
    color_variants: [
      { name: 'Dark Walnut', hex: '#3E2723' }
    ],
    aiMatch: 94,
    shapeType: 'bookshelf',
    defaultColor: '#3E2723',
    description: 'Classic vertical library shelving tower containing five spacious open compartments.',
    sustainabilityScore: 96
  },
  {
    id: 'f-desk-07',
    sku: 'DK-PIPE-072',
    name: 'Industrial Pipe Study Desk',
    brand: 'Ironwood Corp',
    category: 'Office',
    price: 320,
    dimensions: { length: 120, width: 55, height: 75, weight: 20 },
    materials: { primary: 'Reclaimed Ash', secondary: 'Iron pipe legs', finish: 'Varnished' },
    color_variants: [
      { name: 'Aged Ash / Black', hex: '#4E342E' }
    ],
    aiMatch: 92,
    shapeType: 'office-desk',
    defaultColor: '#4E342E',
    description: 'Sturdy study desk built with industrial iron piping bases and reclaimed heavy ash wood boards.',
    sustainabilityScore: 95
  },
  {
    id: 'f-desk-08',
    sku: 'DK-STAND-073',
    name: 'Smart Adjusting Standing Desk',
    brand: 'Lumina Spatial',
    category: 'Office',
    price: 580,
    dimensions: { length: 140, width: 65, height: 120, weight: 38 },
    materials: { primary: 'Bamboo top', secondary: 'Dual-motor steel', finish: 'Matte lacquer' },
    color_variants: [
      { name: 'Bamboo / White Frame', hex: '#F5F5DC' }
    ],
    aiMatch: 97,
    shapeType: 'office-desk',
    defaultColor: '#F5F5DC',
    description: 'Electric dual-motor height-adjustable desk featuring programmatic memory settings and collision protection.',
    sustainabilityScore: 98
  },
  {
    id: 'f-ochair-03',
    sku: 'DK-STOOL-074',
    name: 'Fabric Accent Drafting Stool',
    brand: 'Aethera Home',
    category: 'Office',
    price: 199,
    dimensions: { length: 50, width: 50, height: 95, weight: 12 },
    materials: { primary: 'Textured Wool', secondary: 'Chrome footer ring', finish: 'Padded' },
    color_variants: [
      { name: 'Charcoal Wool', hex: '#37474F' }
    ],
    aiMatch: 90,
    shapeType: 'office-chair',
    defaultColor: '#37474F',
    description: 'Height adjustable drafting swivel stool designed for standing desks or architecture setups.',
    sustainabilityScore: 89
  }
];

// Dynamic Unsplash image pools for all categories to ensure 100% photorealistic and unique images
export const getProductImage = (p) => {
  const specificImages = {
    // Living Room
    'f-sofa-01': 'photo-1555041469-a586c61ea9bc', // Stella Velvet Sofa
    'f-chair-01': 'photo-1567538096630-e0c55bd6374c', // Nordic Accent Armchair
    'f-table-01': 'photo-1581428982868-e410dd047a90', // Horizon Glass Coffee Table
    'f-bookcase-01': 'photo-1594620302200-9a762244a156', // Industrial Iron Bookcase
    'f-tv-01': 'photo-1593305841991-05c297ba4575', // Horizon Ultra-HD Smart TV Set
    'f-sideboard-01': 'photo-1595428774223-ef52624120d2', // Mid-Century Walnut Sideboard
    
    // Bedroom
    'f-bed-01': 'photo-1505693416388-ac5ce068fe85', // Zenith Platform Bed
    'f-wardrobe-01': 'photo-1558882224-cca166733360', // Nordic Tall Closet Wardrobe
    'f-nightstand-01': 'photo-1616486338812-3dadae4b4ace', // Floating Oak Nightstand
    
    // Lighting
    'f-lamp-01': 'photo-1507473885765-e6ed057f782c', // Orion Floor Lamp
    'f-lamp-02': 'photo-1513506003901-1e6a229e2d15', // Modern Arc Floor Lamp
  };

  if (p && specificImages[p.id]) {
    return `https://images.unsplash.com/${specificImages[p.id]}?auto=format&fit=crop&w=300&q=80`;
  }

  const pools = {
    'Living Room': [
      'photo-1555041469-a586c61ea9bc', // Green sofa
      'photo-1493663284031-b7e3aefcae8e', // Yellow sofa
      'photo-1567538096630-e0c55bd6374c', // Fabric armchair
      'photo-1598300042247-d088f8ab3a91', // Leather chair
      'photo-1581428982868-e410dd047a90', // Glass table
      'photo-1595428774223-ef52624120d2', // Sideboard hutch
      'photo-1607473129014-0afb7ded0998', // Dark console
      'photo-1594620302200-9a762244a156', // Tall bookcase
      'photo-1598048145816-11f81cfbe499'  // Floating shelf
    ],
    'Dining': [
      'photo-1577140917170-285929fb55b7', // Oak table
      'photo-1530018607912-eff2df114f10', // Round table
      'photo-1503602642458-232111445657', // Fabric chair
      'photo-1581081126088-75c2e17cb751', // Bistro chair
      'photo-1506084868230-bb9d95c24759', // Bar stool
      'photo-1592078615290-033ee584e267', // Wood bench
      'photo-1604014237800-1c9102c219da', // Credenza
      'photo-1618219908412-a29a1bb7b86e'  // Hutch
    ],
    'Bedroom': [
      'photo-1505693416388-ac5ce068fe85', // Platform bed
      'photo-1540518614846-7eded433c457', // Tufted bed
      'photo-1505693395321-883724634266', // Minimal bed
      'photo-1505692795793-20f545786e36', // Curved bed
      'photo-1558882224-cca166733360', // Wardrobe closet
      'photo-1616486338812-3dadae4b4ace', // Oak drawer nightstand
      'photo-1616047006789-b7af5afb8c20'  // Sliding closet
    ],
    'Lighting': [
      'photo-1507473885765-e6ed057f782c', // Floor lamp
      'photo-1513506003901-1e6a229e2d15', // Arc lamp
      'photo-1543294001-f7cbfe92237e', // Table lamp
      'photo-1565814636199-ae8133055c1c', // Halo ring
      'photo-1517479149777-5f3b1511d5ad', // Wire lamp
      'photo-1540932239986-30128078f3c5'  // Rattan dome
    ],
    'Décor': [
      'photo-1597055181300-e3633a207518', // Fiddle leaf tree
      'photo-1545241047-6083a3684587', // Monstera plant
      'photo-1596547609652-9cf5d8d76921', // Snake plant
      'photo-1509440159596-0249088772ff', // Succulents
      'photo-1600121848594-d8644e57abab', // Marrakech rug
      'photo-1618220179428-22790b461013', // Circular mirror
      'photo-1579783900882-c0d3dad7b119', // Abstract art
      'photo-1578500494198-246f612d3b3d'  // Ceramic vase
    ],
    'Kitchen': [
      'photo-1556911220-e15b29be8c8f', // Marble island
      'photo-1556912173-3bb406ef7e77', // Prep cart
      'photo-1556912172-45b7abe8b7e1'  // Black cabinets
    ],
    'Bathroom': [
      'photo-1584622650111-993a426fbf0a', // Freestanding tub
      'photo-1620626011761-996317b8d101', // Single vanity sink
      'photo-1584622781564-1d987f7333c1'  // Modern toilet
    ],
    'Office': [
      'photo-1518455027359-f3f8164ba6bd', // Writing desk
      'photo-1505797149-43b0069ec26b', // Mesh chair
      'photo-1580481072645-022f9a6dbf27'  // Leather chair
    ]
  };

  const cat = (p && p.category) || 'Living Room';
  const pool = pools[cat] || pools['Living Room'];
  const name = (p && p.name) || '';
  const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const id = pool[hash % pool.length];
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=300&q=80`;
};

export default function SidebarCatalog({ onPlaceFurniture, wishlist, toggleWishlist, addToCartDirectly }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(1500);
  const [sortBy, setSortBy] = useState('aiMatch');
  const [showFilters, setShowFilters] = useState(false);
  const [viewingProduct, setViewingProduct] = useState(null);

  // Unique categories list
  const categories = useMemo(() => {
    return ['All', ...new Set(CATALOG_PRODUCTS.map(p => p.category))];
  }, []);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return CATALOG_PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            p.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesPrice = p.price <= priceRange;
      
      return matchesSearch && matchesCategory && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'aiMatch') return b.aiMatch - a.aiMatch;
      if (sortBy === 'priceLow') return a.price - b.price;
      if (sortBy === 'priceHigh') return b.price - a.price;
      if (sortBy === 'sustainability') return b.sustainabilityScore - a.sustainabilityScore;
      return a.name.localeCompare(b.name);
    });
  }, [searchTerm, selectedCategory, priceRange, sortBy]);

  return (
    <aside className="glass-panel" style={{
      margin: '6px 6px 12px 16px',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      height: 'calc(100vh - 90px)',
      width: '100%',
      overflow: 'hidden',
      zIndex: 10
    }}>
      {/* Search Header */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '14px' }}>
        <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
          Catalog Explorer
        </h3>
        <div style={{ position: 'relative' }}>
          <input 
            type="text" 
            placeholder="Search sofas, lamps, plants..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field"
            style={{ width: '100%', paddingLeft: '36px', height: '38px', fontSize: '0.85rem' }}
          />
          <Search size={16} style={{ position: 'absolute', left: '12px', top: '11px', color: 'var(--text-muted)' }} />
        </div>
      </div>

      {/* Tabs / Filters Panel toggle */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <button 
          className={`btn ${showFilters ? 'btn-primary' : 'btn-secondary'}`}
          onClick={() => setShowFilters(!showFilters)}
          style={{ padding: '6px 12px', fontSize: '0.8rem', width: '100%' }}
        >
          <SlidersHorizontal size={14} />
          Filters & Sorting
        </button>
      </div>

      {/* Expandable filters block */}
      {showFilters && (
        <div style={{
          backgroundColor: 'var(--surface-hover)',
          padding: '12px',
          borderRadius: 'var(--radius-md)',
          marginBottom: '12px',
          fontSize: '0.8rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          border: '1px solid var(--border-color)',
          animation: 'fadeIn 150ms ease'
        }}>
          <div>
            <label style={{ fontWeight: 600, display: 'block', marginBottom: '4px' }}>Max Price: ${priceRange}</label>
            <input 
              type="range" 
              min="50" 
              max="2000" 
              step="50"
              value={priceRange} 
              onChange={(e) => setPriceRange(Number(e.target.value))}
              style={{ width: '100%', cursor: 'pointer', accentColor: 'var(--primary-color)' }}
            />
          </div>
          <div>
            <label style={{ fontWeight: 600, display: 'block', marginBottom: '4px' }}>Sort By</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field"
              style={{ width: '100%', padding: '4px 8px', fontSize: '0.8rem' }}
            >
              <option value="aiMatch">AI Recommendation Match %</option>
              <option value="priceLow">Price: Low to High</option>
              <option value="priceHigh">Price: High to Low</option>
              <option value="sustainability">Sustainability Score</option>
              <option value="name">Alphabetical</option>
            </select>
          </div>
        </div>
      )}

      {/* Categories chips (Horizontal scroll) */}
      <div style={{
        display: 'flex',
        gap: '6px',
        overflowX: 'auto',
        paddingBottom: '8px',
        marginBottom: '10px',
        whiteSpace: 'nowrap'
      }}>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            style={{
              padding: '6px 12px',
              fontSize: '0.75rem',
              fontWeight: 600,
              borderRadius: 'var(--radius-full)',
              border: selectedCategory === category ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
              backgroundColor: selectedCategory === category ? 'var(--primary-color)' : 'var(--surface-color)',
              color: selectedCategory === category ? 'white' : 'var(--text-secondary)',
              cursor: 'pointer',
              transition: 'all var(--transition-fast)'
            }}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Scrollable products list - Flipkart-style Grid */}
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        display: 'grid', 
        gridTemplateColumns: 'repeat(2, 1fr)', 
        gridAutoRows: 'max-content',
        gap: '12px', 
        paddingRight: '4px',
        paddingBottom: '20px'
      }}>
        {filteredProducts.length === 0 ? (
          <p style={{ gridColumn: 'span 2', textAlign: 'center', padding: '30px 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            No products found matching filters.
          </p>
        ) : (
          filteredProducts.map(p => {
            const isWishlisted = wishlist.includes(p.id);
            const imgUrl = getProductImage(p);
            
            // Calculate mock Flipkart details
            const originalPrice = Math.floor(p.price * 1.35);
            const discountPercent = Math.round(((originalPrice - p.price) / originalPrice) * 100);
            const rating = Math.min(4.9, Math.max(3.8, Number((3.8 + (p.aiMatch - 80) * 0.06).toFixed(1))));
            const reviewsCount = Math.floor((p.price * 7) % 200) + 15;

            return (
              <div 
                key={p.id} 
                className="product-card" 
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface-color)',
                  border: '1px solid var(--border-color)',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  cursor: 'pointer'
                }}
              >
                {/* Wishlist Heart Icon overlay */}
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(p.id);
                  }}
                  style={{ 
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    zIndex: 10,
                    background: 'rgba(255, 255, 255, 0.75)',
                    backdropFilter: 'blur(4px)',
                    border: '1px solid rgba(0,0,0,0.05)',
                    borderRadius: '50%',
                    width: '28px',
                    height: '28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: isWishlisted ? 'var(--accent-color)' : 'var(--text-muted)',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                    transition: 'all var(--transition-fast)'
                  }}
                  title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                >
                  <Heart size={14} fill={isWishlisted ? 'var(--accent-color)' : 'none'} />
                </button>

                {/* AI Recommendation Match Badge */}
                <span className="badge badge-ai" style={{
                  position: 'absolute',
                  top: '8px',
                  left: '8px',
                  zIndex: 10,
                  fontSize: '0.55rem',
                  padding: '2px 6px',
                  borderRadius: 'var(--radius-xs)',
                  fontWeight: 700,
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                  {p.aiMatch}% MATCH
                </span>

                {/* Cover Image Container */}
                <div 
                  onClick={() => setViewingProduct(p)}
                  style={{
                    width: '100%',
                    height: '110px',
                    overflow: 'hidden',
                    backgroundColor: 'var(--surface-hover)',
                    borderBottom: '1px solid var(--border-color)',
                    position: 'relative'
                  }}
                >
                  <img 
                    src={imgUrl} 
                    alt={p.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.3s ease'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />
                </div>

                {/* Details Container */}
                <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', flex: 1, gap: '4px' }}>
                  {/* Brand name */}
                  <span style={{ 
                    fontSize: '0.6rem', 
                    fontWeight: 800, 
                    color: 'var(--text-muted)', 
                    textTransform: 'uppercase',
                    letterSpacing: '0.4px'
                  }}>
                    {p.brand}
                  </span>

                  {/* Product Title */}
                  <h4 
                    onClick={() => setViewingProduct(p)}
                    style={{ 
                      fontSize: '0.75rem', 
                      fontWeight: 700, 
                      margin: 0, 
                      textOverflow: 'ellipsis', 
                      overflow: 'hidden', 
                      whiteSpace: 'nowrap',
                      cursor: 'pointer'
                    }}
                    title={p.name}
                  >
                    {p.name}
                  </h4>

                  {/* Flipkart Rating Block */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '2px',
                      backgroundColor: '#388E3C', // Flipkart Green
                      color: '#FFF',
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      padding: '1px 5px',
                      borderRadius: '3px'
                    }}>
                      {rating} <Star size={8} fill="white" style={{ display: 'inline-block' }} />
                    </span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                      ({reviewsCount})
                    </span>
                  </div>

                  {/* Flipkart Price Block */}
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', flexWrap: 'wrap', marginTop: '2px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                      ${p.price}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                      ${originalPrice}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: '#388E3C', fontWeight: 700 }}>
                      {discountPercent}% off
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div style={{ display: 'flex', gap: '4px', marginTop: 'auto', paddingTop: '6px' }}>
                    <button 
                      onClick={() => setViewingProduct(p)}
                      className="btn-icon" 
                      style={{ width: '28px', height: '28px', borderRadius: 'var(--radius-xs)', padding: 0 }}
                      title="Product Details"
                    >
                      <Info size={12} />
                    </button>
                    <button 
                      onClick={() => onPlaceFurniture(p)}
                      className="btn btn-primary" 
                      style={{ 
                        flex: 1, 
                        height: '28px', 
                        fontSize: '0.7rem', 
                        padding: '4px 8px', 
                        borderRadius: 'var(--radius-xs)',
                        gap: '4px'
                      }}
                    >
                      <Plus size={10} />
                      Place
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Product Detail Modal */}
      {viewingProduct && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          padding: '16px',
          animation: 'fadeIn 150ms ease'
        }}>
          <div className="glass-panel" style={{
            width: '450px',
            maxWidth: '100%',
            padding: '24px',
            position: 'relative',
            backgroundColor: 'var(--surface-color)',
            animation: 'slideInUp 200ms ease'
          }}>
            <button 
              onClick={() => setViewingProduct(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'none',
                border: 'none',
                fontSize: '1.25rem',
                cursor: 'pointer',
                color: 'var(--text-primary)',
                zIndex: 2010
              }}
            >
              ✕
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span className="badge badge-ai">{viewingProduct.aiMatch}% AI Match</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>SKU: {viewingProduct.sku}</span>
            </div>
            
            {/* Detailed Modal Image */}
            <div style={{
              width: '100%',
              height: '220px',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              marginBottom: '16px',
              border: '1px solid var(--border-color)',
              position: 'relative'
            }}>
              <img 
                src={getProductImage(viewingProduct)} 
                alt={viewingProduct.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
            </div>

            <h3 style={{ fontSize: '1.4rem', marginBottom: '4px' }}>{viewingProduct.name}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>by {viewingProduct.brand}</p>
            
            <p style={{ fontSize: '0.9rem', marginBottom: '16px', color: 'var(--text-secondary)' }}>
              {viewingProduct.description}
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              backgroundColor: 'var(--surface-hover)',
              padding: '12px',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.8rem',
              marginBottom: '16px'
            }}>
              <div>
                <strong>Dimensions:</strong>
                <div>{viewingProduct.dimensions.length} × {viewingProduct.dimensions.width} × {viewingProduct.dimensions.height} cm</div>
                <div>Weight: {viewingProduct.dimensions.weight} kg</div>
              </div>
              <div>
                <strong>Material:</strong>
                <div>{viewingProduct.materials.primary}</div>
                <div>Finish: {viewingProduct.materials.finish}</div>
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <strong>Available Colors:</strong>
              <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                {viewingProduct.color_variants.map(col => (
                  <div key={col.name} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}>
                    <span style={{
                      display: 'inline-block',
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      backgroundColor: col.hex,
                      border: '1px solid var(--border-color)'
                    }}></span>
                    <span>{col.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 800 }}>${viewingProduct.price}</span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button 
                  className="btn btn-secondary"
                  onClick={() => {
                    addToCartDirectly(viewingProduct);
                    setViewingProduct(null);
                  }}
                >
                  Add to Cart
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={() => {
                    onPlaceFurniture(viewingProduct);
                    setViewingProduct(null);
                  }}
                >
                  Place in Space
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
