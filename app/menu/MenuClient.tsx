'use client';

import React from 'react';
import Image from 'next/image';
import {
  dietaryLabels,
  formatPrice,
} from '@/data/site';
import { useSiteData } from '@/components/SiteDataProvider';
import { trackProductClick } from '@/lib/crm';
import { TacoBoard } from '@/components/TacoBoard';
import { MenuNav } from '@/components/MenuNav';
import { Parallax } from '@/components/Parallax';
import clsx from 'clsx';

function PepperMeter({ level, showNoneText = false }: { level: number; showNoneText?: boolean }) {
  return (
    <span className="flex items-center gap-0.5 mt-2">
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
      <span className="sr-only">
        {level === 0 && showNoneText ? 'Not spicy' : `Heat ${level} of 3`}
      </span>
    </span>
  );
}

function BurritoSvg() {
  return (
    <div className="grid size-full place-items-center bg-maiz">
      <svg viewBox="0 0 64 64" aria-hidden="true" className="shrink-0 overflow-visible size-[78%]">
        <g transform="rotate(-35 32 32)">
          <rect x="18" y="8" width="28" height="50" rx="13" fill="#f2d49b" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
          <ellipse cx="32" cy="14" rx="12" ry="6" fill="#fff1dc" stroke="#1e0e16" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx="27" cy="13" r="2.4" fill="#d1321a" />
          <circle cx="33" cy="15" r="2.2" fill="#5b2a1e" />
          <circle cx="37" cy="12" r="2" fill="#7cc04b" />
          <circle cx="31" cy="11" r="1.6" fill="#ffc72c" />
          <circle cx="26" cy="27" r="1.6" fill="#c98b3a" />
          <circle cx="38" cy="31" r="1.4" fill="#c98b3a" />
          <path d="M17 36h30v9c0 7-6 13-15 13s-15-6-15-13Z" fill="#c9ccd1" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M22 40l4 4 4-4 4 4 4-4 4 4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 50h16" stroke="#9aa0a8" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

function MesaIcon({ name }: { name: string }) {
  if (name.includes('Chips')) {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className="shrink-0 overflow-visible size-12 m:size-14">
        <path d="M8 44h48l-5 12H13Z" fill="#d1321a" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M14 44 22 18l12 26Z" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M28 44 40 14l10 30Z" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M20 44 30 28l6 16Z" fill="#f5a623" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    );
  }
  if (name.includes('Guac')) {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className="shrink-0 overflow-visible size-12 m:size-14">
        <path d="M6 34h52c0 12-11 22-26 22S6 46 6 34Z" fill="#d1321a" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M12 34c2-9 10-14 20-14s18 5 20 14Z" fill="#7cc04b" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="24" cy="28" r="2.5" fill="#fff1dc" />
        <circle cx="36" cy="26" r="2" fill="#d1321a" />
        <circle cx="42" cy="30" r="2.5" fill="#fff1dc" />
        <path d="M44 18 52 6l6 10Z" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    );
  }
  if (name.includes('Nachos')) {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className="shrink-0 overflow-visible size-12 m:size-14">
        <path d="M4 46h56l-6 10H10Z" fill="#0b5d3b" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="m10 46 10-22 10 22Z M26 46l12-26 10 26Z M40 46l8-16 8 16Z" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M14 36c6-4 10 2 16-2s10 2 16-2 8 2 12 0" fill="none" stroke="#f5a623" strokeWidth="6" strokeLinecap="round" />
        <circle cx="22" cy="40" r="3" fill="#7cc04b" stroke="#1e0e16" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="44" cy="38" r="3" fill="#7cc04b" stroke="#1e0e16" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="shrink-0 overflow-visible size-12 m:size-14">
      <path d="M44 10c8 4 10 12 6 20L30 54c-4 6-12 6-16 2s-4-12 2-16L36 12c3-3 6-3 8-2Z" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <path d="m26 24 14 14M20 32l12 12M32 18l14 14" stroke="#f5a623" strokeWidth="3" strokeLinecap="round" />
      <path d="M14 40c-6 4-10 12-6 16s12 0 16-6" fill="#7cc04b" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M24 30c4-1 8 2 10 5M30 22c4 0 8 3 9 7" fill="none" stroke="#fff1dc" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function DrinkIcon({ name }: { name: string }) {
  if (name.includes('Mango')) {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className="size-14 shrink-0 overflow-visible">
        <path d="M8 12h48L36 32v16l10 6H18l10-6V32Z" fill="#fff1dc" fillOpacity="0.25" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M12 16h40L36 30H28Z" fill="#ffc72c" />
        <path d="M8 12h48" fill="none" stroke="#fff1dc" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="1 4" />
        <circle cx="50" cy="12" r="7" fill="#7cc04b" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M8 12h48L36 32v16l10 6H18l10-6V32Z" fill="none" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    );
  }
  if (name.includes('Jamaica')) {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className="size-14 shrink-0 overflow-visible">
        <path d="M8 12h48L36 32v16l10 6H18l10-6V32Z" fill="#fff1dc" fillOpacity="0.25" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M12 16h40L36 30H28Z" fill="#c2185b" />
        <path d="M8 12h48" fill="none" stroke="#fff1dc" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="1 4" />
        <circle cx="50" cy="12" r="7" fill="#7cc04b" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M8 12h48L36 32v16l10 6H18l10-6V32Z" fill="none" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    );
  }
  if (name.includes('Paloma')) {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className="size-14 shrink-0 overflow-visible">
        <path d="M18 10h28l-3 46H21Z" fill="#fff1dc" fillOpacity="0.25" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M19.5 22h25l-2.2 32H21.7Z" fill="#ff8fb8" />
        <rect x="24" y="26" width="8" height="8" rx="2" fill="#fff1dc" fillOpacity="0.8" />
        <rect x="32" y="36" width="7" height="7" rx="2" fill="#fff1dc" fillOpacity="0.8" />
        <path d="M38 4 32 24" stroke="#d1321a" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M18 10h28l-3 46H21Z" fill="none" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    );
  }
  if (name.includes('Horchata')) {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className="size-14 shrink-0 overflow-visible">
        <path d="M16 14h32l-4 42H20Z" fill="#fff1dc" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M14 14h36" stroke="#1e0e16" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M36 4 32 14" stroke="#0b5d3b" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="26" cy="30" r="1.8" fill="#b07a3a" />
        <circle cx="34" cy="38" r="1.8" fill="#b07a3a" />
        <circle cx="28" cy="44" r="1.8" fill="#b07a3a" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="size-14 shrink-0 overflow-visible">
      <path d="M28 4h8v10c0 4 6 6 6 14v24c0 4-3 6-6 6h-8c-3 0-6-2-6-6V28c0-8 6-10 6-14Z" fill="#5b2a1e" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <rect x="22" y="30" width="20" height="12" fill="#d1321a" stroke="#1e0e16" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M27 36h10" stroke="#fff1dc" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M30 18c-2 3-3 6-3 10" fill="none" stroke="#fff1dc" strokeOpacity="0.5" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

const bottleColors = [
  { cap: '#0b5d3b', fill: '#f0584a' },
  { cap: '#ff4fa0', fill: '#7cc04b' },
  { cap: '#ffc72c', fill: '#b8321c' },
  { cap: '#0b5d3b', fill: '#e9a07a' },
  { cap: '#1e0e16', fill: '#ff8a1f' },
  { cap: '#d1321a', fill: '#5b1a12' },
];

const navCategories = [
  { id: 'tacos', title: 'Tacos' },
  { id: 'platos', title: 'Platos' },
  { id: 'mesa', title: 'For the table' },
  { id: 'drinks', title: 'Drinks' },
  { id: 'salsa-bar', title: 'Salsa bar' },
];

const platoTilts = [-2.5, 2, 1.5, -2];
const platoOffsets = [30, 80, 50, 90];

export default function MenuClient() {
  const { data } = useSiteData();
  const menuPage = data.menuPage;
  const menuSections = menuPage.sections;
  const salsaBarItems = menuPage.salsaBarItems;
  const titleLetters = menuPage.heroTitle.split('');
  const tacos = menuSections.find((s) => s.id === 'tacos') || menuSections[0];
  const platos = menuSections.find((s) => s.id === 'platos') || menuSections[1];
  const mesa = menuSections.find((s) => s.id === 'mesa') || menuSections[2];
  const drinks = menuSections.find((s) => s.id === 'drinks') || menuSections[3];

  const dynamicNavCategories = [
    ...menuSections.map((s) => ({ id: s.id, title: s.title })),
    { id: 'salsa-bar', title: menuPage.salsaBarTitle },
  ];

  const handleOrderClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-order-modal'));
    }
  };

  return (
    <>
      {/* Menu Hero */}
      <section className="relative overflow-x-clip px-4 pt-32 pb-16 m:px-8 m:pt-40 m:pb-24 bg-rosa text-tinta">
        <h1 className="sticker-type relative z-10 text-[clamp(3.25rem,17.5vw,17rem)] whitespace-nowrap leading-[0.85] [--stroke:0.05em] text-verde">
          <span className="sr-only">{menuPage.heroTitle}</span>
          <span aria-hidden="true">
            {titleLetters.map((l, i) => (
              <span
                key={i}
                className="inline-block animate-drop"
                style={
                  {
                    animationDelay: `${0.05 + 0.05 * i}s`,
                    '--drop-rotate': `${i % 2 ? 9 : -9}deg`,
                  } as React.CSSProperties
                }
              >
                {l === ' ' ? '\u00A0' : l}
              </span>
            ))}
          </span>
        </h1>

        <div className="relative z-10 mt-8 max-w-[34ch] animate-enter text-lead font-semibold [--enter-delay:0.5s] [--enter-y:16px]">
          {menuPage.heroSubtitle}
        </div>

        <div
          className="absolute top-24 right-[4%] hidden w-[min(36vw,34rem)] m:block"
          style={{ transform: 'rotate(-6deg)' }}
        >
          <Image
            src={menuPage.heroPhoto1}
            alt=""
            width={900}
            height={665}
            priority
            className="h-auto w-full animate-enter [--enter-delay:0.45s] [--enter-duration:0.8s] [--enter-ease:var(--ease-pop)] [--enter-scale:0.85] [--enter-y:80px] drop-shadow-[0_24px_30px_rgb(30_14_22/0.3)]"
          />
        </div>

        <div
          className="absolute top-20 right-[36%] hidden w-[min(7vw,7rem)] l:block"
          style={{ transform: 'rotate(-38deg)' }}
        >
          <Image
            src={menuPage.heroPhoto2}
            alt=""
            width={361}
            height={900}
            priority
            className="h-auto w-full animate-toss [--toss-r:40deg] [--toss-x:30vw] [--toss-y:-40vh] [animation-delay:0.75s] drop-shadow-[0_18px_24px_rgb(30_14_22/0.35)]"
          />
        </div>

        <div className="relative z-10 mt-8 flex flex-wrap items-center gap-3 animate-enter [--enter-delay:0.65s] [--enter-y:24px]">
          <a
            href="#order"
            onClick={handleOrderClick}
            style={{ '--r': '-3deg' } as React.CSSProperties}
            className="sticker label inline-flex h-14 items-center rounded-full px-7 text-body transition-transform duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_translateY(-3px)_scale(1.05)] active:scale-95 bg-tinta text-masa cursor-pointer"
          >
            {data.brand.orderButtonText}
          </a>
          <ul aria-label="Diet marks" className="flex flex-wrap gap-2">
            {[
              { code: 'V', label: 'Vegetarian', r: -4 },
              { code: 'VG', label: 'Vegan', r: 3 },
              { code: 'GF', label: 'Gluten free', r: -2 },
            ].map((d) => (
              <li
                key={d.code}
                style={{ '--r': `${d.r}deg` } as React.CSSProperties}
                className="sticker label flex items-center gap-2 rounded-full bg-masa py-1.5 pr-3 pl-1.5 text-small [transform:rotate(var(--r))]"
              >
                <span className="grid size-7 place-items-center rounded-full bg-tinta text-caption text-masa">
                  {d.code}
                </span>
                {d.label}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Wave */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] z-20 h-[max(9vw,56px)] text-rosa"
        >
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="size-full" fill="currentColor">
            <path d="M0 0L0.0 149.7L30.0 149.4L60.0 148.4L90.0 146.6L120.0 144.1L150.0 140.7L180.0 136.5L210.0 131.5L240.0 125.8L270.0 119.4L300.0 112.4L330.0 104.9L360.0 97.2L390.0 89.3L420.0 81.4L450.0 73.7L480.0 66.4L510.0 59.6L540.0 53.5L570.0 48.2L600.0 43.8L630.0 40.5L660.0 38.3L690.0 37.2L720.0 37.2L750.0 38.4L780.0 40.6L810.0 43.8L840.0 47.9L870.0 52.8L900.0 58.2L930.0 64.1L960.0 70.4L990.0 76.7L1020.0 83.1L1050.0 89.4L1080.0 95.4L1110.0 101.1L1140.0 106.3L1170.0 111.0L1200.0 115.2L1230.0 118.8L1260.0 121.9L1290.0 124.5L1320.0 126.6L1350.0 128.4L1380.0 129.8L1410.0 131.0L1440.0 132.0L1440 0Z" />
          </svg>
        </div>
      </section>

      {/* Sticky Categories Navigation */}
      <MenuNav sections={dynamicNavCategories} className="mt-[max(7vw,44px)]" />

      {/* 1. Tacos Section */}
      <section
        id="tacos"
        aria-labelledby="tacos-title"
        className="relative scroll-mt-16 overflow-x-clip bg-masa px-3 pt-14 pb-20 m:px-8 m:pt-20 m:pb-28"
      >
        <div className="mx-auto flex max-w-[76rem] flex-col gap-4 m:flex-row m:items-end m:justify-between">
          <div style={{ transform: 'rotate(-4deg)' }}>
            <h2
              id="tacos-title"
              className="sticker-type text-h2 [--stroke:0.05em] text-chile [--stroke-color:var(--color-tinta)]"
            >
              {tacos.title}
            </h2>
          </div>
          <div className="flex flex-col items-start gap-4 m:items-end m:text-right">
            <p className="max-w-[32ch] text-lead font-semibold">{tacos.intro}</p>
          </div>
        </div>

        <div className="mt-12 m:mt-16">
          <TacoBoard dishes={tacos.dishes} />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] z-20 h-[max(14vw,80px)] text-masa"
        >
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="size-full" fill="currentColor">
            <path d="M0 0L0.0 139.7L30.0 139.6L60.0 139.6L90.0 139.6L120.0 139.6L150.0 139.5L180.0 139.3L210.0 138.8L240.0 138.0L270.0 136.7L300.0 135.0L330.0 132.7L360.0 129.7L390.0 126.1L420.0 121.9L450.0 117.0L480.0 111.4L510.0 105.4L540.0 98.9L570.0 92.0L600.0 85.0L630.0 77.8L660.0 70.8L690.0 64.0L720.0 57.7L750.0 51.9L780.0 46.8L810.0 42.6L840.0 39.4L870.0 37.2L900.0 36.1L930.0 36.2L960.0 37.5L990.0 39.9L1020.0 43.3L1050.0 47.7L1080.0 53.0L1110.0 59.0L1140.0 65.7L1170.0 72.7L1200.0 80.0L1230.0 87.5L1260.0 94.8L1290.0 102.0L1320.0 108.8L1350.0 115.1L1380.0 120.8L1410.0 125.9L1440.0 130.3L1440 0Z" />
          </svg>
        </div>
      </section>

      {/* 2. Platos Section */}
      <section
        id="platos"
        aria-labelledby="platos-title"
        className="relative scroll-mt-16 overflow-x-clip bg-chile px-4 pt-[max(16vw,110px)] pb-24 text-masa m:px-8 m:pb-40"
      >
        <div className="mx-auto flex max-w-[76rem] flex-col gap-4 m:flex-row m:items-end m:justify-between">
          <div style={{ transform: 'rotate(-4deg)' }}>
            <h2
              id="platos-title"
              className="sticker-type text-h2 [--stroke:0.05em] text-maiz [--stroke-color:var(--color-tinta)]"
            >
              {platos.title}
            </h2>
          </div>
          <div className="flex flex-col items-start gap-4 m:items-end m:text-right">
            <p className="max-w-[32ch] text-lead font-semibold">{platos.intro}</p>
          </div>
        </div>

        <ul className="mx-auto mt-14 grid max-w-[76rem] gap-8 m:grid-cols-2 m:gap-x-10 m:gap-y-14">
          {platos.dishes.map((dish, idx) => (
            <li key={dish.name} className={idx % 2 === 1 ? 'm:translate-y-16' : ''}>
              <Parallax y={[platoOffsets[idx % 4], -platoOffsets[idx % 4] / 2]}>
                <article
                  onClick={() => trackProductClick(dish.name, 'platos')}
                  style={{ '--r': `${platoTilts[idx % 4]}deg` } as React.CSSProperties}
                  className="sticker relative cursor-pointer overflow-hidden rounded-[2rem] bg-masa text-tinta transition-transform duration-500 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_scale(1.02)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {dish.photo ? (
                      <Image
                        src={dish.photo}
                        alt={dish.name}
                        fill
                        sizes="(min-width: 810px) 45vw, 100vw"
                        className="object-cover"
                      />
                    ) : (
                      <BurritoSvg />
                    )}
                  </div>
                  <div className="p-6 m:p-7">
                    <div className="flex items-center gap-4 m:gap-5">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <h3 className="font-display text-balance text-[1.6rem] m:text-[2.2rem]">
                            {dish.name}
                          </h3>
                          {dish.diet?.map((d) => (
                            <abbr
                              key={d}
                              title={dietaryLabels[d]}
                              className="label rounded-full border-2 border-current px-2 py-0.5 text-caption no-underline"
                            >
                              {d.toUpperCase()}
                            </abbr>
                          ))}
                        </div>
                        <p className="mt-1 text-body font-medium opacity-80">{dish.note}</p>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-2">
                        <span className="label text-lead m:text-h3">{formatPrice(dish.price)}</span>
                        {dish.heat > 0 && <PepperMeter level={dish.heat} />}
                      </div>
                    </div>
                  </div>
                </article>
              </Parallax>
            </li>
          ))}
        </ul>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] z-20 h-[max(14vw,80px)] text-chile"
        >
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="size-full" fill="currentColor">
            <path d="M0 0L0.0 104.2L30.0 97.2L60.0 90.0L90.0 82.7L120.0 75.3L150.0 68.2L180.0 61.4L210.0 55.2L240.0 49.6L270.0 44.9L300.0 41.0L330.0 38.2L360.0 36.6L390.0 36.0L420.0 36.6L450.0 38.4L480.0 41.2L510.0 45.1L540.0 49.8L570.0 55.4L600.0 61.6L630.0 68.3L660.0 75.3L690.0 82.5L720.0 89.7L750.0 96.7L780.0 103.4L810.0 109.8L840.0 115.6L870.0 120.8L900.0 125.4L930.0 129.3L960.0 132.5L990.0 135.1L1020.0 137.1L1050.0 138.5L1080.0 139.5L1110.0 140.0L1140.0 140.3L1170.0 140.3L1200.0 140.2L1230.0 140.1L1260.0 139.9L1290.0 139.9L1320.0 139.9L1350.0 140.1L1380.0 140.4L1410.0 140.8L1440.0 141.2L1440 0Z" />
          </svg>
        </div>
      </section>

      {/* 3. For the Table Section */}
      <section
        id="mesa"
        aria-labelledby="mesa-title"
        className="relative scroll-mt-16 overflow-x-clip bg-verde px-4 pt-[max(16vw,110px)] pb-24 text-masa m:px-8 m:pb-32"
      >
        <div className="mx-auto grid max-w-[76rem] items-center gap-12 l:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] l:gap-16">
          <Parallax y={[40, -40]} rotate={[-7, -3]} className="mx-auto w-[min(100%,30rem)] l:mx-0">
            <figure className="relative rounded-md bg-masa p-3 pb-14 text-tinta shadow-[0_24px_40px_-18px_rgb(30_14_22/0.6)]">
              <div className="relative aspect-[5/4] overflow-hidden rounded-sm">
                <Image
                  src={menuPage.mesaPhoto}
                  alt="Guacamole and nachos passed across a table"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-4 text-center font-display text-[1.5rem]">
                {menuPage.mesaCaption}
              </figcaption>
            </figure>
          </Parallax>

          <div>
            <div className="mx-auto flex max-w-[76rem] flex-col gap-4 m:flex-row m:items-end m:justify-between">
              <div style={{ transform: 'rotate(-4deg)' }}>
                <h2
                  id="mesa-title"
                  className="sticker-type text-h2 [--stroke:0.05em] text-rosa [--stroke-color:var(--color-masa)]"
                >
                  {mesa.title}
                </h2>
              </div>
              <div className="flex flex-col items-start gap-4 m:items-end m:text-right">
                <p className="max-w-[32ch] text-lead font-semibold">{mesa.intro}</p>
              </div>
            </div>

            <ul className="mt-10 flex flex-col">
              {mesa.dishes.map((dish) => (
                <li
                  key={dish.name}
                  onClick={() => trackProductClick(dish.name, 'mesa')}
                  className="cursor-pointer border-b-[3px] border-dashed border-masa/25 py-5 last:border-b-0"
                >
                  <div className="flex items-center gap-4 m:gap-5">
                    <MesaIcon name={dish.name} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h3 className="font-display text-balance text-[1.45rem] m:text-[1.7rem]">
                          {dish.name}
                        </h3>
                        {dish.diet?.map((d) => (
                          <abbr
                            key={d}
                            title={dietaryLabels[d]}
                            className="label rounded-full border-2 border-current px-2 py-0.5 text-caption no-underline"
                          >
                            {d.toUpperCase()}
                          </abbr>
                        ))}
                      </div>
                      <p className="mt-1 text-body font-medium opacity-80">{dish.note}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-2">
                      <span className="label text-lead">{formatPrice(dish.price)}</span>
                      {dish.heat > 0 && <PepperMeter level={dish.heat} />}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] z-20 h-[max(14vw,80px)] text-verde"
        >
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="size-full" fill="currentColor">
            <path d="M0 0L0.0 47.1L30.0 52.2L60.0 57.9L90.0 64.2L120.0 70.9L150.0 77.7L180.0 84.7L210.0 91.6L240.0 98.2L270.0 104.5L300.0 110.4L330.0 115.7L360.0 120.4L390.0 124.5L420.0 127.9L450.0 130.7L480.0 133.0L510.0 134.7L540.0 136.0L570.0 136.9L600.0 137.5L630.0 137.9L660.0 138.1L690.0 138.4L720.0 138.7L750.0 139.0L780.0 139.4L810.0 140.0L840.0 140.7L870.0 141.5L900.0 142.3L930.0 143.1L960.0 143.8L990.0 144.3L1020.0 144.6L1050.0 144.4L1080.0 143.8L1110.0 142.6L1140.0 140.8L1170.0 138.4L1200.0 135.1L1230.0 131.2L1260.0 126.5L1290.0 121.1L1320.0 115.0L1350.0 108.4L1380.0 101.4L1410.0 94.0L1440.0 86.5L1440 0Z" />
          </svg>
        </div>
      </section>

      {/* 4. Drinks Section */}
      <section
        id="drinks"
        aria-labelledby="drinks-title"
        className="relative scroll-mt-16 overflow-x-clip bg-tinta px-4 pt-[max(16vw,110px)] pb-24 text-masa m:px-8 m:pb-32"
      >
        <div className="mx-auto flex max-w-[76rem] flex-col gap-4 m:flex-row m:items-end m:justify-between">
          <div style={{ transform: 'rotate(-4deg)' }}>
            <h2
              id="drinks-title"
              className="sticker-type text-h2 [--stroke:0.05em] text-rosa [--stroke-color:var(--color-masa)]"
            >
              {drinks.title}
            </h2>
          </div>
          <div className="flex flex-col items-start gap-4 m:items-end m:text-right">
            <p className="max-w-[32ch] text-lead font-semibold">{drinks.intro}</p>
            <p className="sticker label -rotate-3 rounded-full bg-rosa px-4 py-2 text-small text-tinta">
              {menuPage.drinksBadge}
            </p>
          </div>
        </div>

        <ul className="mx-auto mt-14 grid max-w-[76rem] gap-x-14 m:grid-cols-2">
          {drinks.dishes.map((dish) => (
            <li
              key={dish.name}
              onClick={() => trackProductClick(dish.name, 'drinks')}
              className="cursor-pointer border-b-[3px] border-dashed border-masa/20 py-5"
            >
              <div className="flex items-center gap-4 m:gap-5">
                <DrinkIcon name={dish.name} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-display text-balance text-[1.45rem] m:text-[1.7rem]">
                      {dish.name}
                    </h3>
                    {dish.diet?.map((d) => (
                      <abbr
                        key={d}
                        title={dietaryLabels[d]}
                        className="label rounded-full border-2 border-current px-2 py-0.5 text-caption no-underline"
                      >
                        {d.toUpperCase()}
                      </abbr>
                    ))}
                  </div>
                  <p className="mt-1 text-body font-medium opacity-80">{dish.note}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-2">
                  <span className="label text-lead">{formatPrice(dish.price)}</span>
                  {dish.heat > 0 && <PepperMeter level={dish.heat} />}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] z-20 h-[max(14vw,80px)] text-tinta"
        >
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="size-full" fill="currentColor">
            <path d="M0 0L0.0 132.2L30.0 133.4L60.0 134.3L90.0 135.0L120.0 135.7L150.0 136.3L180.0 136.9L210.0 137.6L240.0 138.5L270.0 139.4L300.0 140.5L330.0 141.7L360.0 142.9L390.0 144.2L420.0 145.3L450.0 146.2L480.0 146.9L510.0 147.2L540.0 147.0L570.0 146.2L600.0 144.8L630.0 142.6L660.0 139.7L690.0 136.0L720.0 131.6L750.0 126.3L780.0 120.4L810.0 113.9L840.0 106.8L870.0 99.4L900.0 91.7L930.0 84.0L960.0 76.3L990.0 68.9L1020.0 61.9L1050.0 55.6L1080.0 49.9L1110.0 45.1L1140.0 41.3L1170.0 38.6L1200.0 37.0L1230.0 36.5L1260.0 37.2L1290.0 39.0L1320.0 41.8L1350.0 45.6L1380.0 50.3L1410.0 55.6L1440.0 61.5L1440 0Z" />
          </svg>
        </div>
      </section>

      {/* 5. The Salsa Bar Section */}
      <section
        id="salsa-bar"
        aria-labelledby="salsa-bar-title"
        className="relative scroll-mt-16 overflow-x-clip bg-maiz px-4 pt-[max(16vw,110px)] pb-24 m:px-8 m:pb-32"
      >
        <div className="mx-auto flex max-w-[76rem] flex-col gap-4 m:flex-row m:items-end m:justify-between">
          <div style={{ transform: 'rotate(-4deg)' }}>
            <h2
              id="salsa-bar-title"
              className="sticker-type text-h2 [--stroke:0.05em] text-chile [--stroke-color:var(--color-tinta)]"
            >
              {menuPage.salsaBarTitle}
            </h2>
          </div>
          <div className="flex flex-col items-start gap-4 m:items-end m:text-right">
            <p className="max-w-[32ch] text-lead font-semibold">
              {menuPage.salsaBarIntro}
            </p>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-[76rem]">
          <ul className="relative grid grid-cols-3 gap-x-4 gap-y-10 m:grid-cols-6">
            <li
              aria-hidden="true"
              className="absolute inset-x-[-1rem] top-[9.4rem] hidden h-4 rounded-full bg-tinta shadow-[0_10px_0_-4px_rgb(30_14_22/0.25)] m:block"
            />
            {salsaBarItems.map((salsa, idx) => {
              const colors = bottleColors[idx % bottleColors.length];
              return (
                <li key={salsa.name} className="group flex flex-col items-center text-center">
                  <div className="flex h-[9.4rem] items-end">
                    <svg
                      viewBox="0 0 80 100"
                      aria-hidden="true"
                      className="overflow-visible h-auto w-[7.5rem] origin-bottom transition-transform duration-500 ease-(--ease-pop) group-hover:-translate-y-3 group-hover:-rotate-6"
                    >
                      <rect x="14" y="6" width="52" height="16" rx="5" fill={colors.cap} stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                      <path d="M18 22h44c4 0 8 4 8 8v56c0 5-4 9-9 9H19c-5 0-9-4-9-9V30c0-4 4-8 8-8Z" fill="#fff1dc" fillOpacity="0.35" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                      <path d="M12 40h56v46c0 4-3 7-7 7H19c-4 0-7-3-7-7Z" fill={colors.fill} />
                      <circle cx="26" cy="58" r="3" fill="#fff1dc" fillOpacity="0.5" />
                      <circle cx="50" cy="72" r="2.5" fill="#fff1dc" fillOpacity="0.5" />
                      <circle cx="40" cy="52" r="2" fill="#1e0e16" fillOpacity="0.25" />
                      <path d="M20 30v50" stroke="#fff" strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" />
                      <path d="M18 22h44c4 0 8 4 8 8v56c0 5-4 9-9 9H19c-5 0-9-4-9-9V30c0-4 4-8 8-8Z" fill="none" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                    </svg>
                  </div>
                  <p className="mt-4 font-display text-[1.15rem] leading-tight m:mt-9 m:text-[1.3rem]">
                    {salsa.name}
                  </p>
                  <PepperMeter level={salsa.heat} showNoneText />
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
