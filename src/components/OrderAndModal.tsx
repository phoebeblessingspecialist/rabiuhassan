import React, { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { MenuItem } from '../data/menu';

interface DishModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  onAddToBag: (dish: MenuItem, quantity: number) => void;
}

export const DishModal: React.FC<DishModalProps> = ({ dish, onClose, onAddToBag }) => {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [dish?.id]);

  useEffect(() => {
    if (!dish) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [dish, onClose]);

  if (!dish) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141514]/55 p-4 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dish details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md bg-white/95 text-[#141514] border border-[#E2E3DE] transition-colors hover:bg-[#F7F7F5] focus-visible:outline-2 focus-visible:outline-[#1B4332]"
        >
          <X className="h-5 w-5" />
        </button>

        {dish.image && (
          <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAEBE6]">
            <img
              src={dish.image}
              alt={dish.imageAlt || dish.name}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5A5E5A]">
            <span>{dish.category}</span>
            {dish.dietary && (
              <>
                <span aria-hidden="true">·</span>
                <span>{dish.dietary}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{dish.spiceLevel}</span>
          </div>

          <div className="mt-2 flex items-start justify-between gap-4">
            <h2
              id="dish-modal-title"
              className="font-serif text-2xl font-semibold text-[#141514] sm:text-3xl"
            >
              {dish.name}
            </h2>
            <span className="tabular-nums text-xl font-semibold text-[#141514] whitespace-nowrap">
              ${dish.price.toFixed(2)}
            </span>
          </div>

          <p className="mt-4 text-base leading-relaxed text-[#5A5E5A]">
            {dish.description}
          </p>

          {dish.includedItems && dish.includedItems.length > 0 && (
            <div className="mt-5 border-t border-[#E2E3DE] pt-5">
              <p className="text-sm font-semibold text-[#141514]">Included in this sharing box</p>
              <ul className="mt-2.5 space-y-2 text-sm text-[#5A5E5A]">
                {dish.includedItems.map((entry) => (
                  <li key={entry} className="flex items-start gap-2.5">
                    <span className="text-[#1B4332] font-semibold">—</span>
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-5 border-t border-[#E2E3DE] pt-5 space-y-3 text-sm">
            <div>
              <span className="font-semibold text-[#141514]">Key Ingredients: </span>
              <span className="text-[#5A5E5A]">{dish.ingredients}</span>
            </div>
            <div>
              <span className="font-semibold text-[#141514]">Kitchen Note: </span>
              <span className="text-[#5A5E5A]">{dish.prepNote}</span>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 border-t border-[#E2E3DE] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-[#5A5E5A]">Quantity</span>
              <div className="inline-flex items-center rounded-md border border-[#E2E3DE]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-10 w-10 items-center justify-center text-[#141514] transition-colors hover:bg-[#F7F7F5]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center tabular-nums text-sm font-semibold text-[#141514]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="inline-flex h-10 w-10 items-center justify-center text-[#141514] transition-colors hover:bg-[#F7F7F5]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToBag(dish, quantity);
                onClose();
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#1B4332] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#133124] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">
                Add to Bag — ${(dish.price * quantity).toFixed(2)}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export type BagItem = {
  dish: MenuItem;
  quantity: number;
};

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BagItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClearBag: () => void;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClearBag,
}) => {
  const [fulfillment, setFulfillment] = useState<'pickup' | 'delivery'>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    reference: string;
    total: number;
    fulfillment: 'pickup' | 'delivery';
    itemCount: number;
    customerName: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.dish.price * item.quantity, 0);
  const deliveryFee = fulfillment === 'delivery' && subtotal > 0 && subtotal < 50 ? 6.5 : 0;
  const total = subtotal + deliveryFee;
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (phone.trim().length < 7) {
      setFormError('Please enter a valid phone number so the kitchen can reach you.');
      return;
    }
    if (fulfillment === 'delivery' && address.trim().length < 6) {
      setFormError('Please enter your delivery street address.');
      return;
    }

    setFormError('');
    const refNumber = `RH-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      reference: refNumber,
      total,
      fulfillment,
      itemCount: totalCount,
      customerName: customerName.trim(),
    });
    onClearBag();
    setCustomerName('');
    setPhone('');
    setAddress('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141514]/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Your Order Bag"
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E2E3DE] px-6 py-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#141514]">
              Your Order
            </h2>
            <p className="text-xs text-[#5A5E5A] tabular-nums">
              {confirmedOrder
                ? `Order ${confirmedOrder.reference} confirmed`
                : `${totalCount} ${totalCount === 1 ? 'item' : 'items'} in bag`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmedOrder(null);
              onClose();
            }}
            aria-label="Close order drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2E3DE] text-[#141514] transition-colors hover:bg-[#F7F7F5]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrder ? (
            <div className="py-10 text-left">
              <p className="text-xs font-semibold text-[#1B4332]">Order Confirmed</p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-[#141514]">
                Thank you, {confirmedOrder.customerName}.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5A5E5A]">
                Our kitchen has received your {confirmedOrder.fulfillment} order ({confirmedOrder.itemCount} {confirmedOrder.itemCount === 1 ? 'item' : 'items'}). Please reference{' '}
                <span className="font-semibold text-[#141514] tabular-nums">
                  {confirmedOrder.reference}
                </span>{' '}
                at the counter or upon delivery.
              </p>

              <div className="mt-6 border-t border-b border-[#E2E3DE] py-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#5A5E5A]">Fulfillment</span>
                  <span className="font-medium capitalize text-[#141514]">
                    {confirmedOrder.fulfillment}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5A5E5A]">Estimated Ready</span>
                  <span className="font-medium text-[#141514] tabular-nums">
                    {confirmedOrder.fulfillment === 'pickup' ? '20–30 mins' : '35–50 mins'}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E2E3DE]">
                  <span className="font-semibold text-[#141514]">Total Due</span>
                  <span className="font-semibold text-[#141514] tabular-nums">
                    ${confirmedOrder.total.toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  onClose();
                }}
                className="mt-6 w-full min-h-[44px] rounded-md bg-[#1B4332] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#133124]"
              >
                Continue Browsing Menu
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-start justify-center py-16">
              <p className="font-serif text-xl font-semibold text-[#141514]">
                Your bag is currently empty.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#5A5E5A]">
                Select signature dishes from the grill, smoky jollof rice, or warm sides to begin your order for pickup or local delivery.
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[42px] items-center rounded-md border border-[#1B4332] px-4 py-2 text-sm font-medium text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-white"
              >
                Browse Signature Menu
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Fulfillment Toggle */}
              <div className="grid grid-cols-2 gap-1 rounded-md bg-[#F7F7F5] p-1 border border-[#E2E3DE]">
                <button
                  type="button"
                  onClick={() => setFulfillment('pickup')}
                  className={`min-h-[38px] rounded px-3 text-sm font-medium transition-colors ${
                    fulfillment === 'pickup'
                      ? 'bg-white text-[#141514] shadow-sm'
                      : 'text-[#5A5E5A] hover:text-[#141514]'
                  }`}
                >
                  Pickup
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillment('delivery')}
                  className={`min-h-[38px] rounded px-3 text-sm font-medium transition-colors ${
                    fulfillment === 'delivery'
                      ? 'bg-white text-[#141514] shadow-sm'
                      : 'text-[#5A5E5A] hover:text-[#141514]'
                  }`}
                >
                  Delivery
                </button>
              </div>

              {/* Item List */}
              <ul className="divide-y divide-[#E2E3DE] border-t border-b border-[#E2E3DE]">
                {items.map(({ dish, quantity }) => (
                  <li key={dish.id} className="flex items-start justify-between gap-4 py-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-[#141514] truncate">
                        {dish.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#5A5E5A] tabular-nums">
                        ${dish.price.toFixed(2)} each
                      </p>

                      <div className="mt-3 flex items-center gap-3">
                        <div className="inline-flex items-center rounded border border-[#E2E3DE]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(dish.id, -1)}
                            aria-label={`Remove one ${dish.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center text-[#141514] hover:bg-[#F7F7F5]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-7 text-center tabular-nums text-xs font-semibold text-[#141514]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(dish.id, 1)}
                            aria-label={`Add one ${dish.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center text-[#141514] hover:bg-[#F7F7F5]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemove(dish.id)}
                          aria-label={`Remove ${dish.name} from bag`}
                          className="inline-flex h-8 w-8 items-center justify-center text-[#5A5E5A] hover:text-[#141514]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="text-sm font-semibold text-[#141514] tabular-nums whitespace-nowrap">
                      ${(dish.price * quantity).toFixed(2)}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Free Delivery note */}
              {fulfillment === 'delivery' && (
                <p className="text-xs text-[#5A5E5A]">
                  {subtotal >= 50
                    ? 'Complimentary local delivery applied on your order.'
                    : `Add $${(50 - subtotal).toFixed(2)} more for complimentary local delivery (orders $50+).`}
                </p>
              )}

              {/* Customer Details Form */}
              <form id="checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
                <div>
                  <label htmlFor="order-name" className="block text-xs font-medium text-[#141514]">
                    Full Name
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Ibrahim Yusuf"
                    className="mt-1.5 w-full rounded-md border border-[#E2E3DE] bg-white px-3.5 py-2.5 text-sm text-[#141514] placeholder:text-[#8E928E] focus:border-[#1B4332] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="order-phone" className="block text-xs font-medium text-[#141514]">
                    Phone Number
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="mt-1.5 w-full rounded-md border border-[#E2E3DE] bg-white px-3.5 py-2.5 text-sm text-[#141514] placeholder:text-[#8E928E] focus:border-[#1B4332] focus:outline-none"
                  />
                </div>
                {fulfillment === 'delivery' && (
                  <div>
                    <label htmlFor="order-address" className="block text-xs font-medium text-[#141514]">
                      Delivery Address
                    </label>
                    <input
                      id="order-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street address, apartment or suite"
                      className="mt-1.5 w-full rounded-md border border-[#E2E3DE] bg-white px-3.5 py-2.5 text-sm text-[#141514] placeholder:text-[#8E928E] focus:border-[#1B4332] focus:outline-none"
                    />
                  </div>
                )}

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#8B2626]">
                    {formError}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Footer totals */}
        {!confirmedOrder && items.length > 0 && (
          <div className="border-t border-[#E2E3DE] bg-[#F7F7F5] px-6 py-5 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5A5E5A]">
                <span>Subtotal</span>
                <span className="tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              {fulfillment === 'delivery' && (
                <div className="flex justify-between text-[#5A5E5A]">
                  <span>Delivery Fee</span>
                  <span className="tabular-nums">
                    {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#E2E3DE] pt-2 text-base font-semibold text-[#141514]">
                <span>Total (Pay at {fulfillment === 'pickup' ? 'Counter' : 'Door'})</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="w-full min-h-[44px] rounded-md bg-[#1B4332] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#133124] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              Place {fulfillment === 'pickup' ? 'Pickup' : 'Delivery'} Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
