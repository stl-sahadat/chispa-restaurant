'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useSiteData } from '@/components/SiteDataProvider';

function MarqueeBand({
  items,
  duration,
  reverse = false,
  className,
}: {
  items: { word: string; photo: string }[];
  duration: string;
  reverse?: boolean;
  className: string;
}) {
  const repeated = [...items, ...items, ...items];

  const renderGroup = (hidden: boolean) => (
    <div aria-hidden={hidden} className="flex items-center">
      {repeated.map((item, index) => (
        <span key={index} className="flex items-center">
          <span className="px-4 font-display text-[2.75rem] leading-none whitespace-nowrap m:px-6 m:text-[5rem]">
            {item.word}
          </span>
          <span className="relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-full border-[3px] border-current bg-masa m:size-20">
            <Image
              src={item.photo}
              alt=""
              fill
              sizes="80px"
              className="object-cover"
            />
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={className}>
      <div
        className={`flex w-max animate-marquee items-center motion-reduce:animate-none ${
          reverse ? '[animation-direction:reverse]' : ''
        }`}
        style={{ '--marquee-duration': duration } as React.CSSProperties}
      >
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
}

export function OnTheMenu() {
  const { data } = useSiteData();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const topX = useTransform(scrollYProgress, [0, 1], ['4%', '-4%']);
  const bottomX = useTransform(scrollYProgress, [0, 1], ['-10%', '-2%']);

  return (
    <section
      ref={sectionRef}
      aria-label="On the menu"
      className="relative overflow-x-clip py-14 m:py-24 bg-maiz"
    >
      {/* Top Rosa Half Transition with Wave */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[calc(50%-max(4.5vw,28px))] bg-rosa"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] z-20 h-[max(9vw,56px)] text-rosa"
        >
          <svg
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
            className="size-full"
            fill="currentColor"
          >
            <path d="M0 0L0.0 47.1L30.0 52.2L60.0 57.9L90.0 64.2L120.0 70.9L150.0 77.7L180.0 84.7L210.0 91.6L240.0 98.2L270.0 104.5L300.0 110.4L330.0 115.7L360.0 120.4L390.0 124.5L420.0 127.9L450.0 130.7L480.0 133.0L510.0 134.7L540.0 136.0L570.0 136.9L600.0 137.5L630.0 137.9L660.0 138.1L690.0 138.4L720.0 138.7L750.0 139.0L780.0 139.4L810.0 140.0L840.0 140.7L870.0 141.5L900.0 142.3L930.0 143.1L960.0 143.8L990.0 144.3L1020.0 144.6L1050.0 144.4L1080.0 143.8L1110.0 142.6L1140.0 140.8L1170.0 138.4L1200.0 135.1L1230.0 131.2L1260.0 126.5L1290.0 121.1L1320.0 115.0L1350.0 108.4L1380.0 101.4L1410.0 94.0L1440.0 86.5L1440 0Z" />
          </svg>
        </div>
      </div>

      {/* Top Green Marquee Strip */}
      <motion.div style={{ x: topX }} className="relative z-30">
        <MarqueeBand
          items={data.home.onTheMenuTop}
          duration="38s"
          className="sticker w-[130%] -translate-x-[12%] overflow-hidden py-3 m:py-4 -rotate-[4deg] bg-verde text-masa"
        />
      </motion.div>

      {/* Bottom Pink Marquee Strip */}
      <motion.div style={{ x: bottomX }} className="relative z-20 -mt-6 m:-mt-10">
        <MarqueeBand
          items={data.home.onTheMenuBottom}
          duration="44s"
          reverse
          className="sticker w-[130%] -translate-x-[12%] overflow-hidden py-3 m:py-4 rotate-[3deg] bg-rosa text-tinta"
        />
      </motion.div>
    </section>
  );
}
