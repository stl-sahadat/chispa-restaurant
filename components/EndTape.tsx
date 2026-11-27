'use client';

import React from 'react';
import Image from 'next/image';
import { useSiteData } from '@/components/SiteDataProvider';
import clsx from 'clsx';

interface EndTapeProps {
  className?: string;
  tone?: 'masa' | 'chile' | 'maiz';
}

export function EndTape({ className, tone = 'masa' }: EndTapeProps) {
  const { data } = useSiteData();
  const baseItems = data.home.endTapeItems.length > 0 ? data.home.endTapeItems : [];
  const repeated = [...baseItems, ...baseItems];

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
    <div className={clsx('relative z-30 h-0 overflow-x-clip', className)}>
      <div className="absolute inset-x-0 top-0 -translate-y-1/2" style={{ transform: 'translateX(6%)' }}>
        <div
          className={clsx(
            'sticker w-[130%] -translate-x-[12%] overflow-hidden py-3 m:py-4 -rotate-3',
            tone === 'chile'
              ? 'bg-chile text-masa'
              : tone === 'maiz'
              ? 'bg-maiz text-tinta'
              : 'bg-masa text-tinta'
          )}
        >
          <div
            className="flex w-max animate-marquee items-center motion-reduce:animate-none"
            style={{ '--marquee-duration': '34s' } as React.CSSProperties}
          >
            {renderGroup(false)}
            {renderGroup(true)}
          </div>
        </div>
      </div>
    </div>
  );
}
