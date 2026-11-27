'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useSiteData } from '@/components/SiteDataProvider';
import { Parallax } from './Parallax';

const polaroidPositions = [
  { x: 1, y: 2, r: -8 },
  { x: 26, y: 8, r: 5 },
  { x: 51, y: 0, r: -4 },
  { x: 76, y: 6, r: 7 },
  { x: 12, y: 52, r: 6 },
  { x: 37, y: 58, r: -6 },
  { x: 62, y: 50, r: 4 },
  { x: 82, y: 56, r: -5 },
];

const parallaxYOffsets = [90, 40, 120, 60, 30, 100, 50, 80];

export function Wall() {
  const { data } = useSiteData();
  const wallSnaps = data.home.wallSnaps;
  const containerRef = useRef<HTMLDivElement>(null);
  const [canDrag, setCanDrag] = useState(false);
  const [zOrder, setZOrder] = useState<number[]>(() => wallSnaps.map((_, i) => i));

  useEffect(() => {
    setZOrder(wallSnaps.map((_, i) => i));
  }, [wallSnaps.length]);

  useEffect(() => {
    const checkCanDrag = () => {
      setCanDrag(window.matchMedia('(min-width: 810px) and (pointer: fine)').matches);
    };
    checkCanDrag();
    window.addEventListener('resize', checkCanDrag);
    return () => window.removeEventListener('resize', checkCanDrag);
  }, []);

  const bringToFront = (index: number) => {
    setZOrder((prev) => [...prev.filter((i) => i !== index), index]);
  };

  return (
    <section
      aria-labelledby="wall-title"
      className="relative overflow-x-clip bg-maiz px-4 pt-32 pb-28 m:px-8 m:pt-44 m:pb-44"
    >
      <div className="flex flex-col items-start justify-between gap-6 m:flex-row m:items-end">
        <Parallax x={['-6%', '4%']} rotate={[-4, 1]} wideX>
          <h2
            id="wall-title"
            className="sticker-type text-h2 text-rosa [--stroke-color:var(--color-tinta)] [--stroke:0.05em]"
          >
            {data.home.wallTitle}
          </h2>
        </Parallax>

        <Parallax y={[40, -40]}>
          <p className="max-w-[30ch] text-lead font-semibold">
            {data.home.wallSubtitle}{' '}
            {canDrag ? 'Go on, move them around.' : 'Tag us and you could be next.'}
          </p>
        </Parallax>
      </div>

      {/* Snapshots board */}
      <div
        ref={containerRef}
        className="relative mt-12 grid grid-cols-2 gap-x-5 min-[600px]:grid-cols-3 gap-y-8 max-m:px-1 m:mt-20 m:block m:h-[min(118vh,62rem)]"
      >
        {wallSnaps.map((snap, idx) => {
          const pos = polaroidPositions[idx % polaroidPositions.length];
          const yOffset = parallaxYOffsets[idx % parallaxYOffsets.length];
          const currentZ = zOrder.indexOf(idx) + 1;

          return (
            <Parallax
              key={snap.who}
              y={[yOffset, -yOffset]}
              style={{
                zIndex: currentZ,
                ['--x' as any]: `${pos.x}%`,
                ['--y' as any]: `${pos.y}%`,
              }}
              className="relative m:absolute m:top-(--y) m:left-(--x) m:w-[min(17vw,15.5rem)] tp:w-[18vw]"
            >
              <motion.figure
                data-cursor={canDrag ? 'Drag me' : undefined}
                drag={canDrag}
                dragConstraints={containerRef}
                dragElastic={0.15}
                dragMomentum={true}
                onPointerDown={() => bringToFront(idx)}
                initial={{ opacity: 0, y: 80, rotate: pos.r * 3 }}
                whileInView={{ opacity: 1, y: 0, rotate: pos.r }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
                whileHover={canDrag ? { scale: 1.05, rotate: 0 } : undefined}
                whileDrag={{ scale: 1.08, rotate: pos.r + 5 }}
                className="relative rounded-md bg-masa p-2.5 pb-4 shadow-[0_14px_30px_-14px_rgb(30_14_22/0.45)] select-none m:cursor-grab m:p-3 m:pb-5 m:active:cursor-grabbing"
              >
                <div className="relative aspect-square overflow-hidden rounded-sm">
                  <Image
                    src={snap.photo}
                    alt={snap.alt}
                    draggable={false}
                    fill
                    sizes="(min-width: 810px) 18vw, 45vw"
                    className="pointer-events-none object-cover"
                  />
                </div>
                <figcaption className="px-1 pt-3">
                  <p className="font-display text-[1rem] leading-tight m:text-[1.2rem]">
                    &ldquo;{snap.quote}&rdquo;
                  </p>
                  <p className="label mt-2 text-caption opacity-70">{snap.who}</p>
                </figcaption>
              </motion.figure>
            </Parallax>
          );
        })}
      </div>
    </section>
  );
}
