'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { busyData, siteConfig } from '@/data/site';
import clsx from 'clsx';

type DayKey = keyof typeof busyData;

const formatHour = (h: number) => {
  const norm = (h % 24 + 24) % 24;
  const h12 = norm % 12 || 12;
  const ampm = norm < 12 ? 'am' : 'pm';
  return `${h12}${ampm}`;
};

export function BusyChart() {
  const [selectedDay, setSelectedDay] = useState<DayKey>('weekdays');
  const [currentInfo, setCurrentInfo] = useState<{ day: DayKey; hourIndex: number } | null>(null);

  useEffect(() => {
    try {
      const parts = new Intl.DateTimeFormat('en-US', {
        timeZone: siteConfig.timeZone,
        weekday: 'short',
        hour: 'numeric',
        hour12: false,
      }).formatToParts(new Date());

      const weekdayVal = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
      const hourVal = Number(parts.find((p) => p.type === 'hour')?.value ?? 12) % 24;

      let dayType: DayKey = 'weekdays';
      if (weekdayVal === 'Fri' || weekdayVal === 'Sat') {
        dayType = 'weekend';
      } else if (weekdayVal === 'Sun') {
        dayType = 'sunday';
      }

      const hourIdx = hourVal >= 11 ? hourVal - 11 : -1;
      setCurrentInfo({ day: dayType, hourIndex: hourIdx });
      setSelectedDay(dayType);
    } catch {}
  }, []);

  const hoursList = busyData[selectedDay].hours;
  const isSelectedCurrentDay = currentInfo?.day === selectedDay;

  return (
    <div>
      {/* Day Selector Buttons */}
      <div role="radiogroup" aria-label="Day" className="flex flex-wrap gap-2">
        {(Object.keys(busyData) as DayKey[]).map((dayKey, idx) => {
          const isChecked = dayKey === selectedDay;
          const tilt = idx % 2 ? 2 : -2;

          return (
            <button
              key={dayKey}
              type="button"
              role="radio"
              aria-checked={isChecked}
              onClick={() => setSelectedDay(dayKey)}
              style={{ '--r': isChecked ? '0deg' : `${tilt}deg` } as React.CSSProperties}
              className={clsx(
                'label rounded-full border-[3px] border-tinta px-5 py-2 text-body transition-[transform,background-color,color] duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] cursor-pointer',
                isChecked
                  ? 'bg-tinta text-masa'
                  : 'bg-masa text-tinta hover:[transform:rotate(0deg)_scale(1.05)]'
              )}
            >
              {busyData[dayKey].label}
            </button>
          );
        })}
      </div>

      {/* Bar Chart Container */}
      <ol
        key={selectedDay}
        aria-label={`How busy it gets on ${busyData[selectedDay].label}`}
        className="mt-10 flex h-64 items-end gap-1.5 m:h-72 m:gap-2.5"
      >
        {hoursList.map((val, idx) => {
          const hour24 = (11 + idx) % 24;
          const isNow = isSelectedCurrentDay && idx === currentInfo?.hourIndex;
          const label = val >= 9 ? 'Packed' : val >= 6 ? 'Busy' : val >= 4 ? 'Steady' : 'Quiet';

          return (
            <li
              key={`${selectedDay}-${idx}`}
              className="relative flex h-full min-w-0 flex-1 flex-col justify-end"
            >
              <span className="sr-only">
                {formatHour(hour24)}: {label}
              </span>

              {isNow && (
                <span
                  className={clsx(
                    'sticker label relative z-10 mb-2 w-max -rotate-6 rounded-full bg-rosa px-2.5 py-1 text-caption whitespace-nowrap text-tinta',
                    idx >= hoursList.length - 2 ? 'ml-auto mr-0' : 'mx-auto'
                  )}
                >
                  Now
                </span>
              )}

              <motion.span
                aria-hidden="true"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  type: 'spring',
                  bounce: 0.35,
                  duration: 0.45,
                  delay: 0.015 * idx,
                }}
                style={{ height: `${9 * val}%` }}
                className={clsx(
                  'block origin-bottom rounded-t-xl border-[3px] border-tinta',
                  isNow
                    ? 'bg-rosa'
                    : val >= 9
                    ? 'bg-chile'
                    : val >= 6
                    ? 'bg-masa'
                    : 'bg-masa/45'
                )}
              />

              <span
                aria-hidden="true"
                className={clsx(
                  'label mt-2 text-center text-caption',
                  idx % 2 === 1 && 'max-m:invisible'
                )}
              >
                {formatHour(hour24)}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Legend */}
      <ul
        aria-hidden="true"
        className="label mt-6 flex flex-wrap gap-x-6 gap-y-2 text-small font-bold"
      >
        <li className="flex items-center gap-2">
          <span className="size-4 rounded-sm border-[3px] border-tinta bg-masa/45" />
          Quiet
        </li>
        <li className="flex items-center gap-2">
          <span className="size-4 rounded-sm border-[3px] border-tinta bg-masa" />
          Busy
        </li>
        <li className="flex items-center gap-2">
          <span className="size-4 rounded-sm border-[3px] border-tinta bg-chile" />
          Packed
        </li>
      </ul>
    </div>
  );
}
