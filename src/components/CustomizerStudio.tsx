import { useState } from 'react';
import {
  Check,
  Maximize2,
  Moon,
  RotateCcw,
  ShoppingBag,
  Sun,
  Sunset,
} from 'lucide-react';
import {
  BACKGROUND_FINISHES,
  DEFAULT_PLATE_CONFIG,
  FONTS,
  LED_COLORS,
  LIGHTING_MODES,
  MATERIALS,
  MOUNTINGS,
  SHAPES,
  SIZES,
  calculatePlatePrice,
  formatInr,
} from '../data/catalog';
import {
  CrestIconId,
  PlateConfig,
  PlateShapeId,
  WallSurfaceId,
  WallTimeOfDay,
} from '../types/signage';
import { PlateRenderer } from './PlateRenderer';
import { ArchitecturalMotif } from './ArchitecturalMotif';

interface CustomizerStudioProps {
  config: PlateConfig;
  onUpdateConfig: (patch: Partial<PlateConfig>) => void;
  onResetConfig: () => void;
  onOpenFullPreview: () => void;
  onAddToBag: () => void;
}

type StudioTab = 'text' | 'shape' | 'material' | 'lighting';

const WALL_CLASSES: Record<WallSurfaceId, string> = {
  slate: 'wall-slate',
  travertine: 'wall-travertine',
  concrete: 'wall-concrete',
  teak: 'wall-teak',
};

function ShapeGlyph({ shape, active }: { shape: PlateShapeId; active: boolean }) {
  const stroke = active ? '#171717' : '#57534E';
  const fill = active ? 'rgba(198,147,75,0.18)' : 'none';

  return (
    <svg width="34" height="22" viewBox="0 0 34 22" fill="none" aria-hidden="true">
      {shape === 'rectangle' && (
        <rect x="2" y="3" width="30" height="16" rx="1.5" stroke={stroke} strokeWidth="1.6" fill={fill} />
      )}
      {shape === 'arch' && (
        <path d="M2 19V11C2 5.5 7 2 17 2C27 2 32 5.5 32 11V19H2Z" stroke={stroke} strokeWidth="1.6" fill={fill} />
      )}
      {shape === 'pill' && (
        <rect x="2" y="3" width="30" height="16" rx="8" stroke={stroke} strokeWidth="1.6" fill={fill} />
      )}
      {shape === 'octagon' && (
        <polygon points="6,3 28,3 32,7 32,15 28,19 6,19 2,15 2,7" stroke={stroke} strokeWidth="1.6" fill={fill} />
      )}
      {shape === 'circle' && (
        <circle cx="17" cy="11" r="8.5" stroke={stroke} strokeWidth="1.6" fill={fill} />
      )}
      {shape === 'shield' && (
        <polygon points="3,3 31,3 31,13 17,20 3,13" stroke={stroke} strokeWidth="1.6" fill={fill} />
      )}
    </svg>
  );
}

export function CustomizerStudio({
  config,
  onUpdateConfig,
  onResetConfig,
  onOpenFullPreview,
  onAddToBag,
}: CustomizerStudioProps) {
  const [activeTab, setActiveTab] = useState<StudioTab>('text');
  const [justAdded, setJustAdded] = useState(false);

  const selectedMaterial =
    MATERIALS.find((m) => m.id === config.materialId) ?? MATERIALS[0];
  const selectedFinish =
    BACKGROUND_FINISHES.find((b) => b.id === config.backgroundId) ?? BACKGROUND_FINISHES[0];
  const selectedSize = SIZES.find((s) => s.id === config.sizeId) ?? SIZES[1];
  const selectedLed = LED_COLORS.find((c) => c.id === config.ledColorId) ?? LED_COLORS[0];
  const pricing = calculatePlatePrice(config);

  const handleAdd = () => {
    onAddToBag();
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  const ambientOverlayOpacity =
    config.wallTime === 'night' ? 0.65 : config.wallTime === 'dusk' ? 0.34 : 0;

  return (
    <section
      id="studio"
      className="bg-atelier-studio relative overflow-hidden border-b border-stone-300/70 py-14 lg:py-20"
    >
      <ArchitecturalMotif variant="studio-compass" />
      <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-stone-200 pb-6">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-stone-500">
              Interactive Plate Studio
            </p>
            <h2
              className="mt-2 font-editorial text-3xl font-semibold text-stone-950 md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Configure your custom LED name plate
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono-tabular text-xs font-medium text-stone-600">
              All Prices in INR (₹) · GST Included
            </span>

            <button
              type="button"
              onClick={onResetConfig}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-stone-700 transition-colors hover:bg-stone-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Main Studio Grid */}
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Column: Sticky Real-Time Architectural Preview Stage */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-stone-300 bg-[#141619] shadow-sm">
              {/* Stage Top Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 bg-[#181A1E] px-5 py-3.5">
                {/* Time of Day */}
                <div className="flex items-center gap-1 rounded-lg bg-stone-900 p-1">
                  {(
                    [
                      { id: 'night', label: 'Night', Icon: Moon },
                      { id: 'dusk', label: 'Dusk', Icon: Sunset },
                      { id: 'day', label: 'Day', Icon: Sun },
                    ] as { id: WallTimeOfDay; label: string; Icon: typeof Moon }[]
                  ).map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onUpdateConfig({ wallTime: id })}
                      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        config.wallTime === id
                          ? 'bg-stone-100 text-stone-950'
                          : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>

                {/* Wall Surface */}
                <div className="flex items-center gap-1.5">
                  <span className="hidden sm:inline text-[11px] text-stone-400 mr-1">
                    Wall:
                  </span>
                  {(
                    [
                      { id: 'slate', label: 'Slate' },
                      { id: 'travertine', label: 'Travertine' },
                      { id: 'concrete', label: 'Concrete' },
                      { id: 'teak', label: 'Teak' },
                    ] as { id: WallSurfaceId; label: string }[]
                  ).map((wall) => (
                    <button
                      key={wall.id}
                      type="button"
                      onClick={() => onUpdateConfig({ wallSurface: wall.id })}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        config.wallSurface === wall.id
                          ? 'bg-[#C6934B] text-stone-950'
                          : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                      }`}
                    >
                      {wall.label}
                    </button>
                  ))}
                </div>

                {/* Full Preview Mode Trigger */}
                <button
                  type="button"
                  onClick={onOpenFullPreview}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-600 bg-stone-800/80 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#C6934B] hover:text-[#E8C589] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Full Preview Mode</span>
                </button>
              </div>

              {/* Architectural Wall Canvas */}
              <div
                className={`relative flex min-h-[380px] md:min-h-[430px] items-center justify-center overflow-hidden p-8 transition-all duration-200 ${WALL_CLASSES[config.wallSurface]}`}
              >
                <div
                  className="pointer-events-none absolute inset-0 transition-opacity duration-200"
                  style={{ backgroundColor: '#07080B', opacity: ambientOverlayOpacity }}
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.42)_100%)]" />

                <div className="relative z-10 flex w-full items-center justify-center overflow-x-auto py-4">
                  <PlateRenderer config={config} showDimensions />
                </div>
              </div>

              {/* Quick Dimmer & Spec Readout Footer inside Stage */}
              <div className="border-t border-stone-800 bg-[#181A1E] px-5 py-4 text-stone-200">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1 max-w-sm">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-stone-400">Light Intensity</span>
                      <span className="font-mono-tabular font-medium text-[#E8C589]">
                        {config.lightIntensity}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={config.lightIntensity}
                      onChange={(e) =>
                        onUpdateConfig({ lightIntensity: Number(e.target.value) })
                      }
                      aria-label="LED light intensity dimmer"
                      className="studio-slider mt-2 w-full bg-stone-700"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-400">
                    <span>{selectedMaterial.shortName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedFinish.name}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{selectedSize.dimensionsIn}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {selectedLed.name} ({selectedLed.kelvinLabel})
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Structured Control Deck + Live Pricing */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-stone-200 bg-white">
              {/* Segmented Configuration Tabs */}
              <div
                role="tablist"
                aria-label="Customization categories"
                className="grid grid-cols-4 border-b border-stone-200 bg-stone-100/80 p-1.5 gap-1 rounded-t-xl"
              >
                {(
                  [
                    { id: 'text', label: 'Text & Font' },
                    { id: 'shape', label: 'Shape & Size' },
                    { id: 'material', label: 'Material' },
                    { id: 'lighting', label: 'Lighting' },
                  ] as { id: StudioTab; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-lg px-2 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap truncate cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-white text-stone-950 shadow-sm'
                        : 'text-stone-600 hover:text-stone-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Active Tab Panel */}
              <div className="p-6 space-y-6">
                {/* TAB 1: TEXT & FONT */}
                {activeTab === 'text' && (
                  <>
                    <div className="space-y-4">
                      <div>
                        <label
                          htmlFor="primary-text-input"
                          className="block text-xs font-semibold text-stone-700"
                        >
                          Primary Name / Title
                        </label>
                        <input
                          id="primary-text-input"
                          type="text"
                          maxLength={28}
                          value={config.primaryText}
                          onChange={(e) => onUpdateConfig({ primaryText: e.target.value })}
                          placeholder="e.g. SHARMA NIVAS or MEHTA VILLA"
                          className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-950 focus:border-[#C6934B] focus:outline-none focus:ring-2 focus:ring-[#C6934B]/20"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <div className="sm:col-span-2">
                          <label
                            htmlFor="secondary-text-input"
                            className="block text-xs font-semibold text-stone-700"
                          >
                            Subtitle / Family / Tagline
                          </label>
                          <input
                            id="secondary-text-input"
                            type="text"
                            maxLength={36}
                            value={config.secondaryText}
                            onChange={(e) =>
                              onUpdateConfig({ secondaryText: e.target.value })
                            }
                            placeholder="Optional subtitle"
                            className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-950 focus:border-[#C6934B] focus:outline-none focus:ring-2 focus:ring-[#C6934B]/20"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="house-num-input"
                            className="block text-xs font-semibold text-stone-700"
                          >
                            House / Plot No.
                          </label>
                          <input
                            id="house-num-input"
                            type="text"
                            maxLength={12}
                            value={config.houseNumber}
                            onChange={(e) =>
                              onUpdateConfig({ houseNumber: e.target.value })
                            }
                            placeholder="NO. 18"
                            className="mt-1.5 w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2 font-mono-tabular text-sm text-stone-950 focus:border-[#C6934B] focus:outline-none focus:ring-2 focus:ring-[#C6934B]/20"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Crest Icon */}
                    <div>
                      <p className="text-xs font-semibold text-stone-700">
                        Optional Engraved Crest
                      </p>
                      <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
                        {(
                          [
                            { id: 'none', label: 'None' },
                            { id: 'arch', label: 'Arch' },
                            { id: 'home', label: 'Home' },
                            { id: 'lotus', label: 'Spark' },
                            { id: 'compass', label: 'Compass' },
                            { id: 'diamond', label: 'Crest' },
                          ] as { id: CrestIconId; label: string }[]
                        ).map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => onUpdateConfig({ crestIcon: item.id })}
                            className={`rounded-lg border px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              config.crestIcon === item.id
                                ? 'border-stone-900 bg-stone-900 text-white'
                                : 'border-stone-200 bg-stone-50 text-stone-700 hover:border-stone-400'
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Font Family Picker */}
                    <div>
                      <p className="text-xs font-semibold text-stone-700">
                        Signage Typeface
                      </p>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {FONTS.map((font) => {
                          const active = config.fontId === font.id;
                          return (
                            <button
                              key={font.id}
                              type="button"
                              onClick={() =>
                                onUpdateConfig({
                                  fontId: font.id,
                                  letterSpacing: font.defaultTrackingEm,
                                })
                              }
                              className={`flex flex-col items-start rounded-lg border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#C6934B] bg-[#C6934B]/10'
                                  : 'border-stone-200 bg-white hover:border-stone-400'
                              }`}
                            >
                              <span
                                className="text-base text-stone-950"
                                style={{
                                  fontFamily: font.cssFamily,
                                  fontWeight: font.fontWeight,
                                }}
                              >
                                {font.sampleLabel}
                              </span>
                              <span className="mt-0.5 text-[11px] text-stone-500">
                                {font.name} · {font.category}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Font Size & Letter Spacing */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-1">
                      <div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-stone-700">Text Scale</span>
                          <span className="font-mono-tabular text-stone-500">
                            {Math.round(config.fontSizeScale * 100)}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min={0.75}
                          max={1.25}
                          step={0.05}
                          value={config.fontSizeScale}
                          onChange={(e) =>
                            onUpdateConfig({ fontSizeScale: Number(e.target.value) })
                          }
                          aria-label="Text scale"
                          className="studio-slider mt-2.5 w-full bg-stone-200"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-stone-700">Letter Spacing</span>
                          <span className="font-mono-tabular text-stone-500">
                            {config.letterSpacing.toFixed(2)}em
                          </span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={0.24}
                          step={0.01}
                          value={config.letterSpacing}
                          onChange={(e) =>
                            onUpdateConfig({ letterSpacing: Number(e.target.value) })
                          }
                          aria-label="Letter spacing"
                          className="studio-slider mt-2.5 w-full bg-stone-200"
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* TAB 2: SHAPE & SIZE */}
                {activeTab === 'shape' && (
                  <>
                    <div>
                      <p className="text-xs font-semibold text-stone-700">Plate Silhouette</p>
                      <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                        {SHAPES.map((shape) => {
                          const active = config.shape === shape.id;
                          return (
                            <button
                              key={shape.id}
                              type="button"
                              onClick={() => onUpdateConfig({ shape: shape.id })}
                              className={`flex items-center gap-3 rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#C6934B] bg-[#C6934B]/10'
                                  : 'border-stone-200 bg-white hover:border-stone-400'
                              }`}
                            >
                              <ShapeGlyph shape={shape.id} active={active} />
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-stone-950 truncate">
                                  {shape.name}
                                </p>
                                <p className="text-[11px] text-stone-500">
                                  {shape.priceDeltaInr === 0
                                    ? 'Included'
                                    : `+${formatInr(shape.priceDeltaInr)}`}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-stone-700">
                        Dimensions &amp; Scale
                      </p>
                      <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {SIZES.map((size) => {
                          const active = config.sizeId === size.id;
                          return (
                            <button
                              key={size.id}
                              type="button"
                              onClick={() => onUpdateConfig({ sizeId: size.id })}
                              className={`flex items-center justify-between rounded-lg border px-3.5 py-3 text-left transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#C6934B] bg-[#C6934B]/10'
                                  : 'border-stone-200 bg-white hover:border-stone-400'
                              }`}
                            >
                              <div>
                                <p className="text-xs font-semibold text-stone-950">
                                  {size.name}
                                </p>
                                <p className="font-mono-tabular text-[11px] text-stone-500">
                                  {size.dimensionsIn} · {size.dimensionsCm}
                                </p>
                              </div>
                              <span className="font-mono-tabular text-xs font-medium text-stone-700">
                                {size.priceMultiplier === 1
                                  ? 'Base'
                                  : `×${size.priceMultiplier.toFixed(2)}`}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {/* TAB 3: MATERIAL & BACKGROUND FINISH */}
                {activeTab === 'material' && (
                  <>
                    <div>
                      <p className="text-xs font-semibold text-stone-700">
                        Board Base Material (Sets Core Price &amp; Weather Grade)
                      </p>
                      <div className="mt-2.5 space-y-2">
                        {MATERIALS.map((mat) => {
                          const active = config.materialId === mat.id;
                          return (
                            <button
                              key={mat.id}
                              type="button"
                              onClick={() => onUpdateConfig({ materialId: mat.id })}
                              className={`flex w-full items-center justify-between gap-3 rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#C6934B] bg-[#C6934B]/10'
                                  : 'border-stone-200 bg-white hover:border-stone-400'
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <span
                                  className="h-8 w-8 shrink-0 rounded-md border border-black/15"
                                  style={{ background: mat.swatchGradient }}
                                />
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-stone-950 truncate">
                                    {mat.name}
                                  </p>
                                  <p className="text-[11px] text-stone-500 truncate">
                                    {mat.thicknessMm}mm · {mat.weatherRating} · {mat.warrantyYears}-yr warranty
                                  </p>
                                </div>
                              </div>
                              <span className="font-mono-tabular text-xs font-semibold text-stone-900 shrink-0">
                                {formatInr(mat.basePriceInr)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-stone-700">
                        Plate Background Colour &amp; Surface Finish
                      </p>
                      <div className="mt-2.5 grid grid-cols-2 gap-2">
                        {BACKGROUND_FINISHES.map((fin) => {
                          const active = config.backgroundId === fin.id;
                          return (
                            <button
                              key={fin.id}
                              type="button"
                              onClick={() => onUpdateConfig({ backgroundId: fin.id })}
                              className={`flex items-center gap-2.5 rounded-lg border p-2.5 text-left transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#C6934B] bg-[#C6934B]/10'
                                  : 'border-stone-200 bg-white hover:border-stone-400'
                              }`}
                            >
                              <span
                                className="h-7 w-7 shrink-0 rounded-md border border-black/20"
                                style={{ background: fin.surfaceCss }}
                              />
                              <div className="min-w-0">
                                <p className="text-xs font-medium text-stone-950 truncate">
                                  {fin.name}
                                </p>
                                <p className="font-mono-tabular text-[11px] text-stone-500">
                                  {fin.priceDeltaInr === 0
                                    ? 'Included'
                                    : `+${formatInr(fin.priceDeltaInr)}`}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {/* TAB 4: LIGHTING, INTENSITY & MOUNTING */}
                {activeTab === 'lighting' && (
                  <>
                    <div>
                      <p className="text-xs font-semibold text-stone-700">
                        LED Illumination Colour
                      </p>
                      <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {LED_COLORS.map((led) => {
                          const active = config.ledColorId === led.id;
                          return (
                            <button
                              key={led.id}
                              type="button"
                              onClick={() => onUpdateConfig({ ledColorId: led.id })}
                              className={`flex items-center gap-2.5 rounded-lg border p-2.5 text-left transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#C6934B] bg-[#C6934B]/10'
                                  : 'border-stone-200 bg-white hover:border-stone-400'
                              }`}
                            >
                              <span
                                className="h-5 w-5 shrink-0 rounded-full border border-black/15"
                                style={{
                                  backgroundColor: led.coreHex,
                                  boxShadow: `0 0 8px ${led.haloRgba}`,
                                }}
                              />
                              <div className="min-w-0">
                                <p className="text-[11px] font-semibold text-stone-950 truncate">
                                  {led.name}
                                </p>
                                <p className="font-mono-tabular text-[10px] text-stone-500">
                                  {led.kelvinLabel}
                                  {led.priceDeltaInr > 0
                                    ? ` · +${formatInr(led.priceDeltaInr)}`
                                    : ''}
                                </p>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-stone-700">
                        Illumination Architecture
                      </p>
                      <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {LIGHTING_MODES.map((mode) => {
                          const active = config.lightingMode === mode.id;
                          return (
                            <button
                              key={mode.id}
                              type="button"
                              onClick={() => onUpdateConfig({ lightingMode: mode.id })}
                              className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#C6934B] bg-[#C6934B]/10'
                                  : 'border-stone-200 bg-white hover:border-stone-400'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold text-stone-950">
                                  {mode.name}
                                </span>
                                <span className="font-mono-tabular text-[11px] text-stone-600">
                                  {mode.priceDeltaInr === 0
                                    ? 'Included'
                                    : `+${formatInr(mode.priceDeltaInr)}`}
                                </span>
                              </div>
                              <p className="mt-1 text-[11px] leading-snug text-stone-500">
                                {mode.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Light Intensity Control */}
                    <div className="rounded-lg border border-stone-200 bg-stone-50 p-3.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-stone-800">
                          LED Brightness &amp; Halo Intensity
                        </span>
                        <span className="font-mono-tabular font-semibold text-stone-950">
                          {config.lightIntensity}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={config.lightIntensity}
                        onChange={(e) =>
                          onUpdateConfig({ lightIntensity: Number(e.target.value) })
                        }
                        aria-label="LED brightness intensity"
                        className="studio-slider mt-3 w-full bg-stone-300"
                      />
                      <div className="mt-1.5 flex justify-between text-[11px] text-stone-500">
                        <span>Off (0%)</span>
                        <span>Ambient (50%)</span>
                        <span>Full Output (100%)</span>
                      </div>
                    </div>

                    {/* Mounting & Power Kit */}
                    <div>
                      <p className="text-xs font-semibold text-stone-700">
                        Mounting &amp; Power Hardware
                      </p>
                      <div className="mt-2 space-y-2">
                        {MOUNTINGS.map((mount) => {
                          const active = config.mountingId === mount.id;
                          return (
                            <button
                              key={mount.id}
                              type="button"
                              onClick={() => onUpdateConfig({ mountingId: mount.id })}
                              className={`flex w-full items-start justify-between gap-3 rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#C6934B] bg-[#C6934B]/10'
                                  : 'border-stone-200 bg-white hover:border-stone-400'
                              }`}
                            >
                              <div>
                                <p className="text-xs font-semibold text-stone-950">
                                  {mount.name}
                                </p>
                                <p className="mt-0.5 text-[11px] text-stone-500">
                                  {mount.summary}
                                </p>
                              </div>
                              <span className="font-mono-tabular text-xs font-medium text-stone-800 shrink-0">
                                {mount.priceDeltaInr === 0
                                  ? 'Included'
                                  : `+${formatInr(mount.priceDeltaInr)}`}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Contiguous Purchase & Pricing Summary Footer */}
              <div className="border-t border-stone-200 bg-stone-50/90 p-6 rounded-b-xl">
                <div className="space-y-1.5 text-xs text-stone-600">
                  <div className="flex items-center justify-between">
                    <span>Base Material ({selectedMaterial.shortName})</span>
                    <span className="font-mono-tabular">
                      {formatInr(pricing.materialInr)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>
                      Finish, Shape &amp; Lighting Upgrades (×{pricing.sizeMultiplier.toFixed(2)}{' '}
                      size)
                    </span>
                    <span className="font-mono-tabular">
                      {formatInr(
                        pricing.totalInr - pricing.materialInr - pricing.mountingInr
                      )}
                    </span>
                  </div>
                  {pricing.mountingInr > 0 && (
                    <div className="flex items-center justify-between">
                      <span>Power &amp; Mounting Kit</span>
                      <span className="font-mono-tabular">
                        +{formatInr(pricing.mountingInr)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-4 flex items-baseline justify-between border-t border-stone-200 pt-4">
                  <div>
                    <p className="text-xs text-stone-500">
                      Fabrication: {selectedMaterial.leadTimeDays} · Standard Home Delivery Free
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-stone-950">
                      Custom Plate Total
                    </p>
                  </div>
                  <p className="font-mono-tabular text-2xl font-semibold text-stone-950">
                    {formatInr(pricing.totalInr)}
                  </p>
                </div>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6934B] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {justAdded ? (
                      <>
                        <Check className="h-4 w-4 text-[#E3BA7D]" aria-hidden="true" />
                        <span>Added to Order Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                        <span>Add Custom Plate to Bag</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onOpenFullPreview}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-100 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    <span>Preview</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { DEFAULT_PLATE_CONFIG };
