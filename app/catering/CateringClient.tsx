'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useSiteData } from '@/components/SiteDataProvider';
import { CateringForm } from '@/components/CateringForm';
import { Parallax } from '@/components/Parallax';
import clsx from 'clsx';

const pkgTheme = {
  maiz: 'bg-maiz text-tinta',
  rosa: 'bg-rosa text-tinta',
  chile: 'bg-chile text-masa',
};

const pkgTilts = [-3, 2, -2];
const pkgOffsets = [40, 100, 60];

function PackageSvg({ name }: { name: string }) {
  if (name.includes('Drop-off')) {
    return (
      <svg viewBox="0 0 120 90" aria-hidden="true" className="h-auto w-full overflow-visible">
        <path d="M22 38 34 14h52l12 24Z" fill="#fff1dc" stroke="#1e0e16" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M30 34c4-10 14-12 20-6M52 34c4-10 14-12 20-6M74 34c4-10 14-12 20-6" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M33 30c3-3 8-3 11 0M55 30c3-3 8-3 11 0M77 30c3-3 8-3 11 0" stroke="#d1321a" strokeWidth="4" strokeLinecap="round" />
        <path d="M16 38h88l-8 42H24Z" fill="#d1321a" stroke="#1e0e16" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M44 56h32" stroke="#fff1dc" strokeWidth="5" strokeLinecap="round" />
        <path d="M52 56l8-8 8 8" fill="none" stroke="#fff1dc" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name.includes('Taco bar')) {
    return (
      <svg viewBox="0 0 120 90" aria-hidden="true" className="h-auto w-full overflow-visible">
        <rect x="6" y="62" width="108" height="10" rx="5" fill="#5b2a1e" stroke="#1e0e16" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        <g>
          <path d="M8 46h28c0 10-6 16-14 16s-14-6-14-16Z" fill="#0b5d3b" stroke="#1e0e16" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
          <ellipse cx="22" cy="46" rx="14" ry="5" fill="#d1321a" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        </g>
        <g>
          <path d="M36 46h28c0 10-6 16-14 16s-14-6-14-16Z" fill="#0b5d3b" stroke="#1e0e16" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
          <ellipse cx="50" cy="46" rx="14" ry="5" fill="#7cc04b" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        </g>
        <g>
          <path d="M64 46h28c0 10-6 16-14 16s-14-6-14-16Z" fill="#0b5d3b" stroke="#1e0e16" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
          <ellipse cx="78" cy="46" rx="14" ry="5" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        </g>
        <ellipse cx="102" cy="58" rx="14" ry="4" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <ellipse cx="102" cy="52" rx="14" ry="4" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <ellipse cx="102" cy="46" rx="14" ry="4" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M40 26c4-6 10-6 14 0M64 20c4-6 10-6 14 0" fill="none" stroke="#fff1dc" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" className="h-auto w-full overflow-visible">
      <path d="M60 4v80" stroke="#1e0e16" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M50 10c2-6 18-6 20 0l-2 6H52Z" fill="#7cc04b" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M46 18h28c0 0-2 4-14 4s-14-4-14-4Z" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M44 22h32l8 44c0 6-10 10-24 10s-24-4-24-10Z" fill="#c2412a" stroke="#1e0e16" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M42 34h36M40 46h40M38 58h44" stroke="#8a2412" strokeWidth="4" strokeLinecap="round" />
      <path d="M50 28c-2 10-4 24-4 40" fill="none" stroke="#ff8a5c" strokeWidth="4" strokeLinecap="round" />
      <path d="M86 40c10 2 14 10 12 18" fill="none" stroke="#ffc72c" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 7" />
      <path d="M30 84h60" stroke="#1e0e16" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function CaterStripBadge({ icon }: { icon: string }) {
  if (icon === 'box') {
    return (
      <svg viewBox="0 0 120 90" aria-hidden="true" className="h-auto overflow-visible w-[80%]">
        <path d="M22 38 34 14h52l12 24Z" fill="#fff1dc" stroke="#1e0e16" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M30 34c4-10 14-12 20-6M52 34c4-10 14-12 20-6M74 34c4-10 14-12 20-6" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M33 30c3-3 8-3 11 0M55 30c3-3 8-3 11 0M77 30c3-3 8-3 11 0" stroke="#d1321a" strokeWidth="4" strokeLinecap="round" />
        <path d="M16 38h88l-8 42H24Z" fill="#d1321a" stroke="#1e0e16" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M44 56h32" stroke="#fff1dc" strokeWidth="5" strokeLinecap="round" />
        <path d="M52 56l8-8 8 8" fill="none" stroke="#fff1dc" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (icon === 'marg') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className="shrink-0 overflow-visible size-[70%]">
        <path d="M8 12h48L36 32v16l10 6H18l10-6V32Z" fill="#fff1dc" fillOpacity="0.25" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M12 16h40L36 30H28Z" fill="#ffc72c" />
        <path d="M8 12h48" fill="none" stroke="#fff1dc" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" strokeDasharray="1 4" />
        <circle cx="50" cy="12" r="7" fill="#7cc04b" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M8 12h48L36 32v16l10 6H18l10-6V32Z" fill="none" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    );
  }
  if (icon === 'chips') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className="shrink-0 overflow-visible size-[70%]">
        <path d="M8 44h48l-5 12H13Z" fill="#d1321a" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M14 44 22 18l12 26Z" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M28 44 40 14l10 30Z" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M20 44 30 28l6 16Z" fill="#f5a623" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    );
  }
  if (icon === 'nachos') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className="shrink-0 overflow-visible size-[70%]">
        <path d="M4 46h56l-6 10H10Z" fill="#0b5d3b" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="m10 46 10-22 10 22Z M26 46l12-26 10 26Z M40 46l8-16 8 16Z" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M14 36c6-4 10 2 16-2s10 2 16-2 8 2 12 0" fill="none" stroke="#f5a623" strokeWidth="6" strokeLinecap="round" />
        <circle cx="22" cy="40" r="3" fill="#7cc04b" stroke="#1e0e16" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx="44" cy="38" r="3" fill="#7cc04b" stroke="#1e0e16" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    );
  }
  if (icon === 'tacobar') {
    return (
      <svg viewBox="0 0 120 90" aria-hidden="true" className="h-auto overflow-visible w-[82%]">
        <rect x="6" y="62" width="108" height="10" rx="5" fill="#5b2a1e" stroke="#1e0e16" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M8 46h28c0 10-6 16-14 16s-14-6-14-16Z" fill="#0b5d3b" stroke="#1e0e16" strokeWidth="4" />
        <ellipse cx="22" cy="46" rx="14" ry="5" fill="#d1321a" stroke="#1e0e16" strokeWidth="3" />
        <path d="M36 46h28c0 10-6 16-14 16s-14-6-14-16Z" fill="#0b5d3b" stroke="#1e0e16" strokeWidth="4" />
        <ellipse cx="50" cy="46" rx="14" ry="5" fill="#7cc04b" stroke="#1e0e16" strokeWidth="3" />
        <path d="M64 46h28c0 10-6 16-14 16s-14-6-14-16Z" fill="#0b5d3b" stroke="#1e0e16" strokeWidth="4" />
        <ellipse cx="78" cy="46" rx="14" ry="5" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" />
        <ellipse cx="102" cy="58" rx="14" ry="4" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" />
        <ellipse cx="102" cy="52" rx="14" ry="4" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" />
        <ellipse cx="102" cy="46" rx="14" ry="4" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" />
      </svg>
    );
  }
  if (icon === 'trompo') {
    return (
      <svg viewBox="0 0 120 90" aria-hidden="true" className="h-auto overflow-visible w-[56%]">
        <path d="M60 4v80" stroke="#1e0e16" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M50 10c2-6 18-6 20 0l-2 6H52Z" fill="#7cc04b" stroke="#1e0e16" strokeWidth="3" />
        <path d="M46 18h28c0 0-2 4-14 4s-14-4-14-4Z" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" />
        <path d="M44 22h32l8 44c0 6-10 10-24 10s-24-4-24-10Z" fill="#c2412a" stroke="#1e0e16" strokeWidth="4" />
        <path d="M42 34h36M40 46h40M38 58h44" stroke="#8a2412" strokeWidth="4" strokeLinecap="round" />
        <path d="M30 84h60" stroke="#1e0e16" strokeWidth="6" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="shrink-0 overflow-visible size-[70%]">
      <path d="M6 34h52c0 12-11 22-26 22S6 46 6 34Z" fill="#d1321a" stroke="#1e0e16" strokeWidth="3" />
      <path d="M12 34c2-9 10-14 20-14s18 5 20 14Z" fill="#7cc04b" stroke="#1e0e16" strokeWidth="3" />
      <circle cx="24" cy="28" r="2.5" fill="#fff1dc" />
      <circle cx="36" cy="26" r="2" fill="#d1321a" />
      <circle cx="42" cy="30" r="2.5" fill="#fff1dc" />
      <path d="M44 18 52 6l6 10Z" fill="#ffc72c" stroke="#1e0e16" strokeWidth="3" />
    </svg>
  );
}

const topCaterItems = [
  { word: 'Birthdays', icon: 'box' },
  { word: 'Weddings', icon: 'marg' },
  { word: 'Office lunch', icon: 'chips' },
  { word: 'Game day', icon: 'nachos' },
];

const bottomCaterItems = [
  { word: 'Taco bar', icon: 'tacobar' },
  { word: 'Trompo on site', icon: 'trompo' },
  { word: 'Drop-off boxes', icon: 'box' },
  { word: 'Guac by the bowl', icon: 'guac' },
];

function CaterMarqueeBand({
  items,
  duration,
  reverse = false,
  className,
}: {
  items: { word: string; icon: string }[];
  duration: string;
  reverse?: boolean;
  className: string;
}) {
  const repeated = [...items, ...items, ...items];
  const renderGroup = (hidden: boolean) => (
    <div aria-hidden={hidden} className="flex items-center">
      {repeated.map((it, idx) => (
        <span key={idx} className="flex items-center">
          <span className="px-4 font-display text-[2.75rem] leading-none whitespace-nowrap m:px-6 m:text-[5rem]">
            {it.word}
          </span>
          <span className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-full border-[3px] border-current bg-masa m:size-20">
            <CaterStripBadge icon={it.icon} />
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={className}>
      <div
        className={`flex w-max animate-marquee items-center motion-reduce:animate-none ${
          reverse ? '[animation-direction:reverse]' : ''
        }`}
        style={{ '--marquee-duration': duration } as React.CSSProperties}
      >
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}

export default function CateringClient() {
  const { data } = useSiteData();
  const siteConfig = data.brand;
  const cateringPage = data.cateringPage;
  const cateringPackages = cateringPage.packages;
  const cateringFaq = cateringPage.faqs;
  const titleLetters = cateringPage.heroTitle.split('');

  const marqueeRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: marqueeRef,
    offset: ['start end', 'end start'],
  });
  const topX = useTransform(scrollYProgress, [0, 1], ['4%', '-4%']);
  const bottomX = useTransform(scrollYProgress, [0, 1], ['-10%', '-2%']);

  return (
    <>
      {/* Catering Hero */}
      <section className="relative overflow-x-clip px-4 pt-32 pb-16 m:px-8 m:pt-40 m:pb-24 bg-maiz text-tinta l:min-h-[min(100svh,58rem)]">
        <h1 className="sticker-type relative z-10 text-[clamp(3.25rem,14.8vw,13.5rem)] whitespace-nowrap leading-[0.85] [--stroke:0.05em] text-rosa [--stroke-color:var(--color-tinta)]">
          <span className="sr-only">{cateringPage.heroTitle}</span>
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
          {cateringPage.heroSubtitle}
        </div>

        <div
          className="absolute top-[calc(14rem+15vw)] right-[6%] hidden w-[min(26vw,24rem,40svh)] m:block"
          style={{ transform: 'rotate(5deg)' }}
        >
          <figure className="relative animate-enter [--enter-delay:0.45s] [--enter-duration:0.8s] [--enter-ease:var(--ease-pop)] [--enter-scale:0.85] [--enter-y:80px] rounded-md bg-masa p-3 pb-12 shadow-[0_24px_40px_-18px_rgb(30_14_22/0.55)]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <Image
                src={cateringPage.heroPhoto}
                alt=""
                fill
                sizes="(min-width: 810px) 24rem, 1px"
                className="object-cover"
              />
            </div>
            <figcaption className="absolute inset-x-0 bottom-3 text-center font-display text-[1.3rem]">
              {cateringPage.heroCaption}
            </figcaption>
          </figure>
          <p
            style={{ '--r': '-12deg' } as React.CSSProperties}
            className="sticker absolute -top-10 -left-12 grid size-32 animate-slap place-items-center [animation-delay:0.9s] rounded-full bg-chile p-3 text-center font-display text-[1.25rem] leading-tight text-masa"
          >
            {cateringPage.heroBadge}
          </p>
        </div>

        <div className="relative z-10 mt-8 animate-enter [--enter-delay:0.65s] [--enter-y:24px]">
          <a
            href="#enquire"
            style={{ '--r': '-3deg' } as React.CSSProperties}
            className="sticker label inline-flex h-14 items-center rounded-full px-7 text-body transition-transform duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_translateY(-3px)_scale(1.05)] active:scale-95 bg-tinta text-masa"
          >
            {cateringPage.heroCtaText}
          </a>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] z-20 h-[max(14vw,80px)] text-maiz"
        >
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="size-full" fill="currentColor">
            <path d="M0 0L0.0 86.2L30.0 91.6L60.0 96.6L90.0 101.2L120.0 105.4L150.0 109.1L180.0 112.4L210.0 115.2L240.0 117.6L270.0 119.7L300.0 121.5L330.0 123.2L360.0 124.7L390.0 126.2L420.0 127.7L450.0 129.3L480.0 131.1L510.0 133.0L540.0 135.1L570.0 137.4L600.0 139.8L630.0 142.3L660.0 144.8L690.0 147.2L720.0 149.5L750.0 151.5L780.0 153.0L810.0 154.1L840.0 154.6L870.0 154.4L900.0 153.4L930.0 151.5L960.0 148.8L990.0 145.1L1020.0 140.6L1050.0 135.2L1080.0 129.1L1110.0 122.3L1140.0 114.9L1170.0 107.1L1200.0 99.0L1230.0 90.9L1260.0 82.8L1290.0 74.9L1320.0 67.5L1350.0 60.7L1380.0 54.6L1410.0 49.4L1440.0 45.1L1440 0Z" />
          </svg>
        </div>
      </section>

      {/* Pick Your Party Packages */}
      <section aria-labelledby="packages-title" className="relative overflow-x-clip bg-masa px-4 pt-[max(18vw,110px)] pb-24 m:px-8 m:pb-32">
        <div className="mx-auto max-w-[76rem]">
          <div className="flex flex-col gap-4 l:flex-row l:items-end l:justify-between">
            <div>
              <h2 id="packages-title" className="sticker-type text-h2 text-verde [--stroke:0.05em]">
                {cateringPage.packagesTitle}
              </h2>
            </div>
            <p className="max-w-[32ch] text-lead font-semibold l:text-right">
              {cateringPage.packagesIntro}
            </p>
          </div>

          <ul className="mx-auto mt-20 grid max-w-xl gap-20 l:max-w-none l:grid-cols-3 l:gap-6">
            {cateringPackages.map((pkg, idx) => (
              <li key={pkg.name}>
                <Parallax y={[pkgOffsets[idx], -pkgOffsets[idx] / 2]}>
                  <article
                    style={{ '--r': `${pkgTilts[idx]}deg` } as React.CSSProperties}
                    className={clsx(
                      'sticker relative flex h-full flex-col rounded-[2rem] p-6 pt-24 transition-transform duration-500 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_scale(1.03)] m:p-8 m:pt-28',
                      pkgTheme[pkg.tone]
                    )}
                  >
                    <div className="absolute -top-14 left-6 w-40 m:w-44">
                      <PackageSvg name={pkg.name} />
                    </div>
                    <h3 className="font-display text-[2.2rem] leading-none">{pkg.name}</h3>
                    <p className="mt-5 flex items-baseline gap-2">
                      <span className="label text-[3.5rem] leading-none">
                        ৳{(pkg.perGuest * 100).toLocaleString('en-IN')}
                      </span>
                      <span className="label text-body">per guest</span>
                    </p>
                    <p className="label mt-1 text-small">From {pkg.minGuests} guests</p>
                    <p className="mt-5 text-body font-semibold">{pkg.blurb}</p>
                    <ul className="mt-5 flex flex-col gap-2 border-t-[3px] border-dashed border-current/30 pt-5 text-body font-medium">
                      {pkg.includes.map((inc) => (
                        <li key={inc} className="flex gap-3">
                          <span aria-hidden="true" className="mt-2 size-2.5 shrink-0 rounded-full bg-current" />
                          {inc}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Parallax>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What We Cater Marquee Section */}
      <section ref={marqueeRef} aria-label="What we cater" className="relative overflow-x-clip py-14 m:py-24 bg-chile">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[calc(50%-max(4.5vw,28px))] bg-masa">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] z-20 h-[max(9vw,56px)] text-masa">
            <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="size-full" fill="currentColor">
              <path d="M0 0L0.0 47.1L30.0 52.2L60.0 57.9L90.0 64.2L120.0 70.9L150.0 77.7L180.0 84.7L210.0 91.6L240.0 98.2L270.0 104.5L300.0 110.4L330.0 115.7L360.0 120.4L390.0 124.5L420.0 127.9L450.0 130.7L480.0 133.0L510.0 134.7L540.0 136.0L570.0 136.9L600.0 137.5L630.0 137.9L660.0 138.1L690.0 138.4L720.0 138.7L750.0 139.0L780.0 139.4L810.0 140.0L840.0 140.7L870.0 141.5L900.0 142.3L930.0 143.1L960.0 143.8L990.0 144.3L1020.0 144.6L1050.0 144.4L1080.0 143.8L1110.0 142.6L1140.0 140.8L1170.0 138.4L1200.0 135.1L1230.0 131.2L1260.0 126.5L1290.0 121.1L1320.0 115.0L1350.0 108.4L1380.0 101.4L1410.0 94.0L1440.0 86.5L1440 0Z" />
            </svg>
          </div>
        </div>

        <motion.div style={{ x: topX }} className="relative z-30">
          <CaterMarqueeBand
            items={topCaterItems}
            duration="38s"
            className="sticker w-[130%] -translate-x-[12%] overflow-hidden py-3 m:py-4 -rotate-[4deg] bg-verde text-masa"
          />
        </motion.div>

        <motion.div style={{ x: bottomX }} className="relative z-20 -mt-6 m:-mt-10">
          <CaterMarqueeBand
            items={bottomCaterItems}
            duration="44s"
            reverse
            className="sticker w-[130%] -translate-x-[12%] overflow-hidden py-3 m:py-4 rotate-[3deg] bg-maiz text-tinta"
          />
        </motion.div>
      </section>

      {/* How It Works */}
      <section aria-labelledby="how-title" className="relative bg-chile px-4 py-24 text-masa m:px-8 m:py-32">
        <div className="mx-auto max-w-[76rem]">
          <h2 id="how-title" className="sticker-type text-h2 text-maiz [--stroke-color:var(--color-tinta)] [--stroke:0.05em]">
            {cateringPage.howTitle}
          </h2>
          <div className="relative mt-14">
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 160"
              preserveAspectRatio="none"
              className="absolute inset-x-0 top-6 hidden h-40 w-full m:block"
              fill="none"
            >
              <path
                d="M140 70 C 260 -10, 380 150, 540 70 S 800 -10, 940 70"
                stroke="#fff1dc"
                strokeOpacity="0.55"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="4 16"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <ol className="relative grid gap-12 m:grid-cols-3 m:gap-8">
              {cateringPage.howSteps.map((step, i) => (
                <li key={i}>
                  <Parallax y={[30 * (i + 1), -15 * (i + 1)]}>
                    <span
                      aria-hidden="true"
                      className="sticker-type block text-[7rem] leading-none text-masa [--stroke-color:var(--color-tinta)] [--stroke:0.06em]"
                    >
                      {i + 1}
                    </span>
                    <h3 className="mt-4 font-display text-h3">{step.title}</h3>
                    <p className="mt-3 max-w-[30ch] text-lead font-medium">{step.desc}</p>
                  </Parallax>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] z-20 h-[max(14vw,80px)] text-chile"
        >
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="size-full" fill="currentColor">
            <path d="M0 0L0.0 132.7L30.0 135.3L60.0 138.1L90.0 141.0L120.0 143.9L150.0 146.8L180.0 149.5L210.0 152.0L240.0 154.0L270.0 155.6L300.0 156.6L330.0 156.9L360.0 156.3L390.0 155.0L420.0 152.7L450.0 149.4L480.0 145.3L510.0 140.2L540.0 134.4L570.0 127.8L600.0 120.5L630.0 112.8L660.0 104.7L690.0 96.5L720.0 88.3L750.0 80.2L780.0 72.5L810.0 65.3L840.0 58.8L870.0 53.1L900.0 48.4L930.0 44.6L960.0 41.9L990.0 40.3L1020.0 39.8L1050.0 40.4L1080.0 41.9L1110.0 44.4L1140.0 47.8L1170.0 51.8L1200.0 56.4L1230.0 61.4L1260.0 66.7L1290.0 72.1L1320.0 77.5L1350.0 82.9L1380.0 88.0L1410.0 92.8L1440.0 97.3L1440 0Z" />
          </svg>
        </div>
      </section>

      {/* Plan a Party Enquiry */}
      <section
        id="enquire"
        aria-labelledby="enquire-title"
        className="relative scroll-mt-10 overflow-x-clip bg-maiz px-4 pt-[max(19vw,120px)] pb-24 m:px-8 m:pb-32"
      >
        <div className="mx-auto grid max-w-[76rem] gap-12 l:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] l:gap-16">
          <div>
            <h2
              id="enquire-title"
              className="sticker-type text-h2 text-rosa [--stroke-color:var(--color-tinta)] [--stroke:0.05em]"
            >
              {cateringPage.enquireTitle}
            </h2>
            <p className="mt-4 max-w-[30ch] text-lead font-semibold">
              {cateringPage.enquireIntro}
            </p>
            <p className="label mt-8 text-small">Rather talk?</p>
            <p className="mt-2 flex flex-col gap-1 text-lead font-semibold">
              <a
                href={`tel:${siteConfig.phone}`}
                className="-my-2 w-fit py-2 underline decoration-[3px] underline-offset-4"
              >
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="-my-2 w-fit py-2 underline decoration-[3px] underline-offset-4"
              >
                {siteConfig.email}
              </a>
            </p>

            <Parallax y={[50, -30]} rotate={[-6, -2]} className="mt-12 ml-6 hidden w-[min(100%,17rem)] l:block">
              <figure className="relative rounded-md bg-masa p-3 pb-12 shadow-[0_24px_40px_-18px_rgb(30_14_22/0.55)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                  <Image
                    src={cateringPage.enquirePhoto}
                    alt="Guests at a party, sunglasses on"
                    fill
                    sizes="(min-width: 1024px) 17rem, 1px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-3 text-center font-display text-[1.3rem]">
                  {cateringPage.enquireCaption}
                </figcaption>
              </figure>
            </Parallax>
          </div>

          <div className="sticker h-fit rounded-[2rem] bg-masa p-6 m:p-10">
            <CateringForm />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] z-20 h-[max(14vw,80px)] text-maiz"
        >
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="size-full" fill="currentColor">
            <path d="M0 0L0.0 139.5L30.0 133.1L60.0 126.1L90.0 118.5L120.0 110.5L150.0 102.2L180.0 93.9L210.0 85.7L240.0 77.7L270.0 70.3L300.0 63.4L330.0 57.3L360.0 52.0L390.0 47.7L420.0 44.5L450.0 42.3L480.0 41.2L510.0 41.2L540.0 42.2L570.0 44.1L600.0 46.8L630.0 50.3L660.0 54.4L690.0 58.9L720.0 63.8L750.0 68.8L780.0 73.9L810.0 79.0L840.0 83.9L870.0 88.5L900.0 92.8L930.0 96.7L960.0 100.2L990.0 103.4L1020.0 106.2L1050.0 108.7L1080.0 110.9L1110.0 112.9L1140.0 114.8L1170.0 116.7L1200.0 118.6L1230.0 120.6L1260.0 122.7L1290.0 125.0L1320.0 127.6L1350.0 130.3L1380.0 133.3L1410.0 136.5L1440.0 139.8L1440 0Z" />
          </svg>
        </div>
      </section>

      {/* Good Questions FAQ */}
      <section aria-labelledby="faq-title" className="relative overflow-x-clip bg-masa px-4 pt-[max(18vw,110px)] pb-24 m:px-8 m:pb-32">
        <div className="mx-auto grid max-w-[76rem] gap-10 m:grid-cols-[1fr_1.4fr]">
          <h2 id="faq-title" className="sticker-type text-h3 text-verde [--stroke:0.06em] m:text-h2">
            {cateringPage.faqTitle}
          </h2>
          <div className="flex flex-col gap-4">
            {cateringFaq.map((faq, idx) => (
              <details
                key={idx}
                style={{ '--r': `${idx % 2 ? 1 : -1}deg` } as React.CSSProperties}
                className="group sticker rounded-[1.5rem] bg-masa px-6 py-5 [transform:rotate(var(--r))] open:bg-rosa"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-[1.35rem] leading-tight [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-tinta text-masa transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-[52ch] text-body font-medium">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
