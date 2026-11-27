'use client';

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, useMotionValue } from 'framer-motion';
import { formatPrice, Dish } from '@/data/site';
import { useSiteData } from '@/components/SiteDataProvider';
import { trackProductClick } from '@/lib/crm';
import clsx from 'clsx';

interface TacoCardProps {
  dish: Dish;
  index: number;
}

const cardRotations = [-6, 4, -3, 7, -4, 3, -7, 5];

const toneBg = {
  rosa: 'bg-rosa text-tinta',
  maiz: 'bg-maiz text-tinta',
  chile: 'bg-chile text-masa',
  verde: 'bg-masa text-tinta',
};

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

function TacoCard({ dish, index }: TacoCardProps) {
  const rotation = cardRotations[index % cardRotations.length];

  return (
    <article
      data-cursor="¡Ñam!"
      onClick={() => trackProductClick(dish.name, 'favourites')}
      style={{ '--r': `${rotation}deg` } as React.CSSProperties}
      className={clsx(
        'sticker flex w-[min(72vw,20rem)] shrink-0 flex-col rounded-[1.75rem] p-3 transition-transform duration-500 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_scale(1.04)] m:w-[min(17rem,28svh)] m:odd:translate-y-[10svh] m:even:-translate-y-[11svh] tp:w-[min(40vw,22rem)] tp:translate-y-0 tp:odd:translate-y-0 tp:even:translate-y-0',
        toneBg[dish.tone]
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-masa/20">
        {dish.photo && (
          <Image
            src={dish.photo}
            alt={dish.name}
            fill
            sizes="(min-width: 810px) 17rem, 72vw"
            className="object-cover"
          />
        )}
      </div>

      <div className="flex items-start justify-between gap-3 px-2 pt-4 pb-2">
        <div>
          <h3 className="font-display text-[1.7rem] leading-none">{dish.name}</h3>
          <p className="mt-2 text-small font-medium opacity-90">{dish.note}</p>
        </div>
        <div className="flex flex-col items-end gap-2 shrink-0">
          <span className="label text-lead font-bold">{formatPrice(dish.price)}</span>
          <PepperMeter level={dish.heat} />
        </div>
      </div>
    </article>
  );
}

export function Favourites() {
  const { data } = useSiteData();
  const allDishes = data.menuPage.sections.flatMap((s) => s.dishes);
  const favouriteDishes = data.menuPage.favouriteNames
    .map((name) => allDishes.find((d) => d.name === name))
    .filter((d): d is Dish => Boolean(d));
  const displayDishes = favouriteDishes.length > 0 ? favouriteDishes : allDishes.slice(0, 8);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const trackBounds = useRef({ from: 0, to: 0 });
  const trackX = useMotionValue(0);

  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const { scrollYProgress: enterProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start start'],
  });

  const waveScaleY = useTransform(enterProgress, [0, 1], [1, 0]);
  const titleScale = useTransform(sectionProgress, [0, 0.5, 1], [0.9, 1, 1.08]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateBounds = () => {
      const from = 0.38 * window.innerWidth;
      const to = 0.85 * window.innerWidth - track.scrollWidth;
      trackBounds.current = { from, to };
      trackX.set(from + (to - from) * sectionProgress.get());
    };

    updateBounds();
    const ro = new ResizeObserver(updateBounds);
    ro.observe(track);
    window.addEventListener('resize', updateBounds);

    const unsubscribe = sectionProgress.on('change', (progress) => {
      const { from, to } = trackBounds.current;
      trackX.set(from + (to - from) * progress);
    });

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateBounds);
      unsubscribe();
    };
  }, [sectionProgress, trackX]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="favourites-title"
      className="relative z-10 bg-verde text-tinta m:h-[320vh] m:pb-[18svh] tp:h-auto tp:pb-0"
    >
      {/* Top curved wave */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        style={{ scaleY: waveScaleY }}
        className="pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-[16vw] w-full origin-bottom text-verde"
        fill="currentColor"
      >
        <path d="M0 200 C 240 20, 1200 20, 1440 200 Z" />
      </motion.svg>

      <div className="flex flex-col overflow-hidden pt-20 pb-24 m:sticky m:top-0 m:h-[100svh] m:justify-center m:py-0 tp:static tp:h-auto tp:pt-28 tp:pb-44">
        {/* Giant background text: Tacos */}
        <motion.h2
          id="favourites-title"
          style={{ scale: titleScale }}
          className="sticker-type pointer-events-none text-center text-mega text-rosa [--stroke-color:var(--color-masa)] [--stroke:0.05em] m:absolute m:inset-x-0 m:top-1/2 m:-translate-y-1/2 tp:static tp:translate-y-0 select-none"
        >
          {data.home.favouritesTitle}
        </motion.h2>

        {/* Desktop horizontal track */}
        <motion.div
          ref={trackRef}
          style={{ x: trackX }}
          className="relative z-10 mt-10 hidden w-max items-center gap-[12vw] px-0 m:mt-0 m:flex tp:hidden"
        >
          {displayDishes.map((dish, i) => (
            <TacoCard key={`${dish.name}-${i}`} dish={dish} index={i} />
          ))}
        </motion.div>

        {/* Mobile touch scroll track */}
        <div className="relative z-10 mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-8 py-6 [scrollbar-width:none] m:hidden tp:flex">
          {displayDishes.map((dish, i) => (
            <div key={`${dish.name}-${i}`} className="snap-center shrink-0">
              <TacoCard dish={dish} index={i} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="relative z-20 mt-8 flex justify-center m:absolute m:inset-x-0 m:bottom-8 m:mt-0 tp:static tp:mt-8">
          <Link
            href="/menu"
            style={{ '--r': '-2deg' } as React.CSSProperties}
            className="sticker label inline-flex h-14 items-center rounded-full bg-masa px-8 text-body text-tinta transition-transform duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_scale(1.06)] active:scale-95 shadow-xl"
          >
            {data.home.favouritesCtaText}
          </Link>
        </div>
      </div>
    </section>
  );
}
