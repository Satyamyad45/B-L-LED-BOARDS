import { useState } from 'react';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { EXAMPLE_BOARDS, calculatePlatePrice, formatInr } from '../data/catalog';
import { ExampleBoard, PlateConfig } from '../types/signage';
import { PlateRenderer } from './PlateRenderer';
import { ArchitecturalMotif } from './ArchitecturalMotif';

interface ExampleBoardsSectionProps {
  onLoadPreset: (config: PlateConfig) => void;
  onQuickAddPreset: (board: ExampleBoard) => void;
}

export function ExampleBoardsSection({
  onLoadPreset,
  onQuickAddPreset,
}: ExampleBoardsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const categories = ['All', 'Residential', 'Studio & Clinic', 'Bungalow & Villa'];

  const filteredBoards = EXAMPLE_BOARDS.filter((board) => {
    if (categoryFilter === 'All') return true;
    if (categoryFilter === 'Residential') {
      return (
        board.category.includes('Villa') ||
        board.category.includes('Residence') ||
        board.category.includes('Apartment')
      );
    }
    if (categoryFilter === 'Studio & Clinic') {
      return board.category.includes('Studio') || board.category.includes('Clinic');
    }
    return board.category.includes('Bungalow') || board.category.includes('Villa');
  });

  return (
    <section
      id="examples"
      className="bg-atelier-gallery relative overflow-hidden border-b border-stone-300/70 py-16 lg:py-20"
    >
      <ArchitecturalMotif variant="gallery-lattice" />
      <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-stone-200 pb-6">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-stone-500">
              Curated Commissions
            </p>
            <h2
              className="mt-2 font-editorial text-3xl font-semibold text-stone-950 md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Example boards ready to customize
            </h2>
            <p className="mt-2 max-w-xl text-sm text-stone-600">
              Inspect finished commissions crafted in our workshop. Load any board straight into
              the Custom Studio to edit the name, shape, material, or light intensity.
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-stone-100 p-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-white text-stone-950 shadow-sm'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Uniform Product Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredBoards.map((board) => {
            const price = calculatePlatePrice(board.presetConfig).totalInr;
            const showFallback = !board.imageUrl || failedImages[board.id];

            return (
              <article
                key={board.id}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-stone-200 bg-[#FAF9F6] transition-transform duration-200 hover:-translate-y-0.5"
              >
                {/* 4:3 Image or Live Architectural Plate Frame */}
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-900">
                    {!showFallback && board.imageUrl ? (
                      <img
                        src={board.imageUrl}
                        alt={`${board.title} — ${board.materialLabel} LED name plate`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [board.id]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="wall-travertine relative flex h-full w-full items-center justify-center p-4">
                        <div className="pointer-events-none absolute inset-0 bg-black/45" />
                        <div className="relative z-10 scale-90">
                          <PlateRenderer config={board.presetConfig} compact />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Clean Metadata & Body (No pill badges) */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span>{board.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{board.dimensions}</span>
                    </div>

                    <div className="mt-2 flex items-baseline justify-between gap-4">
                      <h3 className="text-lg font-semibold text-stone-950">
                        {board.title}
                      </h3>
                      <span className="font-mono-tabular text-base font-semibold text-stone-950 shrink-0">
                        {formatInr(price)}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                      {board.subtitle}
                    </p>

                    <div className="mt-4 border-t border-stone-200/80 pt-3 text-xs text-stone-500">
                      <span>{board.materialLabel}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{board.lightingLabel}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2.5 px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onLoadPreset(board.presetConfig)}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-stone-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Customize This</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickAddPreset(board)}
                    aria-label={`Quick add ${board.title} to bag`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-stone-800 transition-colors hover:bg-stone-100 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
