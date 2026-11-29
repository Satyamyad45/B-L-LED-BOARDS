export type PlateShapeId =
  | 'rectangle'
  | 'arch'
  | 'pill'
  | 'octagon'
  | 'circle'
  | 'shield';

export type LightingModeId =
  | 'backlit-halo'
  | 'face-lit'
  | 'edge-lit'
  | 'dual-glow';

export type WallTimeOfDay = 'night' | 'dusk' | 'day';

export type WallSurfaceId = 'slate' | 'travertine' | 'concrete' | 'teak';

export type CrestIconId = 'none' | 'home' | 'lotus' | 'compass' | 'diamond' | 'arch';

export interface MaterialOption {
  id: string;
  name: string;
  shortName: string;
  grade: string;
  thicknessMm: number;
  weatherRating: string;
  warrantyYears: number;
  basePriceInr: number;
  leadTimeDays: string;
  description: string;
  highlight: string;
  swatchGradient: string;
}

export interface BackgroundFinish {
  id: string;
  name: string;
  category: string;
  surfaceCss: string;
  textColor: string;
  secondaryTextColor: string;
  borderColor: string;
  isDarkSurface: boolean;
  priceDeltaInr: number;
}

export interface ShapeOption {
  id: PlateShapeId;
  name: string;
  subtitle: string;
  priceDeltaInr: number;
}

export interface FontOption {
  id: string;
  name: string;
  category: string;
  cssFamily: string;
  defaultTrackingEm: number;
  fontWeight: number;
  sampleLabel: string;
}

export interface LedColorOption {
  id: string;
  name: string;
  kelvinLabel: string;
  coreHex: string;
  haloRgba: string;
  softTextGlow: string;
  priceDeltaInr: number;
}

export interface SizeOption {
  id: string;
  name: string;
  dimensionsIn: string;
  dimensionsCm: string;
  aspectRatioClass: string;
  priceMultiplier: number;
}

export interface MountingOption {
  id: string;
  name: string;
  summary: string;
  powerType: string;
  showCornerStuds: boolean;
  priceDeltaInr: number;
}

export interface DeliveryTier {
  id: string;
  name: string;
  eta: string;
  description: string;
  priceInr: number;
  supportsCod: boolean;
}

export interface PlateConfig {
  primaryText: string;
  secondaryText: string;
  houseNumber: string;
  crestIcon: CrestIconId;
  shape: PlateShapeId;
  materialId: string;
  backgroundId: string;
  fontId: string;
  fontSizeScale: number; // 0.75 to 1.25
  letterSpacing: number; // -0.02 to 0.25 em
  ledColorId: string;
  lightingMode: LightingModeId;
  lightIntensity: number; // 0 to 100
  sizeId: string;
  mountingId: string;
  wallTime: WallTimeOfDay;
  wallSurface: WallSurfaceId;
}

export interface ExampleBoard {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string | null;
  category: string;
  dimensions: string;
  materialLabel: string;
  lightingLabel: string;
  presetConfig: PlateConfig;
}

export interface CartItem {
  id: string;
  config: PlateConfig;
  quantity: number;
  unitPriceInr: number;
  label: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  postalCode: string;
  paymentMethod: 'online' | 'cod';
  deliveryTier: DeliveryTier;
  items: CartItem[];
  subtotalInr: number;
  deliveryInr: number;
  totalInr: number;
}
