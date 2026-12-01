export type CollectionCategory =
  | 'All Works'
  | 'Upright Monuments'
  | 'Slant & Companion'
  | 'Benches & Estate'
  | 'Bronze & Markers';

export interface MonumentCollectionItem {
  id: string;
  title: string;
  category: Exclude<CollectionCategory, 'All Works'>;
  subtitle: string;
  dimensions: string;
  recommendedStone: string;
  finish: string;
  description: string;
  craftDetail: string;
  image?: string;
  imageAlt?: string;
  silhouetteType: 'upright' | 'slant' | 'bench' | 'ledger' | 'obelisk' | 'marker';
  featured?: boolean;
}

export interface GraniteSwatch {
  id: string;
  name: string;
  origin: string;
  toneLabel: string;
  baseColor: string;
  specklePrimary: string;
  speckleSecondary: string;
  letteringContrast: string;
  description: string;
  recommendedFor: string;
}

export interface EngravingTechnique {
  id: string;
  title: string;
  depthProfile: string;
  summary: string;
  detailNote: string;
}

export interface GalleryItem {
  id: string;
  figNumber: string;
  title: string;
  category: string;
  stoneAndCraft: string;
  year: string;
  description: string;
  image?: string;
  imageAlt?: string;
  plateVariant?: 'botanical-arch' | 'companion-study';
}

export interface HeritageMilestone {
  year: string;
  title: string;
  summary: string;
  detail: string;
}

export interface FamilyTestimonial {
  id: string;
  quote: string;
  familyName: string;
  location: string;
  memorialType: string;
  year: string;
}

export const MONUMENT_COLLECTIONS: MonumentCollectionItem[] = [
  {
    id: 'ellison-serpentine-upright',
    title: 'The Ellison Serpentine Upright',
    category: 'Upright Monuments',
    subtitle: 'Traditional upright stele with hand-pitched margin and botanical relief',
    dimensions: '36" W × 8" D × 42" H on 48" Base',
    recommendedStone: 'Georgia Blue-Gray Granite',
    finish: 'Steeled face with rock-pitched edges',
    description:
      'Balanced classical proportions crowned by a gentle serpentine crest. Designed to frame family surnames, deeply cut V-serif dates, and custom native Texas flora.',
    craftDetail: 'Hand-spaced Roman serif lettering with 3/16-inch deep shadow relief.',
    image: '/src/assets/images/hero_upright_monument_1796117873819.jpg',
    imageAlt: 'Upright carved blue-gray granite monument in a sunlit meadow cemetery',
    silhouetteType: 'upright',
    featured: true,
  },
  {
    id: 'chandler-companion-slant',
    title: 'The Hearthstone Companion Slant',
    category: 'Slant & Companion',
    subtitle: 'Dual-inscription honed slant resting on a beveled granite base',
    dimensions: '42" W × 10" D × 18" H on 54" Base',
    recommendedStone: 'Dakota Mahogany or Mauve Granite',
    finish: 'All-honed satin face with polished bevel',
    description:
      'A low, dignified profile angled gracefully toward the viewer. Ideal for side-by-side family inscriptions with generous space for a shared family name and quiet epitaph.',
    craftDetail: 'Angled 18-degree face catches morning light for effortless legibility.',
    image: '/src/assets/images/collection_companion_slant_1796117875597.jpg',
    imageAlt: 'Honed mauve-taupe granite companion slant monument on beveled stone base',
    silhouetteType: 'slant',
  },
  {
    id: 'rosemary-garden-bench',
    title: 'The Ellison Curved Sanctuary Bench',
    category: 'Benches & Estate',
    subtitle: 'Monolithic curved seat carved from a single quarry block',
    dimensions: '54" Arc W × 18" D × 30" H',
    recommendedStone: 'Sierra Silver-Gray Granite',
    finish: 'Thermal seat texture with honed backrest',
    description:
      'An invitation to pause and linger. Sculpted with a gentle concave arc and sturdy hand-dressed pedestals, turning a family plot or garden space into a place of quiet gathering.',
    craftDetail: 'Backrest inset accommodates fine botanical line carving and poetry.',
    image: '/src/assets/images/collection_garden_bench_1796117874199.jpg',
    imageAlt: 'Curved carved granite memorial garden bench surrounded by rosemary and lavender',
    silhouetteType: 'bench',
  },
  {
    id: 'meadow-flat-bronze',
    title: 'Prairie Flush Bronze & Granite',
    category: 'Bronze & Markers',
    subtitle: 'Hand-patinated cast bronze plaque set into a granite border',
    dimensions: '24" W × 12" D plaque on 28" × 16" Granite',
    recommendedStone: 'Texas Pink or Jet Mist Border',
    finish: 'Oxidized umber bronze with satin highlights',
    description:
      'Crafted to meet lawn-level cemetery regulations with lasting grace. Rich cast bronze lettering and sculpted borders develop a living patina over decades.',
    craftDetail: 'Optional sculpted flower vase recessed flush beneath the collar.',
    silhouetteType: 'marker',
  },
  {
    id: 'crosstimbers-estate-ledger',
    title: 'Cross Timbers Family Estate Stele',
    category: 'Benches & Estate',
    subtitle: 'Architectural upright column flanked by low stone wings',
    dimensions: '68" Overall Span × 46" Central Height',
    recommendedStone: 'Jet Mist Charcoal & Sierra White',
    finish: 'Polished central panel with honed wings',
    description:
      'An enduring architectural centerpiece tailored for multi-generational family plots. Combines tall central presence with understated horizontal wings.',
    craftDetail: 'Individually drafted full-scale paper blueprint approved before quarrying.',
    silhouetteType: 'obelisk',
  },
  {
    id: 'quiet-bevel-marker',
    title: 'Oakridge Pillow & Bevel Marker',
    category: 'Slant & Companion',
    subtitle: 'Subtle pitched top with clean architectural chamfers',
    dimensions: '28" W × 14" D × 10" H',
    recommendedStone: 'Georgia Blue-Gray Granite',
    finish: 'Polished top face with sawed sides',
    description:
      'Resting gently above the turf line with a slight rearward taper, offering understated permanence and clear drainage in all Texas seasons.',
    craftDetail: 'Available for individual or companion arrangements with custom borders.',
    silhouetteType: 'ledger',
  },
];

export const GRANITE_SWATCHES: GraniteSwatch[] = [
  {
    id: 'georgia-blue',
    name: 'Georgia Blue-Gray',
    origin: 'Elberton, Georgia',
    toneLabel: 'Cool Mineral Blue-Gray',
    baseColor: '#7A8386',
    specklePrimary: '#51585B',
    speckleSecondary: '#B8BFC2',
    letteringContrast: 'Crisp pale silver-white in frosted V-cut channels',
    description:
      'Fine-grained, remarkably dense, and timeless. Its balanced cool mineral tone pairs effortlessly with classical serif lettering and botanical reliefs.',
    recommendedFor: 'Upright steles, hand-carved floral reliefs, and heritage estates',
  },
  {
    id: 'texas-pink',
    name: 'Texas Sunset Pink',
    origin: 'Marble Falls, Texas',
    toneLabel: 'Warm Rose & Mineral Taupe',
    baseColor: '#9E8587',
    specklePrimary: '#634E52',
    speckleSecondary: '#D1C1C2',
    letteringContrast: 'Deep charcoal litho-inked or frosted raw granite',
    description:
      'Quarried in the Texas Hill Country, featuring warm rose-quartz crystals interlaced with muted charcoal mica. Deeply rooted in local heritage.',
    recommendedFor: 'Companion slants, historic Texas plots, and bronze borders',
  },
  {
    id: 'jet-mist',
    name: 'Jet Mist Charcoal',
    origin: 'Virginia & Domestic Quarries',
    toneLabel: 'Deep Charcoal with Silver Veining',
    baseColor: '#2E3031',
    specklePrimary: '#191A1A',
    speckleSecondary: '#7B7F80',
    letteringContrast: 'High-contrast luminous diamond etching & silver frosted cut',
    description:
      'A rich, velvety dark charcoal granite threaded with subtle mist-like mineral movement. Ideal for fine portrait etching and high-contrast typography.',
    recommendedFor: 'Laser portrait etching, honed contemporary steles, and ledgers',
  },
  {
    id: 'dakota-mahogany',
    name: 'Dakota Mauve-Mahogany',
    origin: 'Milbank, South Dakota',
    toneLabel: 'Muted Mauve-Umber',
    baseColor: '#786268',
    specklePrimary: '#47363B',
    speckleSecondary: '#B39FA4',
    letteringContrast: 'Soft frosted ivory or hand-toned umber shading',
    description:
      'Distinguished by flowing waves of muted plum, warm stone gray, and mahogany feldspar. Every slab carries a singular natural grain pattern.',
    recommendedFor: 'Architectural benches, companion monuments, and custom shapes',
  },
  {
    id: 'sierra-white',
    name: 'Sierra Pale Mineral',
    origin: 'Raymond, California',
    toneLabel: 'Porcelain Gray & Soft Sage Quartz',
    baseColor: '#C9C8C3',
    specklePrimary: '#8E8D88',
    speckleSecondary: '#ECEAE4',
    letteringContrast: 'Deeply shadowed V-cut dark-toned letters',
    description:
      'A luminous, pale porcelain-toned granite with delicate quartz flecking. Reflects bright Texas sunlight gently while framing crisp dark-shaded inscriptions.',
    recommendedFor: 'Sanctuary garden benches, serene upright tablets, and crosses',
  },
];

export const ENGRAVING_TECHNIQUES: EngravingTechnique[] = [
  {
    id: 'v-cut',
    title: 'Deep V-Cut Sandblast Lettering',
    depthProfile: '3/16" sculpted V-channel',
    summary:
      'Using hand-cut rubber stencils and high-pressure mineral grit, letters are carved into a sharp V-shaped trough that catches shifting daylight across the seasons.',
    detailNote: 'Built to remain crisp and legible for centuries without fading.',
  },
  {
    id: 'diamond-etch',
    title: 'Precision Diamond & Laser Etching',
    depthProfile: 'Micro-fracture tonal stippling',
    summary:
      'Fine diamond tips or calibrated laser optics gently fracture the polished granite surface at varying densities to render handwritten notes, landscapes, and portraits.',
    detailNote: 'Best expressed on dark, fine-grained stones such as Jet Mist Charcoal.',
  },
  {
    id: 'bas-relief',
    title: 'Hand-Sculpted Botanical Bas-Relief',
    depthProfile: 'Up to 1/2" layered relief',
    summary:
      'Layers of stencil masking and hand-guided pneumatic chiseling shape three-dimensional oak leaves, bluebonnets, olive branches, and architectural borders.',
    detailNote: 'Each floral motif is drawn full-size in our Burleson studio first.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-01',
    figNumber: 'Fig. 01',
    title: 'Oak Leaf & Acorn Stele',
    category: 'Upright Carving',
    stoneAndCraft: 'Georgia Blue-Gray · Hand-guided botanical relief',
    year: 'Burleson Memorial Park',
    description:
      'An upright tablet crowned with hand-sculpted Texas live oak foliage and clean Roman capitals spaced by hand.',
    image: '/src/assets/images/hero_upright_monument_1796117873819.jpg',
    imageAlt: 'Upright carved blue-gray granite monument with oak branch motif',
  },
  {
    id: 'gal-02',
    figNumber: 'Fig. 02',
    title: 'Curved Rosemary Sanctuary Bench',
    category: 'Garden Memorial',
    stoneAndCraft: 'Sierra Silver-Gray · Honed backrest & rock-pitched pedestals',
    year: 'Private Family Garden',
    description:
      'Designed to sit naturally beside native rosemary and lavender, inviting quiet reflection rather than standing apart from the landscape.',
    image: '/src/assets/images/collection_garden_bench_1796117874199.jpg',
    imageAlt: 'Curved granite memorial bench in a quiet garden',
  },
  {
    id: 'gal-03',
    figNumber: 'Fig. 03',
    title: 'Olive Branch & Classical V-Cut',
    category: 'Lettering Detail',
    stoneAndCraft: 'Jet Mist Charcoal · Deep V-channel & sculptural relief',
    year: 'Studio Craft Study',
    description:
      'Raking afternoon light reveals the crisp shadow geometry of deeply carved classical typography beside a sculpted olive branch.',
    image: '/src/assets/images/granite_engraving_detail_1796117874999.jpg',
    imageAlt: 'Close-up of deeply carved serif lettering and olive branch in charcoal granite',
  },
  {
    id: 'gal-04',
    figNumber: 'Fig. 04',
    title: 'Honed Companion Slant',
    category: 'Companion Memorial',
    stoneAndCraft: 'Dakota Mauve-Mahogany · Satin honed face & chamfered base',
    year: 'Cleburne Cemetery',
    description:
      'Natural mineral bands flow unbroken across the gently arched top, uniting two life stories beneath a single shared surname.',
    image: '/src/assets/images/collection_companion_slant_1796117875597.jpg',
    imageAlt: 'Honed mauve-taupe granite companion slant monument',
  },
  {
    id: 'gal-05',
    figNumber: 'Fig. 05',
    title: 'Wildflower Arch Elevation Study',
    category: 'Custom Architectural Drawing',
    stoneAndCraft: 'Full-scale vellum drafting · Proportional balance',
    year: 'Studio Archive',
    description:
      'Before a single chisel touches stone, every custom monument begins as a measured architectural drawing reviewed quietly with the family.',
    plateVariant: 'botanical-arch',
  },
  {
    id: 'gal-06',
    figNumber: 'Fig. 06',
    title: 'Hand-Chiseled Border Inspection',
    category: 'Workshop Process',
    stoneAndCraft: 'Georgia Gray · Pneumatic & hand chisel finishing',
    year: 'Ellison Street Workshop',
    description:
      'Final hand inspection of serif corners and carved oak-and-thistle relief under north-facing workshop windows.',
    image: '/src/assets/images/craftsmanship_stone_carving_1796117873614.jpg',
    imageAlt: 'Craftsman hand-inspecting carved stone relief in monument workshop',
  },
];

export const HERITAGE_MILESTONES: HeritageMilestone[] = [
  {
    year: '1970',
    title: 'The Ellison Street Workshop',
    summary: 'Founded in Burleson with a hand-cranked gantry and a single drafting table.',
    detail:
      'Established in 1970 at 216 East Ellison Street, Burleson Monuments began with a simple promise: to sit patiently with Johnson County families and craft honest stone memorials without haste or pressure.',
  },
  {
    year: '1984',
    title: 'Mastering Botanical Relief',
    summary: 'Expanding hand-sculpted shape carving and local Texas granite sourcing.',
    detail:
      'As Burleson grew from a quiet railroad town into a thriving community, our workshop deepened its craft—introducing multi-stage sandblast sculpting and direct quarry partnerships across Texas and Georgia.',
  },
  {
    year: '2003',
    title: 'Precision Meets Hand Finishing',
    summary: 'Blending digital architectural proofing with traditional chisel refinement.',
    detail:
      'We paired modern full-scale layout proofing and fine diamond etching with the irreplaceable eye of seasoned stonecutters, ensuring every portrait and letter honors a life accurately.',
  },
  {
    year: 'Today',
    title: 'Over Five Decades of Care',
    summary: 'Three generations of neighbors trusted across Burleson and North Texas.',
    detail:
      'More than fifty years after opening our doors on East Ellison Street, families return to add dates, restore older stones, and commission new monuments shaped with the same quiet reverence.',
  },
];

export const FAMILY_TESTIMONIALS: FamilyTestimonial[] = [
  {
    id: 'test-01',
    quote:
      'We walked into the shop on Ellison Street feeling overwhelmed, and left feeling deeply heard. They spread out pencil sketches on the drafting table, never rushed a single decision, and carved my mother’s wildflower border with extraordinary tenderness.',
    familyName: 'Margaret & David Holloway',
    location: 'Burleson, Texas',
    memorialType: 'Upright Georgia Gray Monument',
    year: '2024',
  },
  {
    id: 'test-02',
    quote:
      'When it was time to add my father’s final date beside my mother’s inscription from 1998, Burleson Monuments matched the exact hand-cut lettering and stone finish seamlessly. Knowing the same local workshop stands behind their stones decades later means everything.',
    familyName: 'Dr. Thomas Whitaker',
    location: 'Cleburne, Texas',
    memorialType: 'Companion Slant & On-Site Lettering',
    year: '2023',
  },
  {
    id: 'test-03',
    quote:
      'The curved granite bench they crafted for our family plot has become a place where our grandchildren actually sit and talk with their grandfather. Its proportions and finish feel quiet, solid, and completely timeless.',
    familyName: 'Evelyn Ramirez-Cross',
    location: 'Crowley, Texas',
    memorialType: 'Curved Sanctuary Memorial Bench',
    year: '2025',
  },
];
