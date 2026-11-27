'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSiteData } from '@/components/SiteDataProvider';

export function FooterWord() {
  const { data } = useSiteData();
  const siteName = data.brand.name;
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const letters = siteName.split('');

  return (
    <div
      ref={ref}
      data-word=""
      data-in={isInView ? '' : undefined}
      className="relative"
    >
      <p className="sticker-type -mb-[0.02em] text-center text-mega leading-none whitespace-nowrap text-verde [--stroke:0.05em]">
        <span className="sr-only">{siteName}</span>
        <span aria-hidden="true">
          {letters.map((letter, i) => (
            <span
              key={i}
              className="fw-letter inline-block animate-drop"
              style={{
                animationDelay: `${0.07 * i}s`,
                '--drop-rotate': `${i % 2 ? 10 : -10}deg`,
              } as React.CSSProperties}
            >
              {letter}
            </span>
          ))}
        </span>
      </p>
    </div>
  );
}

export function Footer() {
  const { data } = useSiteData();
  const siteConfig = data.brand;
  const openOrder = (e: React.MouseEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-order-modal'));
    }
  };

  return (
    <footer className="relative z-0 overflow-hidden bg-rosa text-tinta [@media(min-width:1200px)_and_(min-height:800px)]:sticky [@media(min-width:1200px)_and_(min-height:800px)]:bottom-0">
      {/* Background Floating Graphics (Basket & Lime) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden m:block">
        <div
          className="absolute top-[calc(2vw+6rem)] left-[3vw] w-[min(42vw,40rem)]"
          style={{ transform: 'translateY(120px) rotate(-12deg)' }}
        >
          <Image
            src={siteConfig.footerBasketImage}
            alt=""
            width={1000}
            height={571}
            className="h-auto w-full drop-shadow-[0_26px_30px_rgb(30_14_22/0.32)]"
            priority={false}
          />
        </div>
        <div
          className="absolute top-[calc(2vw+5rem)] left-[44vw] w-[min(8vw,8rem)]"
          style={{ transform: 'translateY(200px) rotate(40deg)' }}
        >
          <Image
            src={siteConfig.footerLimeImage}
            alt=""
            width={640}
            height={575}
            className="h-auto w-full drop-shadow-[0_16px_20px_rgb(30_14_22/0.3)]"
            priority={false}
          />
        </div>
      </div>

      {/* Taped Restaurant Receipt Ticket */}
      <div className="relative z-20 px-4 pt-28 m:px-8 m:pt-[calc(2vw+4.75rem)]">
        <div id="order" className="scroll-mt-32" />

        <div className="relative mx-auto w-full max-w-[26rem] -rotate-2 drop-shadow-[0_22px_26px_rgb(30_14_22/0.28)] m:mr-[12vw]">
          {/* Top Yellow Tape */}
          <span
            aria-hidden="true"
            className="absolute -top-4 left-1/2 z-10 h-8 w-32 -translate-x-1/2 rotate-3 bg-maiz/85 shadow-sm"
          />

          {/* Receipt Body */}
          <div className="bg-masa px-6 pt-7 pb-5">
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-display text-[2.2rem] leading-none text-verde">
                {siteConfig.name}
              </p>
              <p className="label text-small opacity-60">{siteConfig.ticketNumber}</p>
            </div>

            <address className="label mt-2 text-small not-italic font-semibold">
              {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.postalCode}
            </address>

            <p className="label mt-1 text-[0.8rem] font-bold text-tinta/70">
              {siteConfig.footerCuratorLine}
            </p>

            <hr className="my-4 border-0 border-t-[3px] border-dashed border-tinta/25" />

            <dl className="flex flex-col gap-1.5 text-body font-semibold">
              {siteConfig.hours.map((h, i) => (
                <div key={i} className="flex items-baseline gap-2">
                  <dt>{h.days}</dt>
                  <span
                    aria-hidden="true"
                    className="flex-1 border-b-[3px] border-dotted border-tinta/30"
                  />
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>

            <hr className="my-4 border-0 border-t-[3px] border-dashed border-tinta/25" />

            <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
              <nav aria-label="Footer" className="flex gap-5">
                <Link
                  href="/menu"
                  className="label -my-2.5 py-2.5 text-lead underline decoration-[3px] underline-offset-4 hover:text-verde"
                >
                  {siteConfig.navMenuLabel}
                </Link>
                <Link
                  href="/catering"
                  className="label -my-2.5 py-2.5 text-lead underline decoration-[3px] underline-offset-4 hover:text-verde"
                >
                  {siteConfig.navCateringLabel}
                </Link>
                <Link
                  href="/visit"
                  className="label -my-2.5 py-2.5 text-lead underline decoration-[3px] underline-offset-4 hover:text-verde"
                >
                  {siteConfig.navVisitLabel}
                </Link>
              </nav>
              <a
                href={`tel:${siteConfig.phone}`}
                className="-my-2.5 py-2.5 text-small font-semibold hover:text-verde"
              >
                {siteConfig.phoneDisplay}
              </a>
            </div>

            {/* Bottom Order Pickup Button */}
            <a
              href="#order"
              onClick={openOrder}
              style={{ '--r': '0deg' } as React.CSSProperties}
              className="sticker label inline-flex h-14 items-center rounded-full px-7 text-body transition-transform duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_translateY(-3px)_scale(1.05)] active:scale-95 bg-tinta text-masa mt-6 w-full justify-center cursor-pointer"
            >
              {siteConfig.orderButtonText}
            </a>

            <p className="mt-5 text-center font-display text-[1.35rem] text-chile">
              {siteConfig.footerGreeting}
            </p>
            <p className="label mt-1 text-center text-caption opacity-60">
              {siteConfig.footerCopyright}
            </p>
            <p className="label mt-0.5 text-center text-caption opacity-60">
              <Link href="/admin" className="underline underline-offset-2 hover:text-verde">
                Admin Studio
              </Link>
            </p>
          </div>

          {/* Sawtooth Receipt Cut Edge */}
          <span
            aria-hidden="true"
            className="block h-3 bg-[linear-gradient(135deg,var(--color-masa)_50%,transparent_50%),linear-gradient(225deg,var(--color-masa)_50%,transparent_50%)] bg-size-[14px_14px] bg-repeat-x"
          />
        </div>
      </div>

      {/* Giant Bottom Drop Word */}
      <div className="relative z-10 mt-10 m:-mt-[7vw]">
        <FooterWord />
      </div>
    </footer>
  );
}
