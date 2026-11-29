import { FormEvent, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import {
  BACKGROUND_FINISHES,
  DELIVERY_TIERS,
  FONTS,
  LED_COLORS,
  MATERIALS,
  SIZES,
  formatInr,
} from '../data/catalog';
import { CartItem, OrderRecord } from '../types/signage';
import { PlateRenderer } from './PlateRenderer';

interface CartCheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  selectedDeliveryId: string;
  onSelectDelivery: (id: string) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearBag: () => void;
}

export function CartCheckoutDrawer({
  isOpen,
  onClose,
  items,
  selectedDeliveryId,
  onSelectDelivery,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: CartCheckoutDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'online' | 'cod'>('online');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!isOpen) return null;

  const activeTier =
    DELIVERY_TIERS.find((t) => t.id === selectedDeliveryId) ?? DELIVERY_TIERS[0];

  const subtotalInr = items.reduce(
    (sum, item) => sum + item.unitPriceInr * item.quantity,
    0
  );
  const deliveryInr = items.length > 0 ? activeTier.priceInr : 0;
  const totalInr = subtotalInr + deliveryInr;

  const effectivePaymentMethod =
    !activeTier.supportsCod && paymentMethod === 'cod' ? 'online' : paymentMethod;

  const handleSubmitOrder = (e: FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (
      !customerName.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !postalCode.trim()
    ) {
      setFormError('Please enter your name, phone number, delivery address, and PIN code.');
      return;
    }

    setFormError('');
    const orderNumber = `BL-${Math.floor(1040 + Math.random() * 8900)}`;
    const record: OrderRecord = {
      orderNumber,
      createdAt: new Date().toLocaleDateString('en-IN', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
      paymentMethod: effectivePaymentMethod,
      deliveryTier: activeTier,
      items: [...items],
      subtotalInr,
      deliveryInr,
      totalInr,
    };

    setConfirmedOrder(record);
    onClearBag();
  };

  const handleCloseAndReset = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Order Bag and Home Delivery Checkout"
    >
      <div className="flex h-full w-full max-w-xl flex-col bg-[#FAF9F6] text-stone-900 shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-stone-200 bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-stone-900" aria-hidden="true" />
            <h2 className="font-sans text-base font-semibold text-stone-950">
              {confirmedOrder ? 'Order Confirmation' : `Order Bag (${items.length})`}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseAndReset}
            aria-label="Close order bag"
            className="rounded-lg p-1.5 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmedOrder ? (
            <div className="space-y-6">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 text-emerald-700 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono-tabular text-xs font-semibold text-emerald-800">
                      Order #{confirmedOrder.orderNumber} Confirmed — Preparing Fabrication
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-stone-950">
                      Thank you, {confirmedOrder.customerName}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-stone-700">
                      Your custom LED name plate specification has been queued for CNC
                      machining and IP67 sealing. Updates will be sent to {confirmedOrder.phone}.
                    </p>
                  </div>
                </div>
              </div>

              {/* Delivery Summary */}
              <div className="rounded-xl border border-stone-200 bg-white p-5 space-y-3 text-xs">
                <p className="font-semibold text-stone-950">Home Delivery Destination</p>
                <p className="text-stone-600">
                  {confirmedOrder.address}, {confirmedOrder.postalCode}
                </p>
                <div className="flex items-center justify-between border-t border-stone-200 pt-3">
                  <span className="text-stone-500">Shipping Method</span>
                  <span className="font-medium text-stone-900">
                    {confirmedOrder.deliveryTier.name} ({confirmedOrder.deliveryTier.eta})
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-stone-500">Payment</span>
                  <span className="font-medium text-stone-900">
                    {confirmedOrder.paymentMethod === 'cod'
                      ? 'Cash on Delivery (Pay at Doorstep)'
                      : 'Confirmed Online Order'}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-stone-200 pt-3 text-sm font-semibold text-stone-950">
                  <span>Total Payable</span>
                  <span className="font-mono-tabular">
                    {formatInr(confirmedOrder.totalInr)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseAndReset}
                className="w-full rounded-lg bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-800 cursor-pointer"
              >
                Continue Designing
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="h-10 w-10 text-stone-300" aria-hidden="true" />
              <h3 className="mt-4 text-base font-semibold text-stone-900">
                Your order bag is empty
              </h3>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-stone-500">
                Customize a plate in the studio or select an example board to calculate
                pricing and schedule home delivery.
              </p>
              <a
                href="#studio"
                onClick={onClose}
                className="mt-6 rounded-lg bg-stone-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800"
              >
                Design Your Plate
              </a>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Itemized Custom Plates */}
              <div className="space-y-4">
                {items.map((item) => {
                  const mat =
                    MATERIALS.find((m) => m.id === item.config.materialId) ?? MATERIALS[0];
                  const fin =
                    BACKGROUND_FINISHES.find((b) => b.id === item.config.backgroundId) ??
                    BACKGROUND_FINISHES[0];
                  const size =
                    SIZES.find((s) => s.id === item.config.sizeId) ?? SIZES[1];
                  const font =
                    FONTS.find((f) => f.id === item.config.fontId) ?? FONTS[0];
                  const led =
                    LED_COLORS.find((c) => c.id === item.config.ledColorId) ??
                    LED_COLORS[0];

                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-stone-200 bg-white p-4"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        {/* Mini Live Plate Thumbnail */}
                        <div className="wall-slate flex h-28 w-full sm:w-44 shrink-0 items-center justify-center overflow-hidden rounded-lg p-2">
                          <div className="scale-[0.55]">
                            <PlateRenderer config={item.config} compact />
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-semibold text-stone-950 truncate">
                              {item.label}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Remove ${item.label}`}
                              className="text-stone-400 transition-colors hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>

                          <p className="mt-1 text-xs text-stone-500">
                            {mat.shortName} · {fin.name} · {size.dimensionsIn}
                          </p>
                          <p className="mt-0.5 text-xs text-stone-500">
                            {font.name} · {led.name} ({item.config.lightIntensity}% intensity)
                          </p>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-lg border border-stone-200">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, -1)}
                                aria-label="Decrease quantity"
                                className="p-1.5 text-stone-600 hover:bg-stone-100 cursor-pointer"
                              >
                                <Minus className="h-3 w-3" aria-hidden="true" />
                              </button>
                              <span className="px-3 font-mono-tabular text-xs font-semibold">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, 1)}
                                aria-label="Increase quantity"
                                className="p-1.5 text-stone-600 hover:bg-stone-100 cursor-pointer"
                              >
                                <Plus className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </div>

                            <span className="font-mono-tabular text-sm font-semibold text-stone-950">
                              {formatInr(item.unitPriceInr * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Home Delivery Tier Selector */}
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-stone-800">
                  <Truck className="h-4 w-4 text-[#C6934B]" aria-hidden="true" />
                  <span>Select Home Delivery Option</span>
                </div>
                <div className="mt-2.5 space-y-2">
                  {DELIVERY_TIERS.map((tier) => {
                    const active = tier.id === selectedDeliveryId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => onSelectDelivery(tier.id)}
                        className={`flex w-full items-start justify-between gap-3 rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#C6934B] bg-[#C6934B]/10'
                            : 'border-stone-200 bg-white hover:border-stone-400'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-semibold text-stone-950">
                            {tier.name}
                          </p>
                          <p className="mt-0.5 text-[11px] text-stone-500">{tier.eta}</p>
                        </div>
                        <span className="font-mono-tabular text-xs font-semibold text-stone-950 shrink-0">
                          {tier.priceInr === 0
                            ? 'Free'
                            : `+${formatInr(tier.priceInr)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Home Delivery Address & Payment Form */}
              <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
                <p className="text-xs font-semibold text-stone-800">
                  Home Delivery Details
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cust-name" className="block text-[11px] text-stone-600">
                      Full Name
                    </label>
                    <input
                      id="cust-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Rohan Mehta"
                      className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-950 focus:border-[#C6934B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="cust-phone" className="block text-[11px] text-stone-600">
                      Mobile Phone
                    </label>
                    <input
                      id="cust-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-950 focus:border-[#C6934B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cust-address" className="block text-[11px] text-stone-600">
                    House / Flat No., Street &amp; City
                  </label>
                  <input
                    id="cust-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Flat 402, Indiranagar, Bengaluru"
                    className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs text-stone-950 focus:border-[#C6934B] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cust-pin" className="block text-[11px] text-stone-600">
                      PIN Code
                    </label>
                    <input
                      id="cust-pin"
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="560038"
                      className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 font-mono-tabular text-xs text-stone-950 focus:border-[#C6934B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <p className="block text-[11px] text-stone-600">Payment Mode</p>
                    <div className="mt-1 grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('online')}
                        className={`rounded-lg border px-2 py-2 text-xs font-medium transition-colors cursor-pointer ${
                          effectivePaymentMethod === 'online'
                            ? 'border-stone-900 bg-stone-900 text-white'
                            : 'border-stone-300 bg-white text-stone-700'
                        }`}
                      >
                        UPI / Card
                      </button>
                      <button
                        type="button"
                        disabled={!activeTier.supportsCod}
                        onClick={() => setPaymentMethod('cod')}
                        className={`rounded-lg border px-2 py-2 text-xs font-medium transition-colors ${
                          !activeTier.supportsCod
                            ? 'border-stone-200 bg-stone-100 text-stone-400 cursor-not-allowed'
                            : effectivePaymentMethod === 'cod'
                              ? 'border-stone-900 bg-stone-900 text-white cursor-pointer'
                              : 'border-stone-300 bg-white text-stone-700 cursor-pointer'
                        }`}
                      >
                        Cash on Delivery
                      </button>
                    </div>
                  </div>
                </div>

                {formError && (
                  <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                    {formError}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Sticky Checkout Footer */}
        {!confirmedOrder && items.length > 0 && (
          <div className="border-t border-stone-200 bg-white px-6 py-4">
            <div className="space-y-1 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Plates Subtotal</span>
                <span className="font-mono-tabular">
                  {formatInr(subtotalInr)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>{activeTier.name}</span>
                <span className="font-mono-tabular">
                  {deliveryInr === 0 ? 'Free' : formatInr(deliveryInr)}
                </span>
              </div>
              <div className="flex justify-between border-t border-stone-200 pt-2 text-sm font-semibold text-stone-950">
                <span>Total Amount</span>
                <span className="font-mono-tabular">{formatInr(totalInr)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="mt-4 w-full rounded-lg bg-stone-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-800 cursor-pointer"
            >
              Confirm Custom Order · {formatInr(totalInr)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
