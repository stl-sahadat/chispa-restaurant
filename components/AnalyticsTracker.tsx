'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { trackPageVisit } from '@/lib/crm';

export function AnalyticsTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return;
    if (lastTrackedRef.current === pathname) return;
    lastTrackedRef.current = pathname;
    trackPageVisit(pathname);
  }, [pathname]);

  return null;
}
