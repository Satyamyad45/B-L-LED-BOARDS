import { ArrowRight } from 'lucide-react';
import { MATERIALS, formatInr } from '../data/catalog';
import { ArchitecturalMotif } from './ArchitecturalMotif';

interface MaterialsSectionProps {
  selectedMaterialId: string;
  onSelectMaterial: (materialId: string) => void;
}

export function MaterialsSection({
  selectedMaterialId,
  onSelectMaterial,
}: MaterialsSectionProps) {
  return (
    <section
      id="materials"
      className="bg-atelier-obsidian relative overflow-hidden border-b border-stone-800 py-16 text-stone-100 lg:py-20"
    >
      <ArchitecturalMotif variant="obsidian-rings" />
      <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#C6934B]" aria-hidden="true" />
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#E3BA7D]">
              Workshop Specifications
            </p>
          </div>
          <h2
            className="mt-3 font-editorial text-3xl font-semibold text-white md:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Architectural materials engineered for weather &amp; light
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-300">
            Every B L LED name plate is CNC-machined from your chosen base substrate and priced
            transparently by material grade, thickness, and protective outdoor sealing.
          </p>
        </div>

        {/* Material Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MATERIALS.map((mat) => {
            const isSelected = mat.id === selectedMaterialId;
            return (
              <div
                key={mat.id}
                className={`flex flex-col justify-between rounded-xl border bg-[#1B1E24]/95 p-6 transition-colors ${
                  isSelected
                    ? 'border-[#C6934B] shadow-[0_0_24px_rgba(198,147,75,0.14)]'
                    : 'border-stone-700/80 hover:border-stone-600'
                }`}
              >
                <div>
                  {/* Material Swatch Bar */}
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="h-12 w-20 rounded-lg border border-white/15"
                      style={{ background: mat.swatchGradient }}
                    />
                    <div className="text-right">
                      <p className="text-xs text-stone-400">Starting From</p>
                      <p className="font-mono-tabular text-xl font-semibold text-[#E8C589]">
                        {formatInr(mat.basePriceInr)}
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-xs text-stone-400">
                    {mat.grade} · {mat.thicknessMm}mm gauge
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white">{mat.name}</h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-stone-300">
                    {mat.description}
                  </p>

                  {/* Tabular Technical Specs */}
                  <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-stone-700/80 pt-4 text-xs">
                    <div>
                      <dt className="text-stone-400">Rating</dt>
                      <dd className="mt-0.5 font-mono-tabular font-medium text-stone-100">
                        {mat.weatherRating}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-stone-400">Warranty</dt>
                      <dd className="mt-0.5 font-mono-tabular font-medium text-stone-100">
                        {mat.warrantyYears} Years
                      </dd>
                    </div>
                    <div>
                      <dt className="text-stone-400">Build Time</dt>
                      <dd className="mt-0.5 font-mono-tabular font-medium text-stone-100">
                        {mat.leadTimeDays}
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectMaterial(mat.id)}
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#C6934B] text-stone-950 hover:bg-[#D4A45E]'
                      : 'border border-stone-600 bg-stone-800/80 text-stone-100 hover:bg-stone-700'
                  }`}
                >
                  <span>{isSelected ? 'Active in Studio' : `Build with ${mat.shortName}`}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
