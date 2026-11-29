import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ArchitecturalMotif } from './ArchitecturalMotif';
import { BrandMark } from './BrandMark';

interface HeroShowcaseSlide {
  id: string;
  src: string;
  alt: string;
  title: string;
  spec: string;
  priceLabel: string;
}

const HERO_SLIDES: HeroShowcaseSlide[] = [
  {
    id: 'sharma-nivas',
    src: '/src/assets/images/hero_led_nameplate_in_1795952856451.jpg',
    alt: 'Backlit brushed brass and matte obsidian LED house name plate reading Sharma Nivas installed on a travertine stone wall at dusk',
    title: 'Sharma Nivas · No. 18',
    spec: 'Matte Obsidian & Brushed Brass · 2700K Dual Halo',
    priceLabel: '₹10,410',
  },
  {
    id: 'kapoor-arch',
    src: '/src/assets/images/board_brass_arch_in_1795952856618.jpg',
    alt: 'Arched brushed solid brass LED name plate reading Kapoor Residence with warm 2700K backlit halo on dark slate',
    title: 'Kapoor Residence · Arch',
    spec: 'Brushed Solid Brass · 2700K Backlit Wall Halo',
    priceLabel: '₹10,140',
  },
  {
    id: 'verma-linear',
    src: '/src/assets/images/board_slate_modern_in_1795952857400.jpg',
    alt: 'Matte black anodized aluminum LED name plate reading Dr. Ananya Verma with crisp white glowing letters on concrete',
    title: 'Dr. Ananya Verma · Studio',
    spec: 'Anodized Aluminum · 4000K Face-Lit Acrylic',
    priceLabel: '₹7,160',
  },
  {
    id: 'malhotra-octagon',
    src: '/src/assets/images/board_titanium_estate_in_1795952857996.jpg',
    alt: 'Octagonal bevelled titanium-gold mirror steel LED name plate reading The Malhotra House 24 with champagne halo',
    title: 'The Malhotra House · 24',
    spec: 'PVD Titanium Mirror Steel · 3100K Champagne Halo',
    priceLabel: '₹12,510',
  },
];

const MATERIAL_CHIPS = [
  {
    name: 'Solid Brass',
    gradient: 'linear-gradient(135deg, #9B783B 0%, #DEC07C 50%, #7D5E29 100%)',
  },
  {
    name: 'Matte Obsidian',
    gradient: 'linear-gradient(145deg, #27292E 0%, #101114 100%)',
  },
  {
    name: 'Sagwan Teak',
    gradient: 'linear-gradient(135deg, #5A3A24 0%, #7C5336 52%, #3D2617 100%)',
  },
  {
    name: 'Titanium Gold',
    gradient: 'linear-gradient(125deg, #272219 0%, #C6A364 48%, #18140E 100%)',
  },
  {
    name: 'Frosted Glass',
    gradient: 'linear-gradient(145deg, #EEF2F6 0%, #CBD4DF 100%)',
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

  return (
    <section
      id="top"
      className="bg-atelier-limestone relative overflow-hidden border-b border-stone-300/70"
    >
      <ArchitecturalMotif variant="hero-arch" />
      <div className="relative z-10 mx-auto max-w-[1380px] px-6 py-10 lg:px-10 lg:py-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-[#FAF9F5] p-7 lg:col-span-5 lg:p-9">
            <div>
              <div className="flex items-center gap-3">
                <BrandMark size="sm" />
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-stone-800">
                    B·L <span className="text-[#A8722B]">LED</span> Name Plates
                  </p>
                  <p className="text-[11px] text-stone-500">
                    Architectural Signage Atelier · Made to Order
                  </p>
                </div>
              </div>

              <h1
                className="mt-5 font-editorial text-stone-950 leading-[1.07] tracking-tight"
                style={{
                  fontSize: 'clamp(2.15rem, 3.4vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                Bespoke LED name plates shaped for your entryway
              </h1>

              <p className="mt-5 text-[15px] leading-relaxed text-stone-600">
                Configure fonts, architectural metals or seasoned teak, custom silhouettes, LED
                colour temperatures, and dimmer intensity in real time. Engineered weatherproof
                to IP67 standards and delivered across India.
              </p>

              {/* Tactile Material Swatch Strip */}
              <div className="mt-7 border-t border-stone-200/80 pt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-stone-700">
                    Signature Substrates &amp; Finishes
                  </span>
                  <span className="font-mono-tabular font-semibold text-stone-900">
                    Starting ₹2,490
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-5 gap-2.5">
                  {MATERIAL_CHIPS.map((chip) => (
                    <a
                      key={chip.name}
                      href="#materials"
                      className="group flex flex-col items-start gap-1.5 text-left"
                    >
                      <span
                        className="h-7 w-full rounded-md border border-black/15 transition-transform duration-150 group-hover:-translate-y-0.5"
                        style={{ background: chip.gradient }}
                      />
                      <span className="w-full truncate text-[11px] font-medium text-stone-600 group-hover:text-stone-950">
                        {chip.name}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#studio"
                className="inline-flex items-center gap-2.5 rounded-lg bg-stone-900 px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6934B] whitespace-nowrap shrink-0"
              >
                <span>Open Custom Studio</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#examples"
                className="inline-flex items-center px-3 py-3 text-sm font-semibold text-stone-700 transition-colors duration-150 hover:text-stone-950 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                Explore Example Boards
              </a>
            </div>
          </div>

          {/* Right Interactive Lookbook Showcase Gallery */}
          <div className="flex flex-col gap-3 lg:col-span-7">
            {/* Primary Large Showcase Frame */}
            <div className="relative flex-1 min-h-[300px] lg:min-h-[390px] overflow-hidden rounded-2xl border border-stone-300/80 bg-stone-950">
              {!failedSlides[activeSlide.id] ? (
                <img
                  key={activeSlide.id}
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedSlides((prev) => ({ ...prev, [activeSlide.id]: true }))
                  }
                  className="h-full w-full object-cover transition-opacity duration-300"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-gradient-to-br from-stone-900 via-stone-800 to-stone-950 p-8 text-center">
                  <span className="font-editorial text-2xl text-[#E8C589]">
                    {activeSlide.title}
                  </span>
                  <span className="mt-2 text-xs text-stone-400">{activeSlide.spec}</span>
                </div>
              )}

              {/* Subtle Corner Framing Marks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-4 h-4 w-4 border-t border-l border-[#E3BA7D]/60"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 h-4 w-4 border-t border-r border-[#E3BA7D]/60"
              />

              {/* Bottom Caption Scrim */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-6 pb-5 pt-14">
                <div>
                  <p className="font-editorial text-lg font-medium text-white">
                    {activeSlide.title}
                  </p>
                  <p className="mt-0.5 text-xs text-stone-300">{activeSlide.spec}</p>
                </div>
                <p className="font-mono-tabular text-sm font-semibold text-[#E8C589]">
                  {activeSlide.priceLabel}
                </p>
              </div>
            </div>

            {/* 4-Photo Architectural Installation Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-3">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Preview ${slide.title}`}
                    className={`group relative overflow-hidden rounded-xl border text-left transition-all duration-150 cursor-pointer ${
                      isActive
                        ? 'border-[#C6934B] ring-1 ring-[#C6934B]'
                        : 'border-stone-200 opacity-80 hover:opacity-100 hover:border-stone-400'
                    }`}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-stone-900">
                      {!failedSlides[slide.id] ? (
                        <img
                          src={slide.src}
                          alt={slide.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-stone-900 px-2 text-[10px] text-[#E8C589]">
                          {slide.title}
                        </div>
                      )}
                    </div>
                    <div className="bg-white px-2.5 py-2">
                      <p className="truncate text-[11px] font-semibold text-stone-900">
                        {slide.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Specification Strip */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-stone-200 pt-8 md:grid-cols-4">
          <div>
            <p className="font-mono-tabular text-xl font-medium text-stone-950">50,000 hrs</p>
            <p className="mt-1 text-xs text-stone-600">
              Epoxy-sealed outdoor LED modules rated for 10+ years of night service
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-xl font-medium text-stone-950">IP67 / IP68</p>
            <p className="mt-1 text-xs text-stone-600">
              Monsoon, coastal salt, and UV-resistant fabrication across metal &amp; acrylic
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-xl font-medium text-stone-950">5 Materials</p>
            <p className="mt-1 text-xs text-stone-600">
              Solid brass, aerospace aluminum, 304 steel, Sagwan teak, and titanium mirror
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-xl font-medium text-stone-950">Pan-India Delivery</p>
            <p className="mt-1 text-xs text-stone-600">
              Insured foam-crated home delivery, Express air, or technician installation
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
