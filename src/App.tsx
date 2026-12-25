/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Plus, UtensilsCrossed } from 'lucide-react';
import {
  DIRECT_AD_LINK,
  LeaderboardAdBanner,
  NativeAdBanner,
} from './components/AdPlacements';
import { Navbar } from './components/Navbar';
import { BagItem, DishModal, OrderDrawer } from './components/OrderAndModal';
import { ReservationForm } from './components/ReservationForm';
import {
  CRAFT_PILLARS,
  HERO_IMAGE,
  KITCHEN_METRICS,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
  STORE_INFO,
  TESTIMONIALS,
} from './data/menu';

const CATEGORIES: MenuCategory[] = ['All', 'Grill', 'Rice & Stews', 'Small Plates', 'Drinks'];
const STORAGE_KEY = 'rabiu_hassan_bag_v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [bag, setBag] = useState<BagItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { id: string; quantity: number }[];
        return parsed
          .map((entry) => {
            const dish = MENU_ITEMS.find((item) => item.id === entry.id);
            return dish ? { dish, quantity: entry.quantity } : null;
          })
          .filter((item): item is BagItem => item !== null && item.quantity > 0);
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(bag.map((entry) => ({ id: entry.dish.id, quantity: entry.quantity })))
      );
    } catch {
      // Ignore storage errors
    }
  }, [bag]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const bagCount = useMemo(() => bag.reduce((sum, item) => sum + item.quantity, 0), [bag]);

  const featuredItems = useMemo(
    () =>
      MENU_ITEMS.filter(
        (item) => item.featured && (activeCategory === 'All' || item.category === activeCategory)
      ),
    [activeCategory]
  );

  const ledgerItems = useMemo(
    () =>
      MENU_ITEMS.filter(
        (item) => !item.featured && (activeCategory === 'All' || item.category === activeCategory)
      ),
    [activeCategory]
  );

  const addToBag = (dish: MenuItem, quantity = 1) => {
    setBag((prev) => {
      const existing = prev.find((entry) => entry.dish.id === dish.id);
      if (existing) {
        return prev.map((entry) =>
          entry.dish.id === dish.id ? { ...entry, quantity: entry.quantity + quantity } : entry
        );
      }
      return [...prev, { dish, quantity }];
    });
    setToastMessage(`Added ${quantity > 1 ? `${quantity}× ` : ''}${dish.name}`);
  };

  const updateBagQty = (id: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((entry) =>
          entry.dish.id === id ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeFromBag = (id: string) => {
    setBag((prev) => prev.filter((entry) => entry.dish.id !== id));
  };

  const clearBag = () => setBag([]);

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#141514]">
      <Navbar bagCount={bagCount} onOpenBag={() => setIsBagOpen(true)} />

      <main>
        {/* 1. Hero Section */}
        <section className="border-b border-[#E2E3DE] bg-[#F7F7F5]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-10 px-6 py-12 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-16">
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="text-xs font-medium text-[#5A5E5A]">
                West African &amp; Northern Nigerian Kitchen
              </p>

              <h1
                className="mt-4 font-serif font-semibold tracking-tight text-[#141514] leading-[1.08]"
                style={{ fontSize: 'clamp(2.35rem, 4.1vw, 3.75rem)' }}
              >
                Wood-fired flavors, rooted in family tradition.
              </h1>

              <p className="mt-5 max-w-md text-base leading-relaxed text-[#5A5E5A]">
                Freshly roasted yaji spice blends, smoky cast-iron jollof rice, and tender charcoal suya prepared from scratch every morning for dining room service, pickup, and private gatherings.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#menu"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1B4332] px-6 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#133124] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  <span>Explore the Menu</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#catering"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#141514] underline underline-offset-4 decoration-[#9A6B2F] transition-colors hover:text-[#1B4332] whitespace-nowrap"
                >
                  Book Catering
                </a>
              </div>

              <div className="mt-10 border-t border-[#E2E3DE] pt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5A5E5A]">
                <span className="tabular-nums">Open Daily 11:30 AM – 10:00 PM</span>
                <span aria-hidden="true">·</span>
                <span>Dine-in, Pickup &amp; Events</span>
                <span aria-hidden="true">·</span>
                <span>248 Broadstone Ave</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-lg bg-[#141514] sm:min-h-[380px] lg:min-h-[480px]">
                {!failedImages['hero'] ? (
                  <img
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed('hero')}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-[#1B4332] p-8 text-center text-white">
                    <UtensilsCrossed className="h-8 w-8 opacity-75" aria-hidden="true" />
                    <p className="mt-4 font-serif text-2xl font-semibold">Rabiu Hassan Kitchen</p>
                    <p className="mt-1 text-sm text-white/80">Wood-fired suya, jollof &amp; seasonal plates</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-column culinary metrics strip placed full-width below hero split */}
          <div className="border-t border-[#E2E3DE] bg-white">
            <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[#E2E3DE] sm:grid-cols-4 sm:divide-y-0 sm:divide-x px-6 lg:px-10">
              {KITCHEN_METRICS.map((metric) => (
                <div key={metric.value} className="px-4 py-6 first:pl-0 last:pr-0 sm:px-6">
                  <div className="font-serif text-2xl font-semibold text-[#141514] tabular-nums sm:text-3xl">
                    {metric.value}
                  </div>
                  <p className="mt-1 text-xs leading-snug text-[#5A5E5A]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Top Leaderboard Ad Slot (below Hero metrics) */}
        <div className="border-b border-[#E2E3DE] bg-[#F7F7F5]">
          <LeaderboardAdBanner idSuffix="top" />
        </div>

        {/* 2. Signature Menu Section */}
        <section id="menu" className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24 scroll-mt-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#5A5E5A]">Daily Kitchen Menu</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#141514] sm:text-4xl">
                Signature plates from the grill and hearth
              </h2>
            </div>

            {/* Interactive Segmented Category Filter */}
            <div
              role="tablist"
              aria-label="Filter menu by category"
              className="flex items-center gap-1 overflow-x-auto rounded-md border border-[#E2E3DE] bg-white p-1"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[36px] rounded px-3.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1B4332] ${
                      isActive
                        ? 'bg-[#1B4332] text-white'
                        : 'text-[#5A5E5A] hover:text-[#141514] hover:bg-[#F7F7F5]'
                    }`}
                  >
                    {category === 'All' ? 'All Dishes' : category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Cards Grid */}
          {featuredItems.length > 0 && (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {featuredItems.map((dish) => {
                if (dish.isSharingBox) {
                  return (
                    <article
                      key={dish.id}
                      className="flex flex-col justify-between rounded-lg bg-[#1B4332] p-7 text-white transition-transform duration-150 hover:-translate-y-0.5"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs font-medium text-white/75">
                          <span>Family Table</span>
                          <span aria-hidden="true">·</span>
                          <span>{dish.dietary}</span>
                        </div>
                        <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-white">
                          {dish.name}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/85">
                          {dish.description}
                        </p>
                        {dish.includedItems && (
                          <ul className="mt-5 space-y-2 border-t border-white/15 pt-5 text-xs leading-relaxed text-white/90">
                            {dish.includedItems.map((line) => (
                              <li key={line} className="flex items-start gap-2">
                                <span aria-hidden="true" className="text-[#E0C392]">—</span>
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/15 pt-5">
                        <span className="tabular-nums text-xl font-semibold text-white">
                          ${dish.price.toFixed(2)}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedDish(dish)}
                            className="min-h-[40px] rounded-md border border-white/30 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap"
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            onClick={() => addToBag(dish)}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-white px-4 py-2 text-xs font-semibold text-[#1B4332] transition-colors hover:bg-[#F7F7F5] whitespace-nowrap"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Add Box</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                }

                const hasImgError = !!failedImages[dish.id];
                return (
                  <article
                    key={dish.id}
                    className="group flex flex-col overflow-hidden rounded-lg border border-[#E2E3DE] bg-white transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedDish(dish)}
                      className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1B4332]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAEBE6]">
                        {dish.image && !hasImgError ? (
                          <img
                            src={dish.image}
                            alt={dish.imageAlt || dish.name}
                            referrerPolicy="no-referrer"
                            onError={() => markImageFailed(dish.id)}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-[#EAEBE6] p-6 text-center text-[#5A5E5A]">
                            <UtensilsCrossed className="h-6 w-6 opacity-60" aria-hidden="true" />
                            <span className="mt-2 font-serif text-base font-medium text-[#141514]">
                              {dish.name}
                            </span>
                          </div>
                        )}
                      </div>
                    </button>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-2 text-xs text-[#5A5E5A]">
                        <span>{dish.category}</span>
                        {dish.dietary && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{dish.dietary}</span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-2 font-serif text-xl font-semibold text-[#141514]">
                        <button
                          type="button"
                          onClick={() => setSelectedDish(dish)}
                          className="text-left hover:text-[#1B4332] transition-colors"
                        >
                          {dish.name}
                        </button>
                      </h3>

                      <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5A5E5A]">
                        {dish.description}
                      </p>

                      <div className="mt-6 flex items-center justify-between border-t border-[#E2E3DE] pt-4">
                        <span className="tabular-nums text-base font-semibold text-[#141514]">
                          ${dish.price.toFixed(2)}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToBag(dish)}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#1B4332] px-3.5 py-1.5 text-xs font-medium text-[#1B4332] whitespace-nowrap transition-colors duration-150 hover:bg-[#1B4332] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add to Bag</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Sides, Soups & Cold Beverages Editorial Ledger */}
          {ledgerItems.length > 0 && (
            <div className="mt-14 border-t border-[#E2E3DE] pt-10">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-[#141514]">
                  More from the Kitchen &amp; Bar
                </h3>
                <p className="text-xs text-[#5A5E5A]">
                  Prepared fresh alongside main trays — click any item to read ingredients.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-x-12 md:grid-cols-2">
                {ledgerItems.map((dish) => (
                  <div
                    key={dish.id}
                    className="flex items-start justify-between gap-4 border-b border-[#E2E3DE] py-5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5A5E5A]">
                        <span>{dish.category}</span>
                        {dish.dietary && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{dish.dietary}</span>
                          </>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedDish(dish)}
                        className="mt-1 block text-left font-serif text-lg font-semibold text-[#141514] transition-colors hover:text-[#1B4332]"
                      >
                        {dish.name}
                      </button>
                      <p className="mt-1 text-sm leading-relaxed text-[#5A5E5A]">
                        {dish.description}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className="tabular-nums text-sm font-semibold text-[#141514]">
                        ${dish.price.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => addToBag(dish)}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-[#E2E3DE] bg-white px-3 py-1 text-xs font-medium text-[#141514] whitespace-nowrap transition-colors hover:border-[#1B4332] hover:text-[#1B4332]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Mid-Page Native Ad Container */}
        <div className="border-t border-[#E2E3DE] bg-[#F7F7F5]">
          <NativeAdBanner />
        </div>

        {/* 3. Our Kitchen & Proof Section */}
        <section id="kitchen" className="border-t border-b border-[#E2E3DE] bg-white scroll-mt-16">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#5A5E5A]">Our Kitchen</p>
                <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#141514] sm:text-4xl">
                  Slow preparation, direct heat, honest hospitality
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#5A5E5A]">
                  Founded by Rabiu Hassan, our kitchen honors the recipes of Kano and Northern Nigeria alongside the bright, smoky table classics shared across West Africa. We never use bottled shortcuts or premade sauces — every dish begins with whole produce, fresh herbs, and live charcoal.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="divide-y divide-[#E2E3DE] border-t border-[#E2E3DE]">
                  {CRAFT_PILLARS.map((pillar) => (
                    <div
                      key={pillar.number}
                      className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                    >
                      <div className="font-serif text-lg font-semibold text-[#9A6B2F] sm:col-span-2 tabular-nums">
                        {pillar.number}
                      </div>
                      <div className="sm:col-span-10">
                        <h3 className="font-serif text-xl font-semibold text-[#141514]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#5A5E5A]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Adjacent Social Proof */}
            <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#E2E3DE] pt-12 md:grid-cols-2 md:gap-12">
              {TESTIMONIALS.map((item) => (
                <figure key={item.author} className="space-y-4">
                  <blockquote className="font-serif text-lg leading-relaxed text-[#141514]">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="text-xs text-[#5A5E5A]">
                    <span className="font-semibold text-[#141514]">{item.author}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{item.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Catering & Visit Section */}
        <section id="catering" className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24 scroll-mt-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div id="visit" className="lg:col-span-5 scroll-mt-24">
              <p className="text-xs font-medium text-[#5A5E5A]">Visit &amp; Private Events</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#141514] sm:text-4xl">
                Dine at our table or bring the grill to yours
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A5E5A]">
                Reserve seating for small groups inside our dining room, or share your event date for custom office lunch trays, wedding tastings, and weekend family banquets up to 120 guests.
              </p>

              <div className="mt-8 space-y-6 border-t border-[#E2E3DE] pt-8 text-sm">
                <div>
                  <h3 className="text-xs font-semibold text-[#141514]">Location</h3>
                  <p className="mt-1.5 text-[#5A5E5A]">{STORE_INFO.addressLine1}</p>
                  <p className="text-[#5A5E5A]">{STORE_INFO.addressLine2}</p>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-[#141514]">Opening Hours</h3>
                  <dl className="mt-2 space-y-1.5 text-[#5A5E5A]">
                    {STORE_INFO.hours.map((row) => (
                      <div key={row.days} className="flex justify-between gap-4 max-w-xs">
                        <dt>{row.days}</dt>
                        <dd className="tabular-nums font-medium text-[#141514]">{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-[#141514]">Direct Line &amp; Email</h3>
                  <p className="mt-1.5 tabular-nums text-[#5A5E5A]">{STORE_INFO.phone}</p>
                  <p className="text-[#5A5E5A]">{STORE_INFO.email}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ReservationForm />
            </div>
          </div>
        </section>
        {/* Bottom Leaderboard Ad Slot (before Footer) */}
        <div className="border-t border-[#E2E3DE] bg-[#F7F7F5]">
          <LeaderboardAdBanner idSuffix="bottom" />
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E2E3DE] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <div>
            <a href="#" className="font-serif text-lg font-semibold text-[#141514]">
              Rabiu Hassan
            </a>
            <p className="mt-1 text-xs text-[#5A5E5A]">
              Wood-fired West African kitchen &amp; catering · {STORE_INFO.addressLine1}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#5A5E5A]">
            <a href="#menu" className="hover:text-[#141514] transition-colors">Menu</a>
            <a href="#kitchen" className="hover:text-[#141514] transition-colors">Our Kitchen</a>
            <a href="#catering" className="hover:text-[#141514] transition-colors">Catering</a>
            <a href="#visit" className="hover:text-[#141514] transition-colors">Visit</a>
            <a
              href={DIRECT_AD_LINK}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="underline underline-offset-4 hover:text-[#141514] transition-colors"
            >
              Sponsored Offer
            </a>
            <span className="tabular-nums">© 2026 Rabiu Hassan</span>
          </div>
        </div>
      </footer>

      {/* Non-intrusive Toast Notification when adding dishes */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-4 rounded-md bg-[#141514] px-4 py-3 text-sm text-white shadow-lg"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsBagOpen(true);
            }}
            className="text-xs font-semibold text-[#E0C392] underline underline-offset-4 whitespace-nowrap hover:text-white"
          >
            View Bag
          </button>
        </div>
      )}

      {/* Dish Detail Modal */}
      <DishModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToBag={addToBag}
      />

      {/* Order & Bag Drawer */}
      <OrderDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bag}
        onUpdateQty={updateBagQty}
        onRemove={removeFromBag}
        onClearBag={clearBag}
      />
    </div>
  );
}
