'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useSiteData } from '@/components/SiteDataProvider';
import clsx from 'clsx';

const tilts = [-4, 3, -2];

const u =
  'inline-flex animate-enter [--enter-duration:0.6s] [--enter-ease:var(--ease-pop)] [--enter-y:-70px]';

export function SiteHeader() {
  const { data } = useSiteData();
  const siteConfig = data.brand;
  const navItems = [
    { href: '/menu', label: siteConfig.navMenuLabel, tilt: tilts[0] },
    { href: '/catering', label: siteConfig.navCateringLabel, tilt: tilts[1] },
    { href: '/visit', label: siteConfig.navVisitLabel, tilt: tilts[2] },
  ];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [peek, setPeek] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let lastScroll = window.scrollY;
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll < 0.6 * window.innerHeight) {
        setPeek(false);
      } else if (currentScroll < lastScroll - 4) {
        setPeek(true);
      } else if (currentScroll > lastScroll + 4) {
        setPeek(false);
      }
      lastScroll = currentScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.toggleAttribute('data-peek', peek);
  }, [peek]);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? 'hidden' : '';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleOrderClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileOpen(false);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('open-order-modal'));
    }
  };

  const handleHomeClick = () => {
    try {
      sessionStorage.removeItem('chispa-loaded');
    } catch {}
  };

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-40">
        <div className="flex items-center justify-between gap-4 px-4 pt-4 m:px-8 m:pt-6">
          <span
            className={u}
            style={
              {
                animationDelay: '0.15s',
                '--enter-delay': '0.15s',
              } as React.CSSProperties
            }
          >
            <Link
              href="/"
              onClick={handleHomeClick}
              className="sticker-type text-[2.25rem] leading-none text-verde [--stroke:0.1em]"
              aria-label={`${siteConfig.name}, home`}
            >
              {siteConfig.name}
            </Link>
          </span>

          <nav aria-label="Main" className="hidden items-center gap-3 m:flex">
            {navItems.map((item, i) => {
              const isActive = pathname === item.href;
              return (
                <span
                  key={item.href}
                  className={u}
                  style={
                    {
                      animationDelay: `${0.3 + 0.08 * i}s`,
                      '--enter-delay': `${0.3 + 0.08 * i}s`,
                    } as React.CSSProperties
                  }
                >
                  <Link
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    style={{ '--r': `${item.tilt}deg` } as React.CSSProperties}
                    className="sticker label rounded-full bg-masa px-5 py-2 text-body text-tinta aria-[current=page]:bg-tinta aria-[current=page]:text-masa transition-transform duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_scale(1.08)]"
                  >
                    {item.label}
                  </Link>
                </span>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <span
              className={clsx(u, 'hidden m:inline-flex')}
              style={
                {
                  animationDelay: '0.55s',
                  '--enter-delay': '0.55s',
                } as React.CSSProperties
              }
            >
              <a
                href="#order"
                onClick={handleOrderClick}
                style={{ '--r': '-3deg' } as React.CSSProperties}
                className="sticker label inline-flex h-12 items-center rounded-full bg-tinta px-6 text-body text-masa transition-transform duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_translateY(-3px)_scale(1.05)] active:scale-95 cursor-pointer"
              >
                {siteConfig.orderButtonText}
              </a>
            </span>

            {/* Mobile menu button */}
            <span
              className={clsx(u, 'm:hidden')}
              style={
                {
                  animationDelay: '0.3s',
                  '--enter-delay': '0.3s',
                } as React.CSSProperties
              }
            >
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                className="sticker label h-12 rounded-full bg-masa px-5 text-body text-tinta m:hidden cursor-pointer"
              >
                Menu
              </button>
            </span>
          </div>
        </div>
      </header>

      {/* Floating peek header when scrolling up */}
      <div
        inert={!peek ? true : undefined}
        className={clsx(
          'fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between bg-masa/90 px-4 shadow-[0_10px_24px_-16px_rgb(30_14_22/0.5)] backdrop-blur-sm transition-transform duration-500 ease-(--ease-pop) m:hidden',
          peek ? 'translate-y-0' : '-translate-y-[110%]'
        )}
      >
        <Link
          href="/"
          onClick={handleHomeClick}
          className="sticker-type text-[1.8rem] leading-none text-verde [--stroke:0.1em]"
          aria-label={`${siteConfig.name}, home`}
        >
          {siteConfig.name}
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          className="label h-11 rounded-full bg-tinta px-5 text-body text-masa cursor-pointer"
        >
          Menu
        </button>
      </div>

      {/* Full-screen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-50 flex flex-col bg-verde px-4 pt-4 pb-8 text-masa"
            initial={{ clipPath: 'circle(0% at 90% 4%)' }}
            animate={{ clipPath: 'circle(150% at 90% 4%)' }}
            exit={{ clipPath: 'circle(0% at 90% 4%)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="sticker-type text-[2.25rem] leading-none text-rosa [--stroke-color:var(--color-verde)]">
                {siteConfig.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="sticker label h-12 rounded-full bg-masa px-5 text-body text-tinta cursor-pointer"
              >
                Close
              </button>
            </div>

            <nav className="my-auto flex flex-col items-center gap-6 py-8">
              <Link
                href="/"
                onClick={() => {
                  handleHomeClick();
                  setMobileOpen(false);
                }}
                style={{ '--r': '0deg' } as React.CSSProperties}
                className="sticker label rounded-full bg-masa px-8 py-3 font-display text-[2.5rem] leading-none text-tinta transition-transform duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_scale(1.08)]"
              >
                Home
              </Link>
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  style={{ '--r': `${item.tilt}deg` } as React.CSSProperties}
                  className="sticker label rounded-full bg-masa px-8 py-3 font-display text-[2.5rem] leading-none text-tinta transition-transform duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_scale(1.08)]"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="#order"
                onClick={handleOrderClick}
                style={{ '--r': '2deg' } as React.CSSProperties}
                className="sticker label mt-2 inline-flex h-14 items-center rounded-full bg-rosa px-8 text-[1.4rem] text-tinta transition-transform duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_scale(1.08)] cursor-pointer"
              >
                {siteConfig.orderButtonText}
              </a>
            </nav>

            <div className="mt-auto border-t border-masa/20 pt-4 text-center text-small text-masa/80">
              <p className="font-semibold">
                {siteConfig.address.street}, {siteConfig.address.city},{' '}
                {siteConfig.address.state}
              </p>
              <p className="mt-1 font-bold">{siteConfig.footerCuratorLine}</p>
              <p className="mt-0.5">{siteConfig.hoursSummary}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
