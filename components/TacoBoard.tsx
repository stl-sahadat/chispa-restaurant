'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Dish, dietaryLabels, formatPrice } from '@/data/site';
import { trackProductClick } from '@/lib/crm';
import clsx from 'clsx';

function PepperMeter({ level }: { level: number }) {
  if (!level) return null;
  return (
    <span className="flex items-center gap-0.5" title={`Heat ${level} of 3`}>
      {[1, 2, 3].map((num) => (
        <svg
          key={num}
          viewBox="0 0 16 16"
          aria-hidden="true"
          className={clsx('size-4', num > level ? 'opacity-25' : 'opacity-100')}
        >
          <path
            d="M11.5 2.2c-.6.2-.8.9-.6 1.4-2.2.3-3.4 2-4.2 4.1C5.9 9.9 4.4 12 1.5 13.1c3.5 1.6 8.4.6 10.5-3 1.1-1.9 1-3.9.3-5.2.5-.3.7-.9.5-1.4-.2-.6-.8-.8-1.3-.6Z"
            fill="currentColor"
          />
        </svg>
      ))}
    </span>
  );
}

const toneFills = {
  rosa: 'bg-rosa',
  maiz: 'bg-maiz',
  chile: 'bg-chile',
  verde: 'bg-verde',
};

interface TacoBoardProps {
  dishes: Dish[];
}

export function TacoBoard({ dishes }: TacoBoardProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const isPointerInteracting = useRef(false);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!isPointerInteracting.current) {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const idx = Number((entry.target as HTMLElement).dataset.i);
              setActiveIdx(idx);
            }
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const currentDish = dishes[activeIdx] || dishes[0];

  return (
    <div className="mx-auto grid max-w-[76rem] gap-10 m:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] m:gap-14">
      {/* Sticky Left Photo Card (Desktop) */}
      <div className="hidden m:block">
        <div className="sticky top-28">
          <div className="relative aspect-[4/5] w-full">
            <AnimatePresence initial={false}>
              {currentDish?.photo && (
                <motion.figure
                  key={currentDish.name}
                  className="sticker absolute inset-0 overflow-hidden rounded-2xl bg-masa p-3 pb-14 shadow-2xl"
                  initial={{
                    scale: 1.15,
                    rotate: activeIdx % 2 ? 9 : -9,
                    opacity: 0,
                  }}
                  animate={{
                    scale: 1,
                    rotate: activeIdx % 2 ? 3 : -3,
                    opacity: 1,
                  }}
                  exit={{
                    x: '-30%',
                    rotate: -16,
                    opacity: 0,
                    transition: { duration: 0.3 },
                  }}
                  transition={{ type: 'spring', bounce: 0.4, duration: 0.6 }}
                >
                  <div className="relative size-full overflow-hidden rounded-lg bg-tinta/10">
                    <Image
                      src={currentDish.photo}
                      alt={currentDish.name}
                      fill
                      sizes="(min-width: 810px) 32vw, 1px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-3 text-center font-display text-[1.4rem] text-tinta">
                    {currentDish.name}
                  </figcaption>
                </motion.figure>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Right Dishes List */}
      <ul
        onPointerEnter={() => (isPointerInteracting.current = true)}
        onPointerLeave={() => (isPointerInteracting.current = false)}
        className="flex min-w-0 flex-col"
      >
        {dishes.map((dish, i) => {
          const isSelected = i === activeIdx;

          return (
            <li
              key={dish.name}
              ref={(el) => { itemRefs.current[i] = el; }}
              data-i={i}
              onClick={() => trackProductClick(dish.name, 'tacos')}
              onPointerEnter={() => setActiveIdx(i)}
              onFocus={() => setActiveIdx(i)}
              tabIndex={-1}
              className="group relative isolate border-b-[3px] border-dashed border-tinta/20 last:border-b-0 cursor-pointer"
            >
              {/* Background Highlight Fill */}
              <span
                aria-hidden="true"
                className={clsx(
                  'absolute inset-0 -z-10 origin-left rounded-2xl transition-transform duration-500 ease-(--ease-out)',
                  toneFills[dish.tone],
                  isSelected ? 'scale-x-100' : 'scale-x-0'
                )}
              />

              <div
                className={clsx(
                  'flex items-center gap-3 px-3 py-5 transition-[padding,color] duration-500 ease-(--ease-out) m:gap-5 m:px-5 m:py-6',
                  isSelected && 'm:pl-8',
                  isSelected && (dish.tone === 'verde' || dish.tone === 'chile') && 'text-masa'
                )}
              >
                {/* Circular image badge for mobile */}
                {dish.photo && (
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-full border-[3px] border-masa shadow-md m:hidden">
                    <Image
                      src={dish.photo}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </span>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display leading-[1.05] text-[1.6rem] m:text-[2.2rem]">
                      {dish.name}
                    </h3>
                    {dish.diet?.map((d) => (
                      <abbr
                        key={d}
                        title={dietaryLabels[d]}
                        className="label rounded-full border-2 border-current px-2 py-0.5 text-caption no-underline font-bold"
                      >
                        {d.toUpperCase()}
                      </abbr>
                    ))}
                  </div>
                  <p className="mt-1 text-body font-medium opacity-80">{dish.note}</p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-2">
                  <span className="label text-lead font-bold m:text-h3">
                    {formatPrice(dish.price)}
                  </span>
                  {dish.heat > 0 && <PepperMeter level={dish.heat} />}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
