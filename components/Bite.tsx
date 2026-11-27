'use client';

import React, { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useSiteData } from '@/components/SiteDataProvider';

export function Bite() {
  const { data } = useSiteData();
  const home = data.home;
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: '0px 0px -20% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    if (isInView && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isInView]);

  const { scrollYProgress: enterProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const p = useTransform(enterProgress, [0, 1], [14, 0]);
  const g = useTransform(enterProgress, [0, 1], [48, 0]);
  const clipPath = useTransform(
    [p, g],
    ([pVal, gVal]) => `inset(${pVal}% ${Number(pVal) * 0.6}% round ${gVal}px)`
  );

  const textScale = useTransform(enterProgress, [0.4, 1], [0.6, 1]);
  const textRotate = useTransform(enterProgress, [0.4, 1], [-16, -6]);

  const { scrollYProgress: zoomProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });
  const videoScale = useTransform(zoomProgress, [0, 1], [1, 1.12]);

  const { scrollYProgress: totalProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const videoY = useTransform(totalProgress, [0, 1], ['-9%', '9%']);
  const textY = useTransform(totalProgress, [0, 1], ['30%', '-30%']);
  const badgeY = useTransform(totalProgress, [0, 1], [-90, 90]);
  const badgeRotate = useTransform(totalProgress, [0, 1], [14, -2]);
  const exitY = useTransform(totalProgress, [0.8, 1], ['0%', '30%']);

  return (
    <section
      ref={containerRef}
      data-cursor="Hungry yet?"
      aria-label="Guests eating tacos at Chispa"
      className="relative h-[200svh] bg-tinta"
    >
      <div className="sticky top-0 h-[100svh] min-h-[560px] overflow-hidden">
        <motion.div style={{ y: exitY }} className="absolute inset-0">
          <motion.div style={{ clipPath }} className="absolute inset-0">
            <motion.div
              style={{ y: videoY, scale: videoScale }}
              className="absolute -inset-y-[10%] inset-x-0"
            >
              <Image
                src={home.bitePosterImage}
                alt="Guests enjoying fresh tacos"
                fill
                sizes="100vw"
                className="object-cover"
              />
              <video
                ref={videoRef}
                className="absolute inset-0 size-full object-cover"
                src={home.biteVideoUrl}
                muted
                loop
                playsInline
                preload="none"
                aria-hidden="true"
              />
            </motion.div>
            <div className="absolute inset-0 bg-tinta/15" />
          </motion.div>

          {/* Centered big ¡Ñam! sticker text */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid place-items-center"
          >
            <motion.p
              style={{ scale: textScale, rotate: textRotate, y: textY }}
              className="sticker-type text-[clamp(5rem,21vw,19rem)] leading-none text-maiz [--stroke-color:var(--color-tinta)] [--stroke:0.04em]"
            >
              {home.biteWord}
            </motion.p>
          </div>

          {/* Bottom right sticker badge */}
          <motion.p
            style={{ y: badgeY, rotate: badgeRotate }}
            className="sticker label absolute right-4 bottom-6 rounded-full bg-masa px-5 py-2 text-small text-tinta m:right-10 m:bottom-14 m:text-body shadow-lg"
          >
            {home.biteBadge}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
