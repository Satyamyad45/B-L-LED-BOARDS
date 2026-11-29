import { useState, MouseEvent } from 'react';
import { Eye, Maximize2, Ruler, ShoppingBag, Sun, Moon, X } from 'lucide-react';
import {
  BACKGROUND_FINISHES,
  LED_COLORS,
  MATERIALS,
  SIZES,
  calculatePlatePrice,
  formatInr,
} from '../data/catalog';
import { PlateConfig, WallSurfaceId } from '../types/signage';
import { PlateRenderer } from './PlateRenderer';

interface FullPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: PlateConfig;
  onUpdateConfig: (patch: Partial<PlateConfig>) => void;
  onAddToBag: () => void;
}

const WALL_CLASSES: Record<WallSurfaceId, string> = {
  slate: 'wall-slate',
  travertine: 'wall-travertine',
  concrete: 'wall-concrete',
  teak: 'wall-teak',
};

export function FullPreviewModal({
  isOpen,
  onClose,
  config,
  onUpdateConfig,
  onAddToBag,
}: FullPreviewModalProps) {
  const [ambientPercent, setAmbientPercent] = useState(
    config.wallTime === 'night' ? 10 : config.wallTime === 'dusk' ? 35 : 88
  );
  const [showRuler, setShowRuler] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  if (!isOpen) return null;

  const material = MATERIALS.find((m) => m.id === config.materialId) ?? MATERIALS[0];
  const finish =
    BACKGROUND_FINISHES.find((b) => b.id === config.backgroundId) ?? BACKGROUND_FINISHES[0];
  const led = LED_COLORS.find((c) => c.id === config.ledColorId) ?? LED_COLORS[0];
  const sizeObj = SIZES.find((s) => s.id === config.sizeId) ?? SIZES[1];
  const pricing = calculatePlatePrice(config);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-y * 8).toFixed(2)), ry: Number((x * 10).toFixed(2)) });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  // Ambient darkness overlay opacity (0 at 100% daylight, 0.72 at 0% night)
  const darknessOpacity = Math.max(0, 0.72 * (1 - ambientPercent / 100));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Full-Screen Real-Time Visualization Mode"
    >
      <div className="relative flex h-[90vh] w-full max-w-[1280px] flex-col overflow-hidden rounded-2xl border border-stone-700 bg-[#121316] text-stone-100 shadow-2xl">
        {/* Top Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-800 px-6 py-4">
          <div className="flex items-center gap-3">
            <Eye className="h-4 w-4 text-[#E3BA7D]" aria-hidden="true" />
            <div>
              <h2 className="font-sans text-sm font-semibold text-white">
                Real-Time Visualization Mode
              </h2>
              <p className="text-xs text-stone-400">
                {material.name} · {finish.name} · {sizeObj.dimensionsIn} · {led.name} ({led.kelvinLabel})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowRuler((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                showRuler
                  ? 'border-[#C6934B] bg-[#C6934B]/15 text-[#E8C589]'
                  : 'border-stone-700 bg-stone-900 text-stone-300 hover:border-stone-600'
              }`}
            >
              <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Dimensions</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onAddToBag();
                onClose();
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C6934B] px-4 py-1.5 text-xs font-semibold text-stone-950 transition-colors hover:bg-[#D4A45E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add to Bag · {formatInr(pricing.totalInr)}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview mode"
              className="rounded-lg border border-stone-700 p-2 text-stone-400 transition-colors hover:border-stone-500 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Interactive Wall Visualization Stage */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`relative flex flex-1 items-center justify-center overflow-hidden p-8 ${WALL_CLASSES[config.wallSurface]}`}
        >
          {/* Dynamic Ambient Light Overlay */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-150"
            style={{ backgroundColor: '#07080A', opacity: darknessOpacity }}
          />

          {/* Subtle Architectural Vignette */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.45)_100%)]" />

          {/* 3D Tilt Wrapper */}
          <div
            className="relative z-10 transition-transform duration-200 ease-out"
            style={{
              transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.12)`,
            }}
          >
            <PlateRenderer
              config={config}
              showDimensions={showRuler}
              ambientOverride={ambientPercent / 100}
            />
          </div>

          <div className="pointer-events-none absolute bottom-4 right-5 z-10 flex items-center gap-1.5 text-[11px] text-stone-300/80">
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
            <span>Move cursor across wall to inspect standoff depth</span>
          </div>
        </div>

        {/* Bottom Live Environment & Dimmer Controls */}
        <div className="grid grid-cols-1 gap-6 border-t border-stone-800 bg-[#16181D] px-6 py-4 md:grid-cols-3">
          {/* Wall Backdrop Switch */}
          <div>
            <p className="text-xs font-medium text-stone-400">Exterior Wall Surface</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'slate', label: 'Dark Slate' },
                  { id: 'travertine', label: 'Travertine' },
                  { id: 'concrete', label: 'Concrete' },
                  { id: 'teak', label: 'Teak Wood' },
                ] as { id: WallSurfaceId; label: string }[]
              ).map((wall) => (
                <button
                  key={wall.id}
                  type="button"
                  onClick={() => onUpdateConfig({ wallSurface: wall.id })}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    config.wallSurface === wall.id
                      ? 'bg-white text-stone-950'
                      : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                  }`}
                >
                  {wall.label}
                </button>
              ))}
            </div>
          </div>

          {/* Ambient Daylight Slider */}
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-medium text-stone-400">
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ambient Time of Day</span>
              </span>
              <span className="font-mono-tabular text-stone-200">
                {ambientPercent < 25 ? 'Night' : ambientPercent < 65 ? 'Evening Dusk' : 'Daylight'} ({ambientPercent}%)
              </span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={100}
                value={ambientPercent}
                onChange={(e) => setAmbientPercent(Number(e.target.value))}
                aria-label="Ambient daylight level"
                className="studio-slider w-full bg-stone-700"
              />
              <Sun className="h-4 w-4 text-amber-300 shrink-0" aria-hidden="true" />
            </div>
          </div>

          {/* LED Light Intensity Dimmer */}
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-stone-400">LED Dimmer Intensity</span>
              <span className="font-mono-tabular text-[#E8C589]">{config.lightIntensity}%</span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={100}
                value={config.lightIntensity}
                onChange={(e) => onUpdateConfig({ lightIntensity: Number(e.target.value) })}
                aria-label="LED light intensity"
                className="studio-slider w-full bg-stone-700"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
