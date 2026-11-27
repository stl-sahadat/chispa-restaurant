'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { useSiteData } from '@/components/SiteDataProvider';
import clsx from 'clsx';

const easeCustom = [0.22, 1, 0.36, 1] as const;
const springCustom = { type: 'spring', bounce: 0.45, duration: 0.8 } as const;

export function Day() {
  const { data } = useSiteData();
  const dayStages = data.home.dayStages;
  const containerRef = useRef<HTMLElement>(null);
  const [stageIndex, setStageIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (val) => {
    const nextIdx = Math.min(dayStages.length - 1, Math.max(0, Math.floor(val * dayStages.length)));
    setStageIndex(nextIdx);
  });

  const currentStage = dayStages[stageIndex];
  const textY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const photoYDesktop = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const photoYMobile = useTransform(scrollYProgress, [0, 1], [0, 16]);
  const photoRotate = useTransform(scrollYProgress, [0, 1], [-3, 4]);

  return (
    <section ref={containerRef} aria-labelledby="day-title" className="relative h-[420vh]">
      <motion.div
        className="sticky top-0 flex h-[100svh] flex-col justify-center gap-6 overflow-x-clip px-4 m:overflow-hidden pt-16 pb-6 m:grid m:grid-cols-2 m:items-center m:gap-8 m:px-8 m:py-0 tp:flex tp:flex-col tp:items-stretch tp:justify-center tp:gap-10 tp:pt-20"
        animate={{ backgroundColor: currentStage.wall, color: currentStage.ink }}
        transition={{ duration: 0.6, ease: easeCustom }}
      >
        <h2 id="day-title" className="sr-only">
          A day at {data.brand.name}
        </h2>

        {/* Left Side: Time, Title, Story, Time Steps */}
        <motion.div style={{ y: textY }} className="relative z-10">
          <div className="relative h-[0.86em] text-[clamp(4.75rem,24vw,19rem)] leading-[0.86] m:text-[clamp(6.5rem,17vw,19rem)]">
            <AnimatePresence initial={false}>
              <motion.p
                key={currentStage.time}
                className="sticker-type absolute inset-x-0 top-0 whitespace-nowrap [--stroke-color:var(--color-tinta)] [--stroke:0.035em]"
                style={{ color: currentStage.timeColor }}
                initial={{ y: '-70%', rotate: -10, opacity: 0 }}
                animate={{ y: '0%', rotate: -3, opacity: 1, transition: springCustom }}
                exit={{ y: '60%', rotate: 8, opacity: 0, transition: { duration: 0.35, ease: easeCustom } }}
              >
                {currentStage.time}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="mt-4 grid m:mt-8">
            {dayStages.map((stage, idx) => {
              const state = idx === stageIndex ? 'in' : idx < stageIndex ? 'above' : 'below';
              return (
                <div
                  key={stage.time}
                  aria-hidden={idx !== stageIndex}
                  className={clsx('[grid-area:1/1]', idx !== stageIndex && 'pointer-events-none')}
                >
                  <div className="overflow-hidden pb-[0.12em]">
                    <motion.h3
                      className="font-display text-h3"
                      initial={false}
                      animate={state}
                      variants={{
                        in: { y: '0%', opacity: 1 },
                        above: { y: '-105%', opacity: 0 },
                        below: { y: '105%', opacity: 0 },
                      }}
                      transition={{ duration: 0.55, ease: easeCustom, delay: 0.12 * (state === 'in' ? 1 : 0) }}
                    >
                      {stage.title}
                    </motion.h3>
                  </div>
                  <div className="mt-3 overflow-hidden">
                    <motion.p
                      className="max-w-[34ch] text-lead font-medium"
                      initial={false}
                      animate={state}
                      variants={{
                        in: { y: '0%', opacity: 1 },
                        above: { y: '-60%', opacity: 0 },
                        below: { y: '60%', opacity: 0 },
                      }}
                      transition={{ duration: 0.6, ease: easeCustom, delay: 0.22 * (state === 'in' ? 1 : 0) }}
                    >
                      {stage.line}
                    </motion.p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Time Steps Indicator Pills */}
          <ol className="label mt-2 flex gap-2 text-small m:mt-10 m:text-body">
            {dayStages.map((stage, idx) => (
              <li
                key={stage.time}
                style={{ color: currentStage.ink, borderColor: currentStage.ink }}
                className={clsx(
                  'rounded-full border-[3px] px-3 py-1 transition-[opacity,background-color,color] duration-300 m:px-4 m:py-1.5',
                  idx === stageIndex ? 'opacity-100' : 'opacity-85'
                )}
                aria-current={idx === stageIndex ? 'step' : undefined}
              >
                <span
                  style={
                    idx === stageIndex
                      ? {
                          color: currentStage.wall,
                          backgroundColor: currentStage.ink,
                        }
                      : undefined
                  }
                  className={idx === stageIndex ? '-mx-3 -my-1 block rounded-full px-3 py-1 m:-mx-4 m:-my-1.5 m:px-4 m:py-1.5' : undefined}
                >
                  {stage.time}
                </span>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* Right Side: Photo stack */}
        <motion.div
          style={{ y: photoYDesktop, rotate: photoRotate }}
          className="relative aspect-[5/4] w-full max-h-[40svh] m:mt-0 m:aspect-square m:max-h-[78svh] tp:mx-auto tp:aspect-[5/4] tp:max-h-[44svh] tp:w-[86%]"
        >
          <AnimatePresence initial={false}>
            {currentStage.photos.map((photo, pIdx) => (
              <motion.figure
                key={`${currentStage.time}-${pIdx}`}
                data-cursor="Fresh!"
                className={clsx(
                  'sticker absolute overflow-hidden rounded-2xl bg-masa shadow-2xl',
                  pIdx === 0 ? 'top-[4%] left-[2%] w-[62%]' : 'right-[2%] bottom-[4%] w-[52%]'
                )}
                initial={{
                  x: '60%',
                  y: '40%',
                  rotate: pIdx ? 24 : -20,
                  scale: 1.25,
                  opacity: 0,
                }}
                animate={{
                  x: 0,
                  y: 0,
                  rotate: pIdx ? 5 : -6,
                  scale: 1,
                  opacity: 1,
                  transition: { ...springCustom, delay: 0.08 + 0.12 * pIdx },
                }}
                exit={{
                  x: '-70%',
                  y: '-50%',
                  rotate: pIdx ? -30 : -40,
                  opacity: 0,
                  transition: { duration: 0.45, ease: easeCustom },
                }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={600}
                  height={800}
                  sizes="(min-width: 810px) 32vw, 62vw"
                  className="aspect-[4/5] h-auto w-full object-cover"
                />
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
}
