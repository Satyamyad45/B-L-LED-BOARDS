import { Check, Package, ShieldCheck, Truck, Wrench } from 'lucide-react';
import { DELIVERY_TIERS, formatInr } from '../data/catalog';
import { ArchitecturalMotif } from './ArchitecturalMotif';

interface DeliverySectionProps {
  selectedDeliveryId: string;
  onSelectDelivery: (tierId: string) => void;
  onOpenBag: () => void;
}

export function DeliverySection({
  selectedDeliveryId,
  onSelectDelivery,
  onOpenBag,
}: DeliverySectionProps) {
  const icons = [Package, Truck, Wrench];

  return (
    <section
      id="delivery"
      className="bg-atelier-warm-paper relative overflow-hidden border-b border-stone-300/70 py-16 lg:py-20"
    >
      <ArchitecturalMotif variant="delivery-curves" />
      <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-stone-200 pb-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-stone-500">
              Home Delivery &amp; Installation
            </p>
            <h2
              className="mt-2 font-editorial text-3xl font-semibold text-stone-950 md:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Insured doorstep delivery or technician mounting
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              Every plate ships in custom high-density foam casing with a 1:1 paper drill
              template, stainless anchors, and sealed 12V LED driver. Cash on Delivery is
              supported on Standard and Express tiers.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-stone-700">
            <ShieldCheck className="h-4 w-4 text-[#C6934B]" aria-hidden="true" />
            <span>100% Transit Breakage Replacement Guarantee</span>
          </div>
        </div>

        {/* 3 Delivery Tiers */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {DELIVERY_TIERS.map((tier, idx) => {
            const Icon = icons[idx] ?? Truck;
            const active = tier.id === selectedDeliveryId;

            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
                  active
                    ? 'border-[#C6934B] bg-[#FAF7F1]'
                    : 'border-stone-200 bg-[#FAF9F6]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-900">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="font-mono-tabular text-lg font-semibold text-stone-950">
                      {tier.priceInr === 0 ? 'Free' : formatInr(tier.priceInr)}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-stone-950">
                    {tier.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-stone-500">
                    {tier.eta} · {tier.supportsCod ? 'Cash on Delivery Eligible' : 'Prepaid Booking'}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-stone-600">
                    {tier.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onSelectDelivery(tier.id);
                    onOpenBag();
                  }}
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-stone-900 text-white hover:bg-stone-800'
                      : 'border border-stone-300 bg-white text-stone-800 hover:bg-stone-100'
                  }`}
                >
                  {active && <Check className="h-3.5 w-3.5 text-[#E3BA7D]" aria-hidden="true" />}
                  <span>{active ? 'Selected for Checkout' : 'Choose Delivery Option'}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
