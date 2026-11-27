'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone } from 'lucide-react';
import { dietaryLabels } from '@/data/site';
import { useSiteData } from '@/components/SiteDataProvider';
import { submitCrmOrder, trackProductClick } from '@/lib/crm';
import clsx from 'clsx';

interface OrderItem {
  id: string;
  name: string;
  category: string;
  desc: string;
  price: number;
  photo?: string;
  heat: number;
  diet?: ('v' | 'vg' | 'gf')[];
}

export function OrderModal() {
  const { data } = useSiteData();
  const siteConfig = data.brand;

  const menuCatalog: OrderItem[] = useMemo(
    () =>
      data.menuPage.sections.flatMap((sec) =>
        sec.dishes.map((dish, idx) => ({
          id: `${sec.id}-${dish.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${idx}`,
          name: dish.name,
          category: sec.id,
          desc: dish.note,
          price: dish.price,
          photo: dish.photo,
          heat: dish.heat,
          diet: dish.diet,
        }))
      ),
    [data.menuPage.sections]
  );

  const categoryTabs = useMemo(
    () => [
      { id: 'all', label: 'All Items' },
      ...data.menuPage.sections.map((sec) => ({ id: sec.id, label: sec.title })),
    ],
    [data.menuPage.sections]
  );

  const [isOpen, setIsOpen] = useState(false);
  const [selectedCat, setSelectedCat] = useState('all');
  const [cart, setCart] = useState<{ [id: string]: number }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState(siteConfig.phone);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    setCustomerPhone(siteConfig.phone);
  }, [siteConfig.phone]);

  useEffect(() => {
    if (menuCatalog.length > 0 && Object.keys(cart).length === 0) {
      setCart({ [menuCatalog[0].id]: 2 });
    }
  }, [menuCatalog]);

  // Intercept any click on [href="#order"] anywhere on page
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a[href="#order"], button[data-order]');
      if (target) {
        e.preventDefault();
        setIsSubmitted(false);
        setIsOpen(true);
      }
    };

    const handleCustomOpen = () => {
      setIsSubmitted(false);
      setIsOpen(true);
    };

    const handleHash = () => {
      if (window.location.hash === '#order') {
        setIsSubmitted(false);
        setIsOpen(true);
      }
    };

    document.addEventListener('click', handleDocumentClick);
    window.addEventListener('open-order-modal', handleCustomOpen);
    window.addEventListener('hashchange', handleHash);

    if (window.location.hash === '#order') {
      setIsSubmitted(false);
      setIsOpen(true);
    }

    return () => {
      document.removeEventListener('click', handleDocumentClick);
      window.removeEventListener('open-order-modal', handleCustomOpen);
      window.removeEventListener('hashchange', handleHash);
    };
  }, []);

  // Lock scroll safely when open
  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') closeModal();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.documentElement.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.documentElement.style.overflow = '';
    }
  }, [isOpen]);

  const closeModal = () => {
    setIsOpen(false);
    document.documentElement.style.overflow = '';
    if (window.location.hash === '#order') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const updateCartQty = (id: string, delta: number) => {
    if (delta > 0) {
      const target = menuCatalog.find((m) => m.id === id);
      if (target) {
        trackProductClick(target.name, target.category);
      }
    }
    setCart((prev) => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const totalItemsCount = Object.values(cart).reduce((sum, count) => sum + count, 0);

  // Price calculations in BDT (x100)
  const subtotalBDT = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = menuCatalog.find((m) => m.id === id);
    if (!item) return sum;
    return sum + Math.round(item.price * 100) * qty;
  }, 0);

  const vatBDT = Math.round(subtotalBDT * 0.05); // 5% VAT
  const totalBDT = subtotalBDT + vatBDT;

  const filteredItems =
    selectedCat === 'all'
      ? menuCatalog
      : menuCatalog.filter((item) => item.category === selectedCat);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (totalItemsCount === 0) return;
    const orderedItems = Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = menuCatalog.find((m) => m.id === id);
        return item
          ? { id: item.id, name: item.name, category: item.category, price: item.price, qty }
          : null;
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    await submitCrmOrder({
      customerName: customerName.trim() || 'Guest Customer',
      customerPhone: customerPhone.trim() || siteConfig.phone,
      items: orderedItems,
      totalBdt: totalBDT,
      notes: notes.trim() || undefined,
    });
    setIsSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-menu-title"
          className="fixed inset-0 z-90 flex items-center justify-center p-2 m:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-tinta/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 30 }}
            transition={{ type: 'spring', bounce: 0.35, duration: 0.55 }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[2.2rem] border-[4px] border-tinta bg-masa text-tinta shadow-2xl"
          >
            {/* Top Tape Sticker */}
            <span
              aria-hidden="true"
              className="absolute -top-3.5 left-1/2 z-20 h-7 w-32 -translate-x-1/2 rotate-2 bg-maiz/90 shadow-sm"
            />

            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b-[3px] border-dashed border-tinta/25 bg-masa px-5 pt-6 pb-4 m:px-8">
              <div>
                <div className="flex items-center gap-3">
                  <h2 id="order-menu-title" className="font-display text-[2.2rem] leading-none text-verde">
                    {siteConfig.name}
                  </h2>
                  <span className="label rounded-full bg-chile px-3 py-0.5 text-caption font-bold text-masa">
                    {siteConfig.ticketNumber}
                  </span>
                </div>
                <p className="label mt-1 text-[0.82rem] font-bold text-tinta/75">
                  Order Pickup Menu • {siteConfig.founder}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="sticker label hidden items-center gap-1.5 rounded-full bg-verde px-3.5 py-1.5 text-caption font-bold text-masa transition-transform hover:scale-105 m:inline-flex"
                >
                  <Phone className="size-3.5" aria-hidden="true" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={closeModal}
                  className="sticker label flex size-10 items-center justify-center rounded-full bg-tinta text-body font-bold text-masa transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer"
                  aria-label="Close order menu"
                >
                  ✕
                </button>
              </div>
            </div>

            {!isSubmitted ? (
              <>
                {/* Category Pills Bar */}
                <div className="flex shrink-0 items-center gap-2 overflow-x-auto border-b border-tinta/15 bg-masa/70 px-5 py-3 [scrollbar-width:none] m:px-8">
                  {categoryTabs.map((tab) => {
                    const isCurrent = selectedCat === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSelectedCat(tab.id)}
                        className={clsx(
                          'label inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border-2 border-tinta px-4 py-2 text-caption font-bold leading-none transition-all duration-200 cursor-pointer',
                          isCurrent
                            ? 'bg-tinta text-masa shadow-sm'
                            : 'bg-masa text-tinta hover:bg-tinta/10'
                        )}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Items List Body */}
                <div className="flex-1 overflow-y-auto px-5 py-5 [scrollbar-width:thin] m:px-8">
                  <div className="grid gap-4 m:grid-cols-2">
                    {filteredItems.map((item) => {
                      const qty = cart[item.id] || 0;
                      const priceBDT = Math.round(item.price * 100);

                      return (
                        <div
                          key={item.id}
                          className="sticker flex flex-col justify-between rounded-2xl border-2 border-tinta/25 bg-masa p-4 shadow-md transition-all hover:border-tinta hover:shadow-lg"
                        >
                          <div className="flex gap-3">
                            {item.photo && (
                              <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-tinta/10">
                                <Image
                                  src={item.photo}
                                  alt={item.name}
                                  fill
                                  sizes="80px"
                                  className="object-cover"
                                />
                              </div>
                            )}

                            <div className="flex-1 min-w-0">
                              <div className="flex items-baseline justify-between gap-2">
                                <h3 className="font-display text-[1.25rem] leading-tight text-tinta">
                                  {item.name}
                                </h3>
                              </div>
                              <p className="mt-1 text-caption text-tinta/80 font-medium line-clamp-2 leading-snug">
                                {item.desc}
                              </p>
                              <div className="mt-2 flex items-center gap-2">
                                <span className="label text-lead font-bold text-chile">
                                  ৳{priceBDT.toLocaleString('en-IN')}
                                </span>
                                {item.diet?.map((d) => (
                                  <abbr
                                    key={d}
                                    title={dietaryLabels[d]}
                                    className="label rounded-full border border-current px-1.5 text-[0.65rem] font-bold"
                                  >
                                    {d.toUpperCase()}
                                  </abbr>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Item Quantity Controller */}
                          <div className="mt-4 flex items-center justify-between border-t border-tinta/15 pt-2.5">
                            <span className="text-caption font-semibold text-tinta/70">
                              {qty > 0 ? `Subtotal: ৳${(priceBDT * qty).toLocaleString('en-IN')}` : 'Add to order'}
                            </span>

                            <div className="flex items-center gap-2">
                              {qty > 0 && (
                                <button
                                  type="button"
                                  onClick={() => updateCartQty(item.id, -1)}
                                  className="flex size-8 items-center justify-center rounded-full border-2 border-tinta font-bold text-body hover:bg-tinta hover:text-masa transition-transform active:scale-90 cursor-pointer"
                                  aria-label={`Decrease ${item.name}`}
                                >
                                  -
                                </button>
                              )}
                              {qty > 0 && (
                                <span className="w-5 text-center font-display text-[1.2rem] font-bold">
                                  {qty}
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.id, 1)}
                                className={clsx(
                                  'flex items-center justify-center rounded-full border-2 border-tinta font-bold transition-transform hover:scale-105 active:scale-90 cursor-pointer',
                                  qty === 0
                                    ? 'bg-tinta text-masa px-3.5 py-1 text-caption'
                                    : 'size-8 bg-tinta text-masa text-body'
                                )}
                                aria-label={`Add ${item.name}`}
                              >
                                {qty === 0 ? '+ Add' : '+'}
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Checkout & Pickup Details Form */}
                  <form onSubmit={handleSubmit} className="mt-6 border-t-2 border-dashed border-tinta/25 pt-5">
                    <h3 className="label text-small font-bold text-tinta mb-3 tracking-wide">
                      Pickup Customer Details
                    </h3>

                    <div className="grid gap-3 m:grid-cols-2">
                      <div>
                        <label className="label block text-caption font-bold text-tinta/80 mb-1">
                          Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="e.g. Sahadat vai"
                          className="w-full rounded-xl border-2 border-tinta/30 bg-masa px-3.5 py-2 text-body font-semibold text-tinta outline-none focus:border-verde"
                        />
                      </div>
                      <div>
                        <label className="label block text-caption font-bold text-tinta/80 mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="0144576159"
                          className="w-full rounded-xl border-2 border-tinta/30 bg-masa px-3.5 py-2 text-body font-semibold text-tinta outline-none focus:border-verde"
                        />
                      </div>
                    </div>

                    <div className="mt-3">
                      <label className="label block text-caption font-bold text-tinta/80 mb-1">
                        Kitchen Instructions (Optional)
                      </label>
                      <input
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Extra salsa macha, lime wedges, no onion..."
                        className="w-full rounded-xl border-2 border-tinta/30 bg-masa px-3.5 py-2 text-body font-semibold text-tinta outline-none focus:border-verde"
                      />
                    </div>

                    {/* Order summary calculation */}
                    <div className="mt-4 rounded-2xl bg-rosa/20 p-4 border border-tinta/20">
                      <div className="flex justify-between text-small font-semibold">
                        <span>Items subtotal ({totalItemsCount} items)</span>
                        <span>৳{subtotalBDT.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-small font-semibold mt-1">
                        <span>VAT (5%)</span>
                        <span>৳{vatBDT.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="mt-2 flex justify-between border-t border-tinta/20 pt-2 text-lead font-bold">
                        <span className="font-display">Total for Pickup</span>
                        <span className="text-chile">৳{totalBDT.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={totalItemsCount === 0}
                      style={{ '--r': '-1deg' } as React.CSSProperties}
                      className={clsx(
                        'sticker label mt-4 inline-flex h-14 w-full items-center justify-center rounded-full text-body text-masa shadow-lg transition-transform duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_scale(1.02)] active:scale-95 cursor-pointer',
                        totalItemsCount > 0 ? 'bg-verde hover:bg-verde/95' : 'bg-tinta/40 pointer-events-none'
                      )}
                    >
                      Confirm Pickup Order • ৳{totalBDT.toLocaleString('en-IN')}
                    </button>
                  </form>
                </div>
              </>
            ) : (
              /* Success / Confirmation Screen */
              <div className="flex flex-col items-center py-10 px-6 text-center">
                <span className="sticker label mb-3 inline-flex size-16 items-center justify-center rounded-full bg-verde text-[2rem] text-masa">
                  ✓
                </span>
                <h3 className="font-display text-[2.5rem] leading-none text-chile">
                  ¡Gracias, {customerName || 'Amigo'}!
                </h3>
                <p className="label mt-2 text-small font-bold text-tinta/80">
                  {siteConfig.ticketNumber} Confirmed for Pickup
                </p>

                <div className="my-6 w-full max-w-lg rounded-2xl border-2 border-dashed border-tinta/30 bg-maiz/20 p-5 text-left text-body">
                  <div className="flex justify-between items-baseline">
                    <p className="font-bold text-verde text-lead">
                      Ready in 15–20 minutes!
                    </p>
                    <p className="label font-bold text-chile">
                      Total: ৳{totalBDT.toLocaleString('en-IN')}
                    </p>
                  </div>
                  <p className="mt-2 text-small text-tinta/90 font-medium">
                    Pickup Counter: <strong>{siteConfig.address.street}, {siteConfig.address.city}</strong>
                  </p>
                  <p className="mt-1 text-small text-tinta/90 font-medium">
                    Customer Phone: <strong>{customerPhone}</strong>
                  </p>
                  <hr className="my-3 border-t border-dashed border-tinta/20" />
                  <p className="text-small font-semibold">
                    {siteConfig.footerCuratorLine}. All heirloom corn tortillas are pressed fresh to order!
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 justify-center">
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="sticker label inline-flex h-12 items-center rounded-full bg-verde px-6 text-body text-masa hover:scale-105 active:scale-95"
                  >
                    Call kitchen ({siteConfig.phoneDisplay})
                  </a>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="sticker label inline-flex h-12 items-center rounded-full bg-tinta px-6 text-body text-masa hover:scale-105 active:scale-95"
                  >
                    Close menu
                  </button>
                </div>
              </div>
            )}

            {/* Sawtooth edge at bottom of modal */}
            <span
              aria-hidden="true"
              className="block h-3 bg-[linear-gradient(135deg,var(--color-masa)_50%,transparent_50%),linear-gradient(225deg,var(--color-masa)_50%,transparent_50%)] bg-size-[14px_14px] bg-repeat-x"
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
