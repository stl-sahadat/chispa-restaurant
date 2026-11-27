'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSiteData } from '@/components/SiteDataProvider';
import { OpenSticker } from '@/components/OpenSticker';
import { BusyChart } from '@/components/BusyChart';
import { Parallax } from '@/components/Parallax';

function VisitMapSvg({ siteName }: { siteName: string }) {
  return (
    <figure className="sticker overflow-hidden rounded-[2rem] bg-verde">
      <svg viewBox="0 0 1200 700" role="img" aria-labelledby="map-title" className="block h-auto w-full">
        <title id="map-title">
          Map: Chispa is on the corner of E 6th Street and Waller Street, with parking on Waller and a bus stop on 6th.
        </title>
        <rect width="1200" height="700" fill="#1e0e16" />
        <path
          d="M0 280 H1200 M370 0 V700 M770 0 V700 M370 495 H770"
          stroke="#3a2a31"
          strokeWidth="6"
          strokeDasharray="22 22"
          fill="none"
        />
        <rect x="40" y="40" width="300" height="190" rx="26" fill="#ffc72c" stroke="#1e0e16" strokeWidth="6" />
        <rect x="400" y="40" width="340" height="190" rx="26" fill="#fff1dc" stroke="#1e0e16" strokeWidth="6" />
        <rect x="800" y="40" width="360" height="190" rx="26" fill="#ff4fa0" stroke="#1e0e16" strokeWidth="6" />
        <rect x="40" y="330" width="300" height="330" rx="26" fill="#fff1dc" stroke="#1e0e16" strokeWidth="6" />
        <rect x="400" y="330" width="340" height="140" rx="26" fill="#d1321a" stroke="#1e0e16" strokeWidth="6" />
        <rect x="400" y="520" width="340" height="140" rx="26" fill="#ffc72c" stroke="#1e0e16" strokeWidth="6" />
        <rect x="800" y="330" width="360" height="330" rx="26" fill="#fff1dc" stroke="#1e0e16" strokeWidth="6" />
        <rect x="830" y="360" width="300" height="270" rx="22" fill="#0b5d3b" />
        <circle cx="880" cy="410" r="26" fill="#2f8a5a" stroke="#1e0e16" strokeWidth="5" />
        <circle cx="960" cy="450" r="26" fill="#2f8a5a" stroke="#1e0e16" strokeWidth="5" />
        <circle cx="1060" cy="400" r="26" fill="#2f8a5a" stroke="#1e0e16" strokeWidth="5" />
        <circle cx="910" cy="540" r="26" fill="#2f8a5a" stroke="#1e0e16" strokeWidth="5" />
        <circle cx="1030" cy="560" r="26" fill="#2f8a5a" stroke="#1e0e16" strokeWidth="5" />
        <circle cx="1080" cy="480" r="26" fill="#2f8a5a" stroke="#1e0e16" strokeWidth="5" />

        <g fontFamily="var(--font-sans)" fontWeight="800" fontSize="36" fill="#fff1dc" letterSpacing="2">
          <text x="70" y="296" dominantBaseline="middle">E 6TH ST</text>
          <text x="1010" y="296" dominantBaseline="middle">E 6TH ST</text>
          <text x="386" y="640" dominantBaseline="middle" transform="rotate(-90 386 640)">WALLER ST</text>
          <text x="786" y="160" dominantBaseline="middle" transform="rotate(-90 786 160)">LYDIA ST</text>
        </g>

        <g fontFamily="var(--font-sans)" fontWeight="800" textAnchor="middle" dominantBaseline="central">
          <circle cx="250" cy="420" r="44" fill="#1e0e16" stroke="#fff1dc" strokeWidth="6" />
          <text x="250" y="422" fontSize="50" fill="#fff1dc">P</text>
          <rect x="546" y="250" width="124" height="60" rx="30" fill="#0b5d3b" stroke="#fff1dc" strokeWidth="6" />
          <text x="608" y="281" fontSize="30" fill="#fff1dc">BUS</text>
        </g>

        <g className="animate-[bob_2.4s_ease-in-out_infinite] motion-reduce:animate-none">
          <path d="M370 260 L346 214 H394 Z" fill="#1e0e16" />
          <rect x="226" y="132" width="288" height="96" rx="48" fill="#ff4fa0" stroke="#fff1dc" strokeWidth="10" />
          <text
            x="370"
            y="182"
            textAnchor="middle"
            dominantBaseline="central"
            fontFamily="var(--font-display)"
            fontSize="52"
            fill="#0b5d3b"
            stroke="#fff1dc"
            strokeWidth="8"
            paintOrder="stroke"
          >
            {siteName}
          </text>
        </g>
      </svg>
    </figure>
  );
}

export default function VisitClient() {
  const { data } = useSiteData();
  const siteConfig = data.brand;
  const visitPage = data.visitPage;
  const titleLetters = visitPage.heroTitle.split('');

  return (
    <>
      {/* Visit Hero */}
      <section className="relative overflow-x-clip px-4 pt-32 pb-16 m:px-8 m:pt-40 m:pb-24 bg-verde text-masa">
        <h1 className="sticker-type relative z-10 text-[clamp(3.25rem,17.5vw,17rem)] whitespace-nowrap leading-[0.85] [--stroke:0.05em] text-maiz [--stroke-color:var(--color-tinta)]">
          <span className="sr-only">{visitPage.heroTitle}</span>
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
          <address className="not-italic">
            {siteConfig.address.street}
            <br />
            {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.postalCode}
          </address>
        </div>

        {/* Desktop Polaroid + Open Sticker */}
        <div
          className="absolute top-32 right-[6%] hidden w-[min(24vw,22rem)] m:block"
          style={{ transform: 'rotate(-4deg)' }}
        >
          <figure className="relative animate-enter [--enter-delay:0.45s] [--enter-duration:0.8s] [--enter-ease:var(--ease-pop)] [--enter-scale:0.85] [--enter-y:80px] rounded-md bg-masa p-3 pb-12 text-tinta shadow-[0_24px_40px_-18px_rgb(30_14_22/0.6)]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
              <Image
                src={visitPage.heroPhoto}
                alt=""
                fill
                sizes="(min-width: 810px) 22rem, 1px"
                className="object-cover"
              />
            </div>
            <figcaption className="absolute inset-x-0 bottom-3 text-center font-display text-[1.3rem]">
              {visitPage.heroCaption}
            </figcaption>
          </figure>
          <OpenSticker className="absolute -top-10 -left-16 [animation-delay:0.9s]" />
        </div>

        {/* Action Buttons */}
        <div className="relative z-10 mt-8 flex flex-wrap gap-4 animate-enter [--enter-delay:0.65s] [--enter-y:24px]">
          <a
            href={siteConfig.googleMapsUrl}
            target="_blank"
            rel="noreferrer"
            style={{ '--r': '-3deg' } as React.CSSProperties}
            className="sticker label inline-flex h-14 items-center rounded-full px-7 text-body transition-transform duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_translateY(-3px)_scale(1.05)] active:scale-95 bg-maiz text-tinta"
          >
            {visitPage.directionsBtnText}
          </a>
          <a
            href={`tel:${siteConfig.phone}`}
            style={{ '--r': '3deg' } as React.CSSProperties}
            className="sticker label inline-flex h-14 items-center rounded-full px-7 text-body transition-transform duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_translateY(-3px)_scale(1.05)] active:scale-95 bg-masa text-tinta"
          >
            Call {siteConfig.phoneDisplay}
          </a>
        </div>

        {/* Mobile Open Sticker */}
        <OpenSticker className="relative z-10 mt-8 [animation-delay:0.9s] m:hidden" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] z-20 h-[max(14vw,80px)] text-verde"
        >
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="size-full" fill="currentColor">
            <path d="M0 0L0.0 101.7L30.0 103.7L60.0 105.8L90.0 107.8L120.0 109.9L150.0 112.1L180.0 114.6L210.0 117.3L240.0 120.3L270.0 123.6L300.0 127.1L330.0 130.9L360.0 135.0L390.0 139.1L420.0 143.2L450.0 147.3L480.0 151.1L510.0 154.6L540.0 157.6L570.0 160.1L600.0 161.8L630.0 162.8L660.0 162.8L690.0 161.9L720.0 159.9L750.0 157.0L780.0 153.0L810.0 148.1L840.0 142.2L870.0 135.6L900.0 128.3L930.0 120.5L960.0 112.4L990.0 104.0L1020.0 95.6L1050.0 87.4L1080.0 79.5L1110.0 72.2L1140.0 65.5L1170.0 59.5L1200.0 54.5L1230.0 50.4L1260.0 47.3L1290.0 45.3L1320.0 44.2L1350.0 44.2L1380.0 45.1L1410.0 46.9L1440.0 49.4L1440 0Z" />
          </svg>
        </div>
      </section>

      {/* Finding Us Section */}
      <section aria-labelledby="find-title" className="relative overflow-x-clip bg-masa px-4 pt-[max(18vw,110px)] pb-24 m:px-8 m:pb-32">
        <div className="mx-auto max-w-[76rem]">
          <div>
            <h2 id="find-title" className="sticker-type text-h2 text-verde [--stroke:0.05em]">
              {visitPage.findTitle}
            </h2>
          </div>

          <div className="mt-12 grid gap-12 l:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] l:items-start l:gap-14">
            <Parallax y={[30, -30]} rotate={[-2, 1]} className="l:sticky l:top-24">
              <VisitMapSvg siteName={siteConfig.name} />
            </Parallax>

            <ul className="flex flex-col">
              {/* Item 1 */}
              <li className="flex gap-5 border-b-[3px] border-dashed border-tinta/20 py-6 first:pt-0 last:border-b-0">
                <svg viewBox="0 0 40 40" aria-hidden="true" className="size-14 shrink-0">
                  <circle cx="20" cy="20" r="18" fill="#ff4fa0" stroke="#1e0e16" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                  <g fill="none" stroke="#fff1dc" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
                    <rect x="12" y="9" width="12" height="22" rx="1.5" fill="#fff1dc" stroke="#1e0e16" />
                    <circle cx="21" cy="21" r="1.4" fill="#1e0e16" stroke="none" />
                    <path d="M26 15l5 5-5 5" stroke="#1e0e16" />
                  </g>
                </svg>
                <div>
                  <h3 className="font-display text-[1.6rem] leading-tight">{visitPage.visitInfos[0]?.title}</h3>
                  <p className="mt-1 max-w-[38ch] text-lead font-medium">
                    {visitPage.visitInfos[0]?.desc}
                  </p>
                </div>
              </li>

              {/* Item 2 */}
              <li className="flex gap-5 border-b-[3px] border-dashed border-tinta/20 py-6 first:pt-0 last:border-b-0">
                <svg viewBox="0 0 40 40" aria-hidden="true" className="size-14 shrink-0">
                  <circle cx="20" cy="20" r="18" fill="#1e0e16" stroke="#1e0e16" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                  <text x="20" y="21" textAnchor="middle" dominantBaseline="central" fontFamily="var(--font-sans)" fontWeight="800" fontSize="22" fill="#fff1dc">P</text>
                </svg>
                <div>
                  <h3 className="font-display text-[1.6rem] leading-tight">{visitPage.visitInfos[1]?.title}</h3>
                  <p className="mt-1 max-w-[38ch] text-lead font-medium">
                    {visitPage.visitInfos[1]?.desc}
                  </p>
                </div>
              </li>

              {/* Item 3 */}
              <li className="flex gap-5 border-b-[3px] border-dashed border-tinta/20 py-6 first:pt-0 last:border-b-0">
                <svg viewBox="0 0 40 40" aria-hidden="true" className="size-14 shrink-0">
                  <circle cx="20" cy="20" r="18" fill="#0b5d3b" stroke="#1e0e16" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                  <g stroke="#1e0e16" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
                    <rect x="11" y="10" width="18" height="18" rx="3" fill="#ffc72c" />
                    <path d="M11 19h18" />
                    <circle cx="15" cy="30" r="2" fill="#1e0e16" />
                    <circle cx="25" cy="30" r="2" fill="#1e0e16" />
                  </g>
                </svg>
                <div>
                  <h3 className="font-display text-[1.6rem] leading-tight">{visitPage.visitInfos[2]?.title}</h3>
                  <p className="mt-1 max-w-[38ch] text-lead font-medium">
                    {visitPage.visitInfos[2]?.desc}
                  </p>
                </div>
              </li>

              {/* Item 4 */}
              <li className="flex gap-5 border-b-[3px] border-dashed border-tinta/20 py-6 first:pt-0 last:border-b-0">
                <svg viewBox="0 0 40 40" aria-hidden="true" className="size-14 shrink-0">
                  <circle cx="20" cy="20" r="18" fill="#fff1dc" stroke="#1e0e16" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                  <g fill="none" stroke="#1e0e16" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
                    <circle cx="19" cy="10" r="2.4" fill="#1e0e16" />
                    <path d="M19 14v8h7l3 6" />
                    <path d="M15 19a7 7 0 1 0 9 9" />
                  </g>
                </svg>
                <div>
                  <h3 className="font-display text-[1.6rem] leading-tight">{visitPage.visitInfos[3]?.title}</h3>
                  <p className="mt-1 max-w-[38ch] text-lead font-medium">
                    {visitPage.visitInfos[3]?.desc}
                  </p>
                </div>
              </li>

              {/* Item 5 */}
              <li className="flex gap-5 border-b-[3px] border-dashed border-tinta/20 py-6 first:pt-0 last:border-b-0">
                <svg viewBox="0 0 40 40" aria-hidden="true" className="size-14 shrink-0">
                  <circle cx="20" cy="20" r="18" fill="#d1321a" stroke="#1e0e16" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                  <g stroke="#1e0e16" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
                    <circle cx="14" cy="15" r="3.5" fill="#fff1dc" />
                    <circle cx="26" cy="15" r="3.5" fill="#fff1dc" />
                    <path d="M8 29c0-5 3-8 6-8s6 3 6 8M20 29c0-5 3-8 6-8s6 3 6 8" fill="#fff1dc" />
                  </g>
                </svg>
                <div>
                  <h3 className="font-display text-[1.6rem] leading-tight">{visitPage.visitInfos[4]?.title}</h3>
                  <p className="mt-1 max-w-[38ch] text-lead font-medium">
                    {visitPage.visitInfos[4]?.desc}
                  </p>
                  <Link
                    href={visitPage.visitInfos[4]?.ctaHref || '/catering'}
                    className="label inline-block py-2 text-body underline decoration-[3px] underline-offset-4"
                  >
                    {visitPage.visitInfos[4]?.ctaLabel || 'Catering'}
                  </Link>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] z-20 h-[max(14vw,80px)] text-masa"
        >
          <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="size-full" fill="currentColor">
            <path d="M0 0L0.0 157.2L30.0 160.2L60.0 162.5L90.0 164.0L120.0 164.6L150.0 164.2L180.0 162.8L210.0 160.4L240.0 156.9L270.0 152.4L300.0 147.0L330.0 140.7L360.0 133.7L390.0 126.1L420.0 118.1L450.0 109.8L480.0 101.4L510.0 93.1L540.0 85.1L570.0 77.5L600.0 70.5L630.0 64.2L660.0 58.7L690.0 54.2L720.0 50.6L750.0 48.0L780.0 46.5L810.0 45.9L840.0 46.2L870.0 47.4L900.0 49.4L930.0 52.0L960.0 55.1L990.0 58.6L1020.0 62.4L1050.0 66.3L1080.0 70.3L1110.0 74.2L1140.0 78.0L1170.0 81.5L1200.0 84.8L1230.0 87.8L1260.0 90.6L1290.0 93.1L1320.0 95.4L1350.0 97.5L1380.0 99.5L1410.0 101.5L1440.0 103.5L1440 0Z" />
          </svg>
        </div>
      </section>

      {/* When It's Busy Section */}
      <section aria-labelledby="busy-title" className="relative overflow-x-clip bg-maiz px-4 pt-[max(18vw,110px)] pb-24 m:px-8 m:pb-32">
        <div className="mx-auto max-w-[76rem]">
          <div className="flex flex-col gap-5 l:flex-row l:items-end l:justify-between l:gap-16">
            <h2 id="busy-title" className="sticker-type text-h2 text-rosa [--stroke-color:var(--color-tinta)] [--stroke:0.05em]">
              {visitPage.busyTitle}
            </h2>
            <div className="max-w-[36ch] l:text-right">
              <p className="text-lead font-semibold">
                {visitPage.busyIntro}
              </p>
              <p className="label mt-4 text-small">
                {siteConfig.hoursSummary}. Last orders 30 minutes before close.
              </p>
            </div>
          </div>

          <div className="mt-12">
            <BusyChart />
          </div>
        </div>
      </section>
    </>
  );
}
