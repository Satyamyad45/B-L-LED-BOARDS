import { ShoppingBag } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
}

export function Header({ bagCount, onOpenBag }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-300/80 bg-[#F3EFE6]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line Illuminated Brand Wordmark */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6934B]"
        >
          <BrandMark size="sm" />
          <span className="flex items-baseline gap-1.5 text-[#171717]">
            <span className="font-editorial text-lg font-bold tracking-[0.06em] text-stone-950">
              B·L
            </span>
            <span
              className="rounded bg-stone-900 px-1.5 py-0.5 font-mono-tabular text-[11px] font-semibold tracking-[0.14em] text-[#F5D393] transition-shadow duration-200 group-hover:shadow-[0_0_12px_rgba(212,164,94,0.65)]"
            >
              LED
            </span>
            <span className="text-xs font-semibold tracking-[0.18em] text-stone-700 transition-colors group-hover:text-stone-950">
              NAME PLATES
            </span>
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-600"
        >
          <a
            href="#studio"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-stone-950 hover:underline underline-offset-4"
          >
            Custom Studio
          </a>
          <a
            href="#examples"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-stone-950 hover:underline underline-offset-4"
          >
            Example Boards
          </a>
          <a
            href="#materials"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-stone-950 hover:underline underline-offset-4"
          >
            Materials
          </a>
          <a
            href="#delivery"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-stone-950 hover:underline underline-offset-4"
          >
            Home Delivery
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            className="inline-flex items-center gap-2 rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-stone-50 transition-colors duration-150 hover:bg-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6934B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Order Bag</span>
            <span className="font-mono-tabular text-[#E3BA7D]">({bagCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
