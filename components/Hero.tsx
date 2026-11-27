'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useSiteData } from '@/components/SiteDataProvider';

export function Hero() {
  const { data } = useSiteData();
  const siteConfig = data.brand;
  const home = data.home;
  const letters = siteConfig.name.split('');
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const plateScale = useTransform(scrollYProgress, [0, 1], [1, 1.45]);
  const plateY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const plateRotate = useTransform(scrollYProgress, [0, 1], [-4, 18]);
  const plateFilter = useTransform(scrollYProgress, [0, 0.3], [
    'drop-shadow(0 30px 40px rgb(30 14 22 / 0.35))',
    'drop-shadow(0 30px 40px rgb(30 14 22 / 0))',
  ]);

  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const lime1Y = useTransform(scrollYProgress, [0, 1], ['0%', '-140%']);
  const lime1Rotate = useTransform(scrollYProgress, [0, 1], [-20, 70]);

  const lime2Y = useTransform(scrollYProgress, [0, 1], ['0%', '-90%']);
  const lime2Rotate = useTransform(scrollYProgress, [0, 1], [10, -60]);

  const badge1Y = useTransform(scrollYProgress, [0, 1], [0, -260]);
  const badge1Rotate = useTransform(scrollYProgress, [0, 1], [0, -14]);

  const badge2Y = useTransform(scrollYProgress, [0, 1], [0, -420]);
  const badge2Rotate = useTransform(scrollYProgress, [0, 1], [0, 30]);

  const textLeftY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textRightY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      ref={containerRef}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-rosa pt-24 m:min-h-[max(100svh,760px)] m:pt-28"
    >
      {/* Hero Title */}
      <motion.h1
        id="hero-title"
        style={{ y: titleY }}
        className="relative z-10 text-center select-none"
      >
        <span className="sr-only">
          {siteConfig.name}, a taqueria in {siteConfig.address.city}
        </span>
        <span
          aria-hidden="true"
          className="sticker-type block text-mega whitespace-nowrap text-verde [--stroke:0.055em]"
        >
          {letters.map((letter, i) => (
            <span
              key={i}
              className="inline-block animate-drop"
              style={{
                animationDelay: `${0.1 + 0.07 * i}s`,
                '--drop-rotate': `${i % 2 ? 10 : -10}deg`,
              } as React.CSSProperties}
            >
              {letter}
            </span>
          ))}
        </span>
      </motion.h1>

      {/* Floating Center Plate */}
      <div className="pointer-events-none absolute inset-x-0 top-[30%] z-20 mx-auto w-[min(84vw,24rem,38svh)] m:top-[30%] m:w-[min(34vw,30rem,52svh)] tp:top-[28%] tp:w-[62vw]">
        <motion.div
          style={{
            scale: plateScale,
            y: plateY,
            rotate: plateRotate,
            filter: plateFilter,
          }}
        >
          <div className="animate-enter [--enter-delay:0.55s] [--enter-duration:0.8s] [--enter-ease:var(--ease-pop)] [--enter-scale:1.35] [--enter-y:-60px]">
            <Image
              src={home.heroPlateImage}
              alt="Signature tacos on an enamel plate"
              priority
              width={900}
              height={900}
              sizes="(min-width: 810px) 30rem, 84vw"
              className="h-auto w-full"
            />
          </div>
        </motion.div>
      </div>

      {/* Floating Lime 1 (Right) */}
      <motion.div
        aria-hidden="true"
        style={{ y: lime1Y, rotate: lime1Rotate }}
        className="pointer-events-none absolute top-[58%] -right-12 z-30 w-32 m:top-[44%] m:-right-6 m:w-52"
      >
        <div className="animate-toss [--toss-r:140deg] [--toss-x:160%] [--toss-y:-70%] [animation-delay:0.75s]">
          <Image
            src={home.heroLime1Image}
            alt=""
            width={400}
            height={400}
            sizes="15rem"
            className="h-auto w-full drop-shadow-[0_20px_25px_rgb(30_14_22/0.3)]"
          />
        </div>
      </motion.div>

      {/* Floating Lime 2 (Left) */}
      <motion.div
        aria-hidden="true"
        style={{ y: lime2Y, rotate: lime2Rotate }}
        className="pointer-events-none absolute bottom-[40%] -left-10 z-30 w-24 m:top-[40%] m:bottom-auto m:-left-4 m:w-40"
      >
        <div className="animate-toss [--toss-r:-140deg] [--toss-x:-160%] [--toss-y:-50%] [animation-delay:0.85s]">
          <Image
            src={home.heroLime2Image}
            alt=""
            width={400}
            height={400}
            sizes="11rem"
            className="h-auto w-full -scale-x-100 drop-shadow-[0_20px_25px_rgb(30_14_22/0.3)]"
          />
        </div>
      </motion.div>

      {/* Badge 1: Tortillas pressed to order */}
      <motion.div
        style={{ y: badge1Y, rotate: badge1Rotate }}
        className="absolute top-[31%] left-[6%] z-30 m:top-[36%] m:left-[18%] tp:top-[26%] tp:left-[8%]"
      >
        <p
          style={{ '--r': '-9deg', animationDelay: '1.1s' } as React.CSSProperties}
          className="sticker label animate-slap rounded-full bg-maiz px-4 py-2 text-small text-tinta m:text-lead"
        >
          {home.heroBadge1}
        </p>
      </motion.div>

      {/* Badge 2: Open till 2am */}
      <motion.div
        style={{ y: badge2Y, rotate: badge2Rotate }}
        className="absolute right-[5%] bottom-[30%] z-30 m:right-[20%] m:bottom-[16%] tp:bottom-[24%] tp:right-[8%]"
      >
        <p
          style={{ '--r': '8deg', animationDelay: '1.3s' } as React.CSSProperties}
          className="sticker grid size-28 animate-slap place-items-center rounded-full bg-chile text-center font-display text-[1.05rem] leading-[1.05] text-masa m:size-36 m:text-[1.35rem]"
        >
          {home.heroBadge2Line1}
          <br />
          {home.heroBadge2Line2}
          <br />
          {home.heroBadge2Line3}
        </p>
      </motion.div>

      {/* Bottom bar */}
      <div className="relative z-30 mt-auto flex flex-col gap-6 px-4 pb-6 m:flex-row m:items-end m:justify-between m:px-8 m:pb-8">
        <motion.div style={{ y: textLeftY }}>
          <p className="max-w-[24ch] animate-enter text-lead font-semibold [--enter-delay:0.9s] [--enter-y:16px] m:max-w-[32ch]">
            {home.heroLead}
          </p>
        </motion.div>

        <motion.div style={{ y: textRightY }}>
          <div className="flex animate-enter items-center gap-4 [--enter-delay:1s] [--enter-y:16px]">
            <p className="label hidden text-right text-small leading-tight l:block">
              {siteConfig.address.street}
              <br />
              {siteConfig.address.city} • By {siteConfig.founder}
            </p>
            <Link
              href="/menu"
              style={{ '--r': '2deg' } as React.CSSProperties}
              className="sticker label inline-flex h-14 items-center rounded-full bg-maiz px-7 text-body text-tinta transition-transform duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_translateY(-3px)_scale(1.05)] active:scale-95"
            >
              {home.heroCtaText}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
