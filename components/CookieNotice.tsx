'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STORAGE_KEY = 'chispa-cookie-consent';

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
    } catch {}

    const timer = window.setTimeout(() => setVisible(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {}
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Cookies"
          initial={{ y: 40, rotate: 6, opacity: 0 }}
          animate={{ y: 0, rotate: -2, opacity: 1 }}
          exit={{ y: 40, rotate: 4, opacity: 0 }}
          transition={{ type: 'spring', bounce: 0.45, duration: 0.6 }}
          className="sticker fixed right-4 bottom-4 z-70 flex max-w-[calc(100vw-2rem)] items-center gap-4 rounded-[1.25rem] bg-masa py-3 pr-3 pl-5 text-tinta m:right-6 m:bottom-6 m:max-w-[24rem]"
        >
          <p className="text-small font-semibold">
            We use cookies to keep the site running smoothly.
          </p>
          <button
            type="button"
            onClick={handleDismiss}
            className="label shrink-0 rounded-full bg-tinta px-5 py-2 text-small text-masa transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            Got it
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
