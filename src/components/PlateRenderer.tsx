import { CSSProperties } from 'react';
import { Compass, Diamond, Home, Sparkles } from 'lucide-react';
import {
  BACKGROUND_FINISHES,
  FONTS,
  LED_COLORS,
  SIZES,
} from '../data/catalog';
import { CrestIconId, PlateConfig } from '../types/signage';

interface PlateRendererProps {
  config: PlateConfig;
  compact?: boolean;
  showDimensions?: boolean;
  ambientOverride?: number; // 0 (pitch night) to 1 (bright daylight)
}

function CrestMark({
  crest,
  color,
  glowFilter,
  size = 18,
}: {
  crest: CrestIconId;
  color: string;
  glowFilter?: string;
  size?: number;
}) {
  if (crest === 'none') return null;

  const style: CSSProperties = {
    color,
    filter: glowFilter,
  };

  if (crest === 'home') {
    return <Home size={size} strokeWidth={1.6} style={style} aria-hidden="true" />;
  }
  if (crest === 'compass') {
    return <Compass size={size} strokeWidth={1.6} style={style} aria-hidden="true" />;
  }
  if (crest === 'diamond') {
    return <Diamond size={size} strokeWidth={1.6} style={style} aria-hidden="true" />;
  }
  if (crest === 'lotus') {
    return <Sparkles size={size} strokeWidth={1.5} style={style} aria-hidden="true" />;
  }
  // Architectural arch crest
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      style={style}
      aria-hidden="true"
    >
      <path d="M5 20V11a7 7 0 0 1 14 0v9" />
      <path d="M9 20v-7a3 3 0 0 1 6 0v7" />
      <path d="M3 20h18" />
    </svg>
  );
}

export function PlateRenderer({
  config,
  compact = false,
  showDimensions = false,
  ambientOverride,
}: PlateRendererProps) {
  const finish =
    BACKGROUND_FINISHES.find((b) => b.id === config.backgroundId) ?? BACKGROUND_FINISHES[0];
  const font = FONTS.find((f) => f.id === config.fontId) ?? FONTS[0];
  const led = LED_COLORS.find((c) => c.id === config.ledColorId) ?? LED_COLORS[0];
  const sizeObj = SIZES.find((s) => s.id === config.sizeId) ?? SIZES[1];

  const intensityRatio = Math.max(0, Math.min(100, config.lightIntensity)) / 100;

  // Determine effective ambient darkness: 0 = night, 0.45 = dusk, 1 = bright day
  const ambientLight =
    ambientOverride !== undefined
      ? ambientOverride
      : config.wallTime === 'night'
        ? 0.08
        : config.wallTime === 'dusk'
          ? 0.35
          : 0.92;

  // Glow appears strongest in darker environments and scales smoothly with intensity slider
  const haloVisibility = intensityRatio * (1.15 - ambientLight * 0.55);

  const hasBacklitHalo =
    config.lightingMode === 'backlit-halo' || config.lightingMode === 'dual-glow';
  const hasFaceLit =
    config.lightingMode === 'face-lit' || config.lightingMode === 'dual-glow';
  const hasEdgeLit = config.lightingMode === 'edge-lit';

  // Shape geometry classes / clip paths
  const isCircle = config.shape === 'circle';
  const isOctagon = config.shape === 'octagon';
  const isShield = config.shape === 'shield';

  let borderRadius = '4px';
  let clipPath: string | undefined;

  if (config.shape === 'arch') {
    borderRadius = '999px 999px 10px 10px';
  } else if (config.shape === 'pill') {
    borderRadius = '999px';
  } else if (config.shape === 'circle') {
    borderRadius = '9999px';
  } else if (config.shape === 'octagon') {
    clipPath = 'polygon(10% 0%, 90% 0%, 100% 18%, 100% 82%, 90% 100%, 10% 100%, 0% 82%, 0% 18%)';
  } else if (config.shape === 'shield') {
    clipPath = 'polygon(0% 0%, 100% 0%, 100% 72%, 50% 100%, 0% 72%)';
  }

  // Size mapping for stage rendering
  const dimensionMap: Record<string, { w: number; h: number }> = {
    compact: { w: 320, h: 168 },
    standard: { w: 390, h: 204 },
    grand: { w: 450, h: 228 },
    estate: { w: 490, h: 236 },
  };
  const dims = dimensionMap[config.sizeId] ?? dimensionMap.standard;
  const scaleFactor = compact ? 0.68 : 1;
  const plateWidth = isCircle ? Math.round(dims.h * 1.12 * scaleFactor) : Math.round(dims.w * scaleFactor);
  const plateHeight = isCircle ? Math.round(dims.h * 1.12 * scaleFactor) : Math.round(dims.h * scaleFactor);

  // Backlit halo drop-shadow applied to outer wrapper (works even with clip-path!)
  const haloSpreadPrimary = Math.round(28 * haloVisibility);
  const haloSpreadSecondary = Math.round(56 * haloVisibility);

  const outerGlowFilter = hasBacklitHalo && intensityRatio > 0.02
    ? `drop-shadow(0 0 ${Math.max(4, haloSpreadPrimary)}px ${led.haloRgba}) drop-shadow(0 0 ${Math.max(8, haloSpreadSecondary)}px ${led.haloRgba}) drop-shadow(0 16px 28px rgba(0,0,0,0.55))`
    : hasEdgeLit && intensityRatio > 0.02
      ? `drop-shadow(0 0 ${Math.round(14 * haloVisibility)}px ${led.haloRgba}) drop-shadow(0 14px 24px rgba(0,0,0,0.45))`
      : 'drop-shadow(0 14px 26px rgba(0,0,0,0.45))';

  // Letter illumination when Face-Lit, Edge-Lit, or Dual-Glow is active
  const activeTextColor =
    (hasFaceLit || hasEdgeLit) && intensityRatio > 0.1
      ? led.coreHex
      : finish.textColor;

  const textGlowStyle =
    hasFaceLit && intensityRatio > 0.03
      ? `0 0 ${Math.round(10 * intensityRatio)}px ${led.softTextGlow}, 0 0 ${Math.round(24 * intensityRatio)}px ${led.haloRgba}`
      : hasEdgeLit && intensityRatio > 0.03
        ? `0 0 ${Math.round(6 * intensityRatio)}px ${led.softTextGlow}`
        : finish.isDarkSurface
          ? '0 1px 2px rgba(0,0,0,0.65)'
          : '0 1px 0 rgba(255,255,255,0.35)';

  // Corner standoff hardware
  const showStuds =
    config.mountingId === 'exposed-standoffs' || config.mountingId === 'solar-battery';

  const baseFontPx =
    (isCircle ? 22 : 28) *
    config.fontSizeScale *
    scaleFactor *
    (config.primaryText.length > 16 ? 0.82 : 1);

  return (
    <div className="relative flex flex-col items-center justify-center select-none">
      {/* Dimension Callout Top */}
      {showDimensions && !compact && (
        <div
          className="mb-4 flex items-center gap-2 font-mono-tabular text-[11px] tracking-wide"
          style={{
            width: plateWidth,
            color: ambientLight > 0.6 ? '#292524' : '#D6D3D1',
          }}
        >
          <span className="h-px flex-1 bg-current opacity-35" />
          <span>
            {sizeObj.dimensionsIn} ({sizeObj.dimensionsCm})
          </span>
          <span className="h-px flex-1 bg-current opacity-35" />
        </div>
      )}

      {/* Plate Wrapper with Real-Time Halo Drop-Shadow */}
      <div
        className="relative transition-all duration-200 ease-out"
        style={{
          width: plateWidth,
          height: plateHeight,
          filter: outerGlowFilter,
        }}
      >
        {/* Main Physical Plate Body */}
        <div
          className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-7 py-5 text-center transition-all duration-200"
          style={{
            background: finish.surfaceCss,
            borderRadius: clipPath ? undefined : borderRadius,
            clipPath,
            border: !clipPath
              ? hasEdgeLit && intensityRatio > 0.05
                ? `2px solid ${led.coreHex}`
                : `1px solid ${finish.borderColor}`
              : undefined,
            boxShadow: hasEdgeLit && intensityRatio > 0.05
              ? `inset 0 0 ${Math.round(22 * intensityRatio)}px ${led.haloRgba}`
              : 'inset 0 1px 1px rgba(255,255,255,0.2), inset 0 -2px 6px rgba(0,0,0,0.35)',
          }}
        >
          {/* Subtle Edge-Lit Inner Outline for Polygon Shapes */}
          {(isOctagon || isShield) && hasEdgeLit && intensityRatio > 0.05 && (
            <div
              className="pointer-events-none absolute inset-[3px] opacity-80"
              style={{
                clipPath,
                border: `1.5px solid ${led.coreHex}`,
                boxShadow: `inset 0 0 14px ${led.haloRgba}`,
              }}
            />
          )}

          {/* Subtle Material Specular Sheen */}
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              background:
                'linear-gradient(125deg, rgba(255,255,255,0.22) 0%, transparent 42%, rgba(0,0,0,0.18) 100%)',
            }}
          />

          {/* Exposed Architectural Standoff Bolts */}
          {showStuds && !isCircle && !isShield && (
            <>
              <span
                className="absolute top-3 left-3 h-2.5 w-2.5 rounded-full border border-black/40 shadow-sm"
                style={{
                  background:
                    finish.id === 'brushed-brass-plate' || config.materialId === 'brushed-solid-brass'
                      ? 'radial-gradient(circle at 30% 30%, #F2D89B, #8E6E32)'
                      : 'radial-gradient(circle at 30% 30%, #D4D4D8, #3F3F46)',
                }}
              />
              <span
                className="absolute top-3 right-3 h-2.5 w-2.5 rounded-full border border-black/40 shadow-sm"
                style={{
                  background:
                    finish.id === 'brushed-brass-plate' || config.materialId === 'brushed-solid-brass'
                      ? 'radial-gradient(circle at 30% 30%, #F2D89B, #8E6E32)'
                      : 'radial-gradient(circle at 30% 30%, #D4D4D8, #3F3F46)',
                }}
              />
              <span
                className="absolute bottom-3 left-3 h-2.5 w-2.5 rounded-full border border-black/40 shadow-sm"
                style={{
                  background:
                    finish.id === 'brushed-brass-plate' || config.materialId === 'brushed-solid-brass'
                      ? 'radial-gradient(circle at 30% 30%, #F2D89B, #8E6E32)'
                      : 'radial-gradient(circle at 30% 30%, #D4D4D8, #3F3F46)',
                }}
              />
              <span
                className="absolute bottom-3 right-3 h-2.5 w-2.5 rounded-full border border-black/40 shadow-sm"
                style={{
                  background:
                    finish.id === 'brushed-brass-plate' || config.materialId === 'brushed-solid-brass'
                      ? 'radial-gradient(circle at 30% 30%, #F2D89B, #8E6E32)'
                      : 'radial-gradient(circle at 30% 30%, #D4D4D8, #3F3F46)',
                }}
              />
            </>
          )}

          {/* Plate Typography Content */}
          <div className="relative z-10 flex w-full flex-col items-center justify-center gap-1.5">
            {config.crestIcon !== 'none' && (
              <div className="mb-0.5">
                <CrestMark
                  crest={config.crestIcon}
                  color={activeTextColor}
                  glowFilter={
                    (hasFaceLit || hasEdgeLit) && intensityRatio > 0.1
                      ? `drop-shadow(0 0 ${Math.round(8 * intensityRatio)}px ${led.haloRgba})`
                      : undefined
                  }
                  size={compact ? 14 : 20}
                />
              </div>
            )}

            {/* Primary Name */}
            <div
              className="max-w-full break-words leading-tight transition-all duration-150"
              style={{
                fontFamily: font.cssFamily,
                fontWeight: font.fontWeight,
                fontSize: `${baseFontPx}px`,
                letterSpacing: `${config.letterSpacing}em`,
                color: activeTextColor,
                textShadow: textGlowStyle,
              }}
            >
              {config.primaryText.trim() || 'YOUR NAME'}
            </div>

            {/* Secondary Line */}
            {config.secondaryText.trim() && (
              <div
                className="max-w-full truncate uppercase transition-all duration-150"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontWeight: 500,
                  fontSize: `${Math.max(9, Math.round(11.5 * scaleFactor * config.fontSizeScale))}px`,
                  letterSpacing: '0.18em',
                  color:
                    hasFaceLit && intensityRatio > 0.25
                      ? led.coreHex
                      : finish.secondaryTextColor,
                  textShadow:
                    hasFaceLit && intensityRatio > 0.25
                      ? `0 0 ${Math.round(8 * intensityRatio)}px ${led.softTextGlow}`
                      : undefined,
                }}
              >
                {config.secondaryText}
              </div>
            )}

            {/* House / Suite Number */}
            {config.houseNumber.trim() && (
              <div
                className="mt-1 font-mono-tabular tracking-[0.2em] transition-all duration-150"
                style={{
                  fontSize: `${Math.max(10, Math.round(13 * scaleFactor))}px`,
                  color:
                    (hasFaceLit || hasEdgeLit) && intensityRatio > 0.15
                      ? led.coreHex
                      : finish.secondaryTextColor,
                  textShadow:
                    hasFaceLit && intensityRatio > 0.15
                      ? `0 0 ${Math.round(8 * intensityRatio)}px ${led.softTextGlow}`
                      : undefined,
                }}
              >
                {config.houseNumber}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
