'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollFix() {
  const pathname = usePathname();

  useEffect(() => {
    // Reset any frozen overflow styles on route change
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';

    // If navigating to a page without a hash, reset scroll to top
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname]);

  return null;
}
