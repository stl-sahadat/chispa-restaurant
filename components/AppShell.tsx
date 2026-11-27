'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { SiteDataProvider } from '@/components/SiteDataProvider';
import { SiteHeader } from '@/components/SiteHeader';
import { EndTape } from '@/components/EndTape';
import { Footer } from '@/components/Footer';
import { StickerCursor } from '@/components/StickerCursor';
import { CookieNotice } from '@/components/CookieNotice';
import { Loader } from '@/components/Loader';
import { PageTransition } from '@/components/PageTransition';
import { OrderModal } from '@/components/OrderModal';
import { ScrollFix } from '@/components/ScrollFix';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return (
      <SiteDataProvider>
        <div className="min-h-screen bg-[#fff8ee] text-tinta font-sans">{children}</div>
      </SiteDataProvider>
    );
  }

  return (
    <SiteDataProvider>
      <AnalyticsTracker />
      <ScrollFix />
      <Loader />
      <PageTransition />
      <StickerCursor />
      <CookieNotice />
      <OrderModal />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-9999 focus:rounded-full focus:bg-masa focus:px-5 focus:py-3 focus:text-tinta focus:text-small shadow-xl"
      >
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" className="relative z-10 bg-masa">
        {children}
      </main>

      <EndTape />
      <Footer />
    </SiteDataProvider>
  );
}
