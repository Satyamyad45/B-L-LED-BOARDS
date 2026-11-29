import {
  BackgroundFinish,
  DeliveryTier,
  ExampleBoard,
  FontOption,
  LedColorOption,
  LightingModeId,
  MaterialOption,
  MountingOption,
  PlateConfig,
  ShapeOption,
  SizeOption,
} from '../types/signage';

export function formatInr(amountInr: number): string {
  return `₹${Math.round(amountInr).toLocaleString('en-IN')}`;
}

export const MATERIALS: MaterialOption[] = [
  {
    id: 'acrylic-ss304',
    name: 'Cast Acrylic & 304 Stainless Steel',
    shortName: 'Acrylic & SS 304',
    grade: 'Outdoor Marine Grade',
    thicknessMm: 10,
    weatherRating: 'IP67 Waterproof',
    warrantyYears: 5,
    basePriceInr: 2490,
    leadTimeDays: '3–4 days',
    description:
      'CNC-routed matte cast acrylic bonded to a corrosion-resistant 304 stainless steel chassis with sealed silicone LED channels.',
    highlight: 'Best value for apartment entrances & exterior gates',
    swatchGradient: 'linear-gradient(135deg, #2C3036 0%, #525861 50%, #1F2328 100%)',
  },
  {
    id: 'anodized-aluminum',
    name: 'Anodized Aerospace Aluminum',
    shortName: 'Anodized Aluminum',
    grade: '6061-T6 Architectural',
    thicknessMm: 8,
    weatherRating: 'IP67 UV-Sealed',
    warrantyYears: 7,
    basePriceInr: 3490,
    leadTimeDays: '4–5 days',
    description:
      'Ultra-flat laser-cut architectural aluminum finished in bead-blasted anodization that resists monsoon rain and harsh Indian sun.',
    highlight: 'Razor-sharp contemporary profile with concealed light wells',
    swatchGradient: 'linear-gradient(135deg, #1E2024 0%, #383C42 50%, #141618 100%)',
  },
  {
    id: 'teak-frosted-glass',
    name: 'Seasoned Teak & Frosted Glass',
    shortName: 'Teak & Glass',
    grade: 'Kiln-Dried Sagwan Teak',
    thicknessMm: 18,
    weatherRating: 'IP65 Covered Porch',
    warrantyYears: 5,
    basePriceInr: 4290,
    leadTimeDays: '5–6 days',
    description:
      'Hand-oiled solid Indian teak frame paired with 6mm acid-etched tempered glass for warm edge-lit architectural diffusion.',
    highlight: 'Organic timber grain with luminous frosted glass diffuser',
    swatchGradient: 'linear-gradient(135deg, #5A3A24 0%, #7C5336 52%, #3D2617 100%)',
  },
  {
    id: 'brushed-solid-brass',
    name: 'Brushed Solid Brass',
    shortName: 'Solid Brass',
    grade: 'C360 Architectural Brass',
    thicknessMm: 6,
    weatherRating: 'IP67 Exterior Grade',
    warrantyYears: 10,
    basePriceInr: 5490,
    leadTimeDays: '5–7 days',
    description:
      'Heavy-gauge solid brass hand-grained on a linear satin belt and clear-coated to preserve warm champagne luster with deep halo wash.',
    highlight: 'Heirloom weight and unmistakable golden architectural glow',
    swatchGradient: 'linear-gradient(135deg, #9B783B 0%, #DEC07C 48%, #7D5E29 100%)',
  },
  {
    id: 'titanium-mirror-steel',
    name: 'Titanium-Coated Mirror Steel',
    shortName: 'Titanium Mirror',
    grade: 'PVD 316L Mirror Steel',
    thicknessMm: 12,
    weatherRating: 'IP68 Coastal Grade',
    warrantyYears: 12,
    basePriceInr: 6990,
    leadTimeDays: '6–8 days',
    description:
      'Physical vapor deposition (PVD) titanium gold or obsidian mirror over marine 316L steel with bevelled edges and floating halo.',
    highlight: 'Flagship bungalow specification for coastal & luxury villas',
    swatchGradient: 'linear-gradient(135deg, #272219 0%, #C6A364 46%, #18140E 100%)',
  },
];

export const BACKGROUND_FINISHES: BackgroundFinish[] = [
  {
    id: 'matte-obsidian',
    name: 'Matte Obsidian Black',
    category: 'Powder-Coat',
    surfaceCss: 'linear-gradient(145deg, #1A1B1E 0%, #101113 100%)',
    textColor: '#F3EFE6',
    secondaryTextColor: '#C5BBA8',
    borderColor: 'rgba(255, 255, 255, 0.14)',
    isDarkSurface: true,
    priceDeltaInr: 0,
  },
  {
    id: 'brushed-brass-plate',
    name: 'Brushed Champagne Brass',
    category: 'Metallic Grain',
    surfaceCss:
      'repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 3px), linear-gradient(135deg, #9C7D42 0%, #CFAF6E 48%, #856832 100%)',
    textColor: '#1B160D',
    secondaryTextColor: '#2E2515',
    borderColor: 'rgba(255, 232, 180, 0.45)',
    isDarkSurface: false,
    priceDeltaInr: 950,
  },
  {
    id: 'dark-walnut-grain',
    name: 'Seasoned Teak Timber',
    category: 'Natural Wood',
    surfaceCss:
      'repeating-linear-gradient(4deg, rgba(16,8,3,0.22) 0px, rgba(16,8,3,0.22) 2px, transparent 2px, transparent 14px), linear-gradient(135deg, #4B301E 0%, #63402A 50%, #372214 100%)',
    textColor: '#F7EFE2',
    secondaryTextColor: '#DFC9AA',
    borderColor: 'rgba(218, 179, 132, 0.25)',
    isDarkSurface: true,
    priceDeltaInr: 750,
  },
  {
    id: 'frosted-acrylic-ice',
    name: 'Frosted Ice Acrylic',
    category: 'Translucent',
    surfaceCss:
      'linear-gradient(145deg, rgba(236, 240, 245, 0.92) 0%, rgba(208, 216, 226, 0.88) 100%)',
    textColor: '#1A2029',
    secondaryTextColor: '#434C59',
    borderColor: 'rgba(255, 255, 255, 0.7)',
    isDarkSurface: false,
    priceDeltaInr: 450,
  },
  {
    id: 'architectural-slate',
    name: 'Charcoal Slate Stone',
    category: 'Mineral Matte',
    surfaceCss:
      'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 0), linear-gradient(155deg, #2E3238 0%, #202328 100%)',
    textColor: '#EFECE6',
    secondaryTextColor: '#B8BDC4',
    borderColor: 'rgba(255, 255, 255, 0.16)',
    isDarkSurface: true,
    priceDeltaInr: 650,
  },
  {
    id: 'travertine-limestone',
    name: 'Warm Limestone Travertine',
    category: 'Natural Stone',
    surfaceCss:
      'repeating-linear-gradient(90deg, rgba(110,95,75,0.06) 0px, rgba(110,95,75,0.06) 2px, transparent 2px, transparent 12px), linear-gradient(135deg, #E2D9C8 0%, #CFC3AD 100%)',
    textColor: '#1E1B16',
    secondaryTextColor: '#52493D',
    borderColor: 'rgba(130, 114, 90, 0.35)',
    isDarkSurface: false,
    priceDeltaInr: 850,
  },
  {
    id: 'smoked-titanium',
    name: 'Smoked Titanium Mirror',
    category: 'PVD Mirror',
    surfaceCss:
      'linear-gradient(125deg, #1E1C19 0%, #3E3930 35%, #171512 65%, #2D2922 100%)',
    textColor: '#EAD7B0',
    secondaryTextColor: '#C4AE83',
    borderColor: 'rgba(218, 187, 126, 0.42)',
    isDarkSurface: true,
    priceDeltaInr: 1200,
  },
  {
    id: 'emerald-patina',
    name: 'Deep Forest Enamel',
    category: 'Architectural Coat',
    surfaceCss: 'linear-gradient(145deg, #162822 0%, #0E1B17 100%)',
    textColor: '#EFECE4',
    secondaryTextColor: '#B8CFC4',
    borderColor: 'rgba(176, 212, 195, 0.24)',
    isDarkSurface: true,
    priceDeltaInr: 550,
  },
];

export const SHAPES: ShapeOption[] = [
  {
    id: 'rectangle',
    name: 'Architectural Rectangle',
    subtitle: 'Crisp 90° bevelled edges',
    priceDeltaInr: 0,
  },
  {
    id: 'arch',
    name: 'Heritage Arch',
    subtitle: 'Soft domed top silhouette',
    priceDeltaInr: 750,
  },
  {
    id: 'pill',
    name: 'Stadium Capsule',
    subtitle: 'Full radius end curves',
    priceDeltaInr: 550,
  },
  {
    id: 'octagon',
    name: 'Cut-Corner Octagon',
    subtitle: 'Chamfered estate geometry',
    priceDeltaInr: 850,
  },
  {
    id: 'circle',
    name: 'Circular Medallion',
    subtitle: 'Balanced 1:1 round crest',
    priceDeltaInr: 650,
  },
  {
    id: 'shield',
    name: 'Beveled Crest Shield',
    subtitle: 'Tapered architectural herald',
    priceDeltaInr: 950,
  },
];

export const FONTS: FontOption[] = [
  {
    id: 'cinzel',
    name: 'Cinzel Roman',
    category: 'Engraved Serif',
    cssFamily: "'Cinzel', serif",
    defaultTrackingEm: 0.14,
    fontWeight: 600,
    sampleLabel: 'SHARMA NIVAS',
  },
  {
    id: 'montserrat',
    name: 'Montserrat Architectural',
    category: 'Geometric Sans',
    cssFamily: "'Montserrat', sans-serif",
    defaultTrackingEm: 0.12,
    fontWeight: 600,
    sampleLabel: 'ANANYA VERMA',
  },
  {
    id: 'cormorant',
    name: 'Cormorant Editorial',
    category: 'Luxury Serif',
    cssFamily: "'Cormorant Garamond', serif",
    defaultTrackingEm: 0.06,
    fontWeight: 600,
    sampleLabel: 'Mehta Villa',
  },
  {
    id: 'great-vibes',
    name: 'Vibes Calligraphic',
    category: 'Hand Script',
    cssFamily: "'Great Vibes', cursive",
    defaultTrackingEm: 0.02,
    fontWeight: 400,
    sampleLabel: 'The Deshmukhs',
  },
  {
    id: 'archivo',
    name: 'Archivo Monolith',
    category: 'Industrial Sans',
    cssFamily: "'Archivo', sans-serif",
    defaultTrackingEm: 0.08,
    fontWeight: 700,
    sampleLabel: 'PATEL STUDIO',
  },
  {
    id: 'dm-serif',
    name: 'DM Display Serif',
    category: 'Classic House',
    cssFamily: "'DM Serif Display', serif",
    defaultTrackingEm: 0.04,
    fontWeight: 400,
    sampleLabel: 'Kapoor House',
  },
];

export const LED_COLORS: LedColorOption[] = [
  {
    id: 'warm-2700k',
    name: 'Warm Architectural',
    kelvinLabel: '2700K',
    coreHex: '#FFD89B',
    haloRgba: 'rgba(255, 196, 108, 0.85)',
    softTextGlow: 'rgba(255, 212, 138, 0.9)',
    priceDeltaInr: 0,
  },
  {
    id: 'neutral-4000k',
    name: 'Natural Daylight',
    kelvinLabel: '4000K',
    coreHex: '#FFF6E8',
    haloRgba: 'rgba(255, 245, 224, 0.85)',
    softTextGlow: 'rgba(255, 249, 236, 0.92)',
    priceDeltaInr: 0,
  },
  {
    id: 'cool-6500k',
    name: 'Crisp Ice White',
    kelvinLabel: '6500K',
    coreHex: '#EBF4FF',
    haloRgba: 'rgba(196, 224, 255, 0.85)',
    softTextGlow: 'rgba(225, 240, 255, 0.95)',
    priceDeltaInr: 0,
  },
  {
    id: 'amber-gold',
    name: 'Amber Glow',
    kelvinLabel: '2200K',
    coreHex: '#FFAE42',
    haloRgba: 'rgba(255, 152, 42, 0.85)',
    softTextGlow: 'rgba(255, 178, 72, 0.92)',
    priceDeltaInr: 350,
  },
  {
    id: 'rose-champagne',
    name: 'Rose Champagne',
    kelvinLabel: '3100K',
    coreHex: '#F7C8C0',
    haloRgba: 'rgba(244, 172, 160, 0.8)',
    softTextGlow: 'rgba(252, 208, 200, 0.9)',
    priceDeltaInr: 450,
  },
  {
    id: 'emerald-halo',
    name: 'Sage Emerald',
    kelvinLabel: '525nm',
    coreHex: '#9DF0C8',
    haloRgba: 'rgba(84, 218, 158, 0.78)',
    softTextGlow: 'rgba(148, 242, 196, 0.9)',
    priceDeltaInr: 450,
  },
  {
    id: 'soft-cobalt',
    name: 'Slate Cobalt',
    kelvinLabel: '470nm',
    coreHex: '#9AC6FF',
    haloRgba: 'rgba(92, 158, 255, 0.82)',
    softTextGlow: 'rgba(154, 198, 255, 0.92)',
    priceDeltaInr: 450,
  },
];

export const LIGHTING_MODES: {
  id: LightingModeId;
  name: string;
  description: string;
  priceDeltaInr: number;
}[] = [
  {
    id: 'backlit-halo',
    name: 'Backlit Wall Halo',
    description: 'Floating standoff spacers project a soft perimeter glow onto the wall.',
    priceDeltaInr: 0,
  },
  {
    id: 'face-lit',
    name: 'Face-Lit Typography',
    description: 'CNC-inlaid translucent acrylic letters glow directly from the plate face.',
    priceDeltaInr: 850,
  },
  {
    id: 'edge-lit',
    name: 'Edge-Lit Frosted Rim',
    description: 'Diffused illumination travels through a beveled acrylic or glass edge.',
    priceDeltaInr: 650,
  },
  {
    id: 'dual-glow',
    name: 'Dual Halo + Face Lit',
    description: 'Simultaneous wall-wash halo and illuminated typography for maximum legibility.',
    priceDeltaInr: 1350,
  },
];

export const SIZES: SizeOption[] = [
  {
    id: 'compact',
    name: 'Compact',
    dimensionsIn: '12" × 6"',
    dimensionsCm: '30 × 15 cm',
    aspectRatioClass: 'w-[340px] h-[170px]',
    priceMultiplier: 1.0,
  },
  {
    id: 'standard',
    name: 'Standard',
    dimensionsIn: '18" × 9"',
    dimensionsCm: '45 × 23 cm',
    aspectRatioClass: 'w-[410px] h-[205px]',
    priceMultiplier: 1.32,
  },
  {
    id: 'grand',
    name: 'Grand Entry',
    dimensionsIn: '24" × 12"',
    dimensionsCm: '60 × 30 cm',
    aspectRatioClass: 'w-[470px] h-[235px]',
    priceMultiplier: 1.65,
  },
  {
    id: 'estate',
    name: 'Bungalow Gate',
    dimensionsIn: '30" × 14"',
    dimensionsCm: '76 × 36 cm',
    aspectRatioClass: 'w-[510px] h-[240px]',
    priceMultiplier: 1.98,
  },
];

export const MOUNTINGS: MountingOption[] = [
  {
    id: 'concealed-studs',
    name: 'Concealed Brass Studs (12V IP67)',
    summary: 'Invisible rear threaded rods + waterproof 12V Indian plug driver included.',
    powerType: '230V AC to 12V IP67 Driver',
    showCornerStuds: false,
    priceDeltaInr: 0,
  },
  {
    id: 'exposed-standoffs',
    name: 'Machined Corner Standoffs',
    summary: '4 solid architectural cap bolts raising the plate 18mm off the wall.',
    powerType: '230V AC to 12V IP67 Driver',
    showCornerStuds: true,
    priceDeltaInr: 650,
  },
  {
    id: 'dusk-dawn-sensor',
    name: 'Auto Dusk-to-Dawn Photocell + Dimmer',
    summary: 'Automatically powers on at sunset and includes wall dimmer controller.',
    powerType: 'Auto Photocell 12V Kit',
    showCornerStuds: false,
    priceDeltaInr: 1250,
  },
  {
    id: 'solar-battery',
    name: 'Wire-Free Solar Lithium Pack',
    summary: 'Remote weatherproof mini solar panel with 4-night lithium reserve.',
    powerType: 'Wire-Free Solar 12V',
    showCornerStuds: true,
    priceDeltaInr: 1850,
  },
];

export const DELIVERY_TIERS: DeliveryTier[] = [
  {
    id: 'standard-home',
    name: 'Standard Pan-India Home Delivery',
    eta: '5–7 business days after fabrication',
    description:
      'Custom foam-molded wooden crate shipping across India with transit insurance and 1:1 drill template.',
    priceInr: 0,
    supportsCod: true,
  },
  {
    id: 'express-doorstep',
    name: 'Express Air Doorstep Courier',
    eta: '2–3 business days after fabrication',
    description:
      'Priority air courier to all major Indian metros with live SMS tracking and signature doorstep delivery.',
    priceInr: 490,
    supportsCod: true,
  },
  {
    id: 'white-glove-install',
    name: 'Technician Delivery & Wall Mounting',
    eta: 'Scheduled 3–5 day technician slot',
    description:
      'Delivered by our trained technician who drills masonry/wood anchors, seals the 12V driver, and calibrates dimmer intensity.',
    priceInr: 1490,
    supportsCod: false,
  },
];

export const DEFAULT_PLATE_CONFIG: PlateConfig = {
  primaryText: 'SHARMA NIVAS',
  secondaryText: 'RAJESH & SUNITA SHARMA',
  houseNumber: 'NO. 18',
  crestIcon: 'none',
  shape: 'rectangle',
  materialId: 'brushed-solid-brass',
  backgroundId: 'matte-obsidian',
  fontId: 'cinzel',
  fontSizeScale: 1.0,
  letterSpacing: 0.14,
  ledColorId: 'warm-2700k',
  lightingMode: 'dual-glow',
  lightIntensity: 85,
  sizeId: 'standard',
  mountingId: 'concealed-studs',
  wallTime: 'dusk',
  wallSurface: 'travertine',
};

export const EXAMPLE_BOARDS: ExampleBoard[] = [
  {
    id: 'ex-sharma-nivas',
    title: 'Sharma Nivas Monolith',
    subtitle: 'Matte obsidian face with brushed brass lettering and warm 2700K wall wash.',
    imageUrl: '/src/assets/images/hero_led_nameplate_in_1795952856451.jpg',
    category: 'Villa Entryway',
    dimensions: '24" × 12"',
    materialLabel: 'Brushed Solid Brass',
    lightingLabel: 'Dual Halo + Face Lit · 2700K',
    presetConfig: {
      ...DEFAULT_PLATE_CONFIG,
      primaryText: 'SHARMA NIVAS',
      secondaryText: 'RAJESH & SUNITA SHARMA',
      houseNumber: 'NO. 18',
      shape: 'rectangle',
      materialId: 'brushed-solid-brass',
      backgroundId: 'matte-obsidian',
      fontId: 'cinzel',
      ledColorId: 'warm-2700k',
      lightingMode: 'dual-glow',
      lightIntensity: 88,
      sizeId: 'grand',
      wallTime: 'dusk',
      wallSurface: 'travertine',
    },
  },
  {
    id: 'ex-kapoor-arch',
    title: 'Kapoor Residence Brass Arch',
    subtitle: 'Hand-grained solid brass dome with recessed typography and warm halo backlight.',
    imageUrl: '/src/assets/images/board_brass_arch_in_1795952856618.jpg',
    category: 'Bungalow & Residence',
    dimensions: '18" × 9"',
    materialLabel: 'Brushed Solid Brass',
    lightingLabel: 'Backlit Wall Halo · 2700K',
    presetConfig: {
      ...DEFAULT_PLATE_CONFIG,
      primaryText: 'KAPOOR RESIDENCE',
      secondaryText: 'EST. 2019',
      houseNumber: '',
      shape: 'arch',
      materialId: 'brushed-solid-brass',
      backgroundId: 'brushed-brass-plate',
      fontId: 'cinzel',
      letterSpacing: 0.1,
      ledColorId: 'warm-2700k',
      lightingMode: 'backlit-halo',
      lightIntensity: 82,
      sizeId: 'standard',
      mountingId: 'exposed-standoffs',
      wallTime: 'night',
      wallSurface: 'slate',
    },
  },
  {
    id: 'ex-verma-modern',
    title: 'Dr. Ananya Verma Linear',
    subtitle: 'Ultra-slim anodized aluminum plate with luminous 4000K floating acrylic letters.',
    imageUrl: '/src/assets/images/board_slate_modern_in_1795952857400.jpg',
    category: 'Studio & Clinic',
    dimensions: '24" × 12"',
    materialLabel: 'Anodized Aerospace Aluminum',
    lightingLabel: 'Face-Lit Typography · 4000K',
    presetConfig: {
      ...DEFAULT_PLATE_CONFIG,
      primaryText: 'DR. ANANYA VERMA',
      secondaryText: 'SENIOR ARCHITECT · SUITE 402',
      houseNumber: '',
      shape: 'rectangle',
      materialId: 'anodized-aluminum',
      backgroundId: 'matte-obsidian',
      fontId: 'montserrat',
      letterSpacing: 0.11,
      ledColorId: 'neutral-4000k',
      lightingMode: 'face-lit',
      lightIntensity: 92,
      sizeId: 'grand',
      mountingId: 'concealed-studs',
      wallTime: 'day',
      wallSurface: 'concrete',
    },
  },
  {
    id: 'ex-nair-teak',
    title: 'Rajesh & Priya Nair Teak',
    subtitle: 'Kiln-dried Sagwan teak frame housing an edge-lit frosted glass diffuser panel.',
    imageUrl: '/src/assets/images/board_walnut_warm_in_1795952858407.jpg',
    category: 'Apartment & Villa',
    dimensions: '18" × 9"',
    materialLabel: 'Seasoned Teak & Frosted Glass',
    lightingLabel: 'Edge-Lit Frosted Rim · 2200K',
    presetConfig: {
      ...DEFAULT_PLATE_CONFIG,
      primaryText: 'RAJESH & PRIYA NAIR',
      secondaryText: 'VILLA NO. 12',
      houseNumber: '',
      shape: 'rectangle',
      materialId: 'teak-frosted-glass',
      backgroundId: 'dark-walnut-grain',
      fontId: 'cormorant',
      letterSpacing: 0.06,
      ledColorId: 'amber-gold',
      lightingMode: 'edge-lit',
      lightIntensity: 80,
      sizeId: 'standard',
      mountingId: 'concealed-studs',
      wallTime: 'dusk',
      wallSurface: 'travertine',
    },
  },
  {
    id: 'ex-malhotra-octagon',
    title: 'The Malhotra House Octagon',
    subtitle: 'Bevelled titanium-gold mirror steel octagon with champagne halo projection.',
    imageUrl: '/src/assets/images/board_titanium_estate_in_1795952857996.jpg',
    category: 'Bungalow Gatehouse',
    dimensions: '18" × 9"',
    materialLabel: 'Titanium-Coated Mirror Steel',
    lightingLabel: 'Dual Halo + Face Lit · 3100K',
    presetConfig: {
      ...DEFAULT_PLATE_CONFIG,
      primaryText: 'THE MALHOTRA HOUSE',
      secondaryText: 'BLOCK C · VASANT VIHAR',
      houseNumber: '24',
      crestIcon: 'diamond',
      shape: 'octagon',
      materialId: 'titanium-mirror-steel',
      backgroundId: 'smoked-titanium',
      fontId: 'cinzel',
      letterSpacing: 0.12,
      ledColorId: 'rose-champagne',
      lightingMode: 'backlit-halo',
      lightIntensity: 90,
      sizeId: 'standard',
      mountingId: 'concealed-studs',
      wallTime: 'night',
      wallSurface: 'slate',
    },
  },
  {
    id: 'ex-deshmukh-pill',
    title: 'Deshmukh Garden Capsule',
    subtitle: 'Deep forest enamel stadium capsule with crisp warm white script illumination.',
    imageUrl: null,
    category: 'Garden Villa',
    dimensions: '18" × 9"',
    materialLabel: 'Cast Acrylic & 304 Stainless Steel',
    lightingLabel: 'Dual Halo + Face Lit · 2700K',
    presetConfig: {
      ...DEFAULT_PLATE_CONFIG,
      primaryText: 'The Deshmukhs',
      secondaryText: 'AARAV & MEERA DESHMUKH',
      houseNumber: 'PLOT 07',
      crestIcon: 'lotus',
      shape: 'pill',
      materialId: 'acrylic-ss304',
      backgroundId: 'emerald-patina',
      fontId: 'great-vibes',
      fontSizeScale: 1.15,
      letterSpacing: 0.02,
      ledColorId: 'warm-2700k',
      lightingMode: 'dual-glow',
      lightIntensity: 84,
      sizeId: 'standard',
      mountingId: 'dusk-dawn-sensor',
      wallTime: 'night',
      wallSurface: 'travertine',
    },
  },
];

export interface PriceBreakdown {
  materialInr: number;
  finishInr: number;
  shapeInr: number;
  lightingInr: number;
  mountingInr: number;
  sizeMultiplier: number;
  totalInr: number;
}

export function calculatePlatePrice(config: PlateConfig): PriceBreakdown {
  const material = MATERIALS.find((m) => m.id === config.materialId) ?? MATERIALS[0];
  const finish =
    BACKGROUND_FINISHES.find((b) => b.id === config.backgroundId) ?? BACKGROUND_FINISHES[0];
  const shape = SHAPES.find((s) => s.id === config.shape) ?? SHAPES[0];
  const ledColor = LED_COLORS.find((c) => c.id === config.ledColorId) ?? LED_COLORS[0];
  const lightingMode =
    LIGHTING_MODES.find((m) => m.id === config.lightingMode) ?? LIGHTING_MODES[0];
  const size = SIZES.find((s) => s.id === config.sizeId) ?? SIZES[1];
  const mounting = MOUNTINGS.find((s) => s.id === config.mountingId) ?? MOUNTINGS[0];

  const materialInr = material.basePriceInr;
  const finishInr = finish.priceDeltaInr;
  const shapeInr = shape.priceDeltaInr;
  const lightingInr = ledColor.priceDeltaInr + lightingMode.priceDeltaInr;
  const mountingInr = mounting.priceDeltaInr;

  const subtotalBeforeSize = materialInr + finishInr + shapeInr + lightingInr;
  const totalInr = Math.round((subtotalBeforeSize * size.priceMultiplier + mountingInr) / 10) * 10;

  return {
    materialInr,
    finishInr,
    shapeInr,
    lightingInr,
    mountingInr,
    sizeMultiplier: size.priceMultiplier,
    totalInr,
  };
}
