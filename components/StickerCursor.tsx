'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';

export function StickerCursor() {
  const [cursorText, setCursorText] = useState<string | null>(null);
  const [hasPointer, setHasPointer] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const springX = useSpring(mouseX, { stiffness: 500, damping: 35, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 500, damping: 35, mass: 0.6 });

  useEffect(() => {
    const isFinePointer = window.matchMedia(
      '(pointer: fine) and (prefers-reduced-motion: no-preference)'
    ).matches;
    setHasPointer(isFinePointer);
    if (!isFinePointer) return;

    const handlePointerMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const target = (e.target as HTMLElement)?.closest('[data-cursor]');
      setCursorText(target ? (target as HTMLElement).dataset.cursor ?? null : null);
    };

    const handlePointerLeave = () => setCursorText(null);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [mouseX, mouseY]);

  if (!hasPointer) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed top-0 left-0 z-[70]"
    >
      <AnimatePresence>
        {cursorText && (
          <motion.span
            key={cursorText}
            className="sticker label absolute top-4 left-4 block rounded-full bg-maiz px-4 py-1.5 text-body whitespace-nowrap text-tinta shadow-md"
            initial={{ scale: 0, rotate: -30 }}
            animate={{ scale: 1, rotate: -8 }}
            exit={{ scale: 0, rotate: 20, transition: { duration: 0.15 } }}
            transition={{ type: 'spring', bounce: 0.55, duration: 0.45 }}
          >
            {cursorText}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
