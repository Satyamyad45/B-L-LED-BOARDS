import { useState } from 'react';
import { BrandMark } from './BrandMark';

export function Footer() {
  const [lit, setLit] = useState(true);

  return (
    <footer className="bg-[#121418] py-14 text-stone-300">
      <div className="mx-auto flex max-w-[1380px] flex-col justify-between gap-8 px-6 md:flex-row md:items-center lg:px-10">
        {/* Interactive Illuminated Company Nameplate Lockup */}
        <button
          type="button"
          onClick={() => setLit((prev) => !prev)}
          title="Click to toggle LED backlight"
          className="group relative flex items-center gap-3.5 rounded-xl border border-[#C6934B]/40 bg-[#1A1D23] px-5 py-3.5 text-left transition-all duration-200 cursor-pointer"
          style={{
            boxShadow: lit
              ? '0 0 26px rgba(212, 164, 94, 0.25), inset 0 1px 0 rgba(255, 240, 200, 0.16)'
              : '0 8px 20px rgba(0, 0, 0, 0.4)',
          }}
        >
          <BrandMark size="md" illuminated={lit} />
          <div>
            <div className="flex items-baseline gap-2">
              <span
                className="font-editorial text-xl font-bold tracking-[0.08em] transition-all duration-200"
                style={{
                  color: lit ? '#F7E1B5' : '#D6D3D1',
                  textShadow: lit ? '0 0 14px rgba(255, 205, 118, 0.55)' : 'none',
                }}
              >
                B·L
              </span>
              <span
                className="font-mono-tabular text-xs font-semibold tracking-[0.18em] transition-all duration-200"
                style={{
                  color: lit ? '#FFD58A' : '#A8A29E',
                  textShadow: lit ? '0 0 12px rgba(255, 196, 108, 0.7)' : 'none',
                }}
              >
                LED
              </span>
              <span className="text-xs font-semibold tracking-[0.2em] text-stone-200">
                NAME PLATES
              </span>
            </div>
            <p className="mt-1 text-[11px] text-stone-400">
              Solid brass, 304 steel, aluminum &amp; teak · Click plaque to test backlight
            </p>
          </div>
        </button>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-stone-400"
        >
          <a href="#studio" className="hover:text-white transition-colors">
            Custom Studio
          </a>
          <a href="#examples" className="hover:text-white transition-colors">
            Example Boards
          </a>
          <a href="#materials" className="hover:text-white transition-colors">
            Materials &amp; Pricing
          </a>
          <a href="#delivery" className="hover:text-white transition-colors">
            Home Delivery
          </a>
        </nav>

        <p className="text-xs text-stone-500">
          © {new Date().getFullYear()} B L LED NAME PLATES. Crafted to order.
        </p>
      </div>
    </footer>
  );
}
