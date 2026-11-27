'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSiteData } from '@/components/SiteDataProvider';
import { submitCrmEnquiry } from '@/lib/crm';
import clsx from 'clsx';

const inputClasses =
  'w-full min-w-0 rounded-2xl border-[3px] border-tinta bg-masa px-4 py-3 text-body font-semibold text-tinta placeholder:text-tinta/40 focus-visible:outline-offset-2';

export function CateringForm() {
  const { data } = useSiteData();
  const cateringPackages = data.cateringPage.packages;
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedPkg, setSelectedPkg] = useState(cateringPackages[1]?.name || cateringPackages[0]?.name || 'Taco bar');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    if (String(formData.get('website') || '').trim()) {
      return;
    }
    setLoading(true);
    await submitCrmEnquiry({
      name: String(formData.get('name') || 'Guest').trim(),
      email: String(formData.get('email') || '').trim(),
      phone: String(formData.get('phone') || '').trim() || undefined,
      date: String(formData.get('date') || '').trim(),
      guests: Number(formData.get('guests') || 10),
      packageName: String(formData.get('package') || selectedPkg),
      notes: String(formData.get('message') || '').trim() || undefined,
    });
    setLoading(false);
    setSubmitted(true);
  };

  const packageOptions = [...cateringPackages.map((p) => p.name), 'Not sure yet'];

  return (
    <div>
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="thanks"
            role="status"
            className="sticker mx-auto grid max-w-xl place-items-center rounded-[2rem] bg-masa px-8 py-14 text-center text-tinta shadow-2xl"
            initial={{ scale: 0.6, rotate: -10, opacity: 0 }}
            animate={{ scale: 1, rotate: -2, opacity: 1 }}
            transition={{ type: 'spring', bounce: 0.5, duration: 0.7 }}
          >
            <p className="sticker-type text-h2 text-rosa [--stroke-color:var(--color-tinta)] [--stroke:0.05em]">
              ¡Gracias!
            </p>
            <p className="mt-4 max-w-[30ch] text-lead font-semibold">
              We&apos;ve got your enquiry and will reply within one working day with a quote.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="sticker label mt-8 inline-flex h-12 items-center rounded-full bg-tinta px-6 text-body text-masa hover:scale-105 active:scale-95 transition-transform"
            >
              Send another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="relative grid gap-5 m:grid-cols-2">
              {/* Anti-spam honeypot */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label>
                  Website
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              {/* Name */}
              <label className="flex flex-col gap-2">
                <span className="label text-small">Your name</span>
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Alex Rivera"
                  className={inputClasses}
                />
              </label>

              {/* Email */}
              <label className="flex flex-col gap-2">
                <span className="label text-small">Email</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="alex@example.com"
                  className={inputClasses}
                />
              </label>

              {/* Phone */}
              <label className="flex flex-col gap-2">
                <span className="label text-small">Phone (optional)</span>
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="0144576159"
                  className={inputClasses}
                />
              </label>

              {/* Date & Guests */}
              <div className="grid gap-5 min-[420px]:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="label text-small">Date</span>
                  <input name="date" type="date" required className={inputClasses} />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="label text-small">Guests</span>
                  <input
                    name="guests"
                    type="number"
                    inputMode="numeric"
                    min={10}
                    max={500}
                    placeholder="10+"
                    required
                    className={inputClasses}
                  />
                </label>
              </div>

              {/* Package selector */}
              <fieldset className="min-w-0 m:col-span-2">
                <legend className="label text-small">Package</legend>
                <div className="mt-3 flex flex-wrap gap-3">
                  {packageOptions.map((pkg, idx) => {
                    const isChecked = selectedPkg === pkg;
                    const tilt = idx % 2 ? 2 : -2;

                    return (
                      <label key={pkg} className="cursor-pointer">
                        <input
                          type="radio"
                          name="package"
                          value={pkg}
                          checked={isChecked}
                          onChange={() => setSelectedPkg(pkg)}
                          className="peer sr-only"
                        />
                        <span
                          style={{ '--r': `${tilt}deg` } as React.CSSProperties}
                          className={clsx(
                            'label block rounded-full border-[3px] border-tinta px-5 py-2.5 text-body transition-[transform,background-color,color] duration-300 ease-(--ease-pop) [transform:rotate(var(--r))]',
                            isChecked
                              ? 'bg-tinta text-masa [transform:rotate(0deg)_scale(1.05)]'
                              : 'bg-masa text-tinta hover:scale-105'
                          )}
                        >
                          {pkg}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              {/* Message */}
              <label className="flex flex-col gap-2 m:col-span-2">
                <span className="label text-small">Anything else?</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Venue, timings, dietary needs, favourite tacos…"
                  className={clsx(inputClasses, 'resize-y')}
                />
              </label>

              {/* Submit Button */}
              <div className="flex flex-wrap items-center gap-5 m:col-span-2">
                <button
                  type="submit"
                  disabled={loading}
                  style={{ '--r': '-2deg' } as React.CSSProperties}
                  className="sticker label inline-flex h-14 items-center rounded-full bg-tinta px-8 text-body text-masa transition-transform duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_translateY(-3px)_scale(1.05)] active:scale-95 disabled:opacity-60 cursor-pointer"
                >
                  {loading ? 'Sending…' : 'Send enquiry'}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
