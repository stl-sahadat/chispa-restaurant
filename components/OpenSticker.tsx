'use client';

import React, { useState, useEffect } from 'react';
import { siteConfig } from '@/data/site';
import { useSiteData } from '@/components/SiteDataProvider';
import clsx from 'clsx';

function parseMins(timeStr: string) {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + (m || 0);
}

function formatTime(timeStr: string) {
  const [h, m] = timeStr.split(':').map(Number);
  const h12 = h % 12 || 12;
  const minsPart = m ? `:${String(m).padStart(2, '0')}` : '';
  const ampm = h < 12 ? 'am' : 'pm';
  return `${h12}${minsPart}${ampm}`;
}

export function OpenSticker({ className }: { className?: string }) {
  const { data } = useSiteData();
  const hours = data.brand.hours;
  const [status, setStatus] = useState<{ isOpen: boolean; line: string } | null>(null);

  useEffect(() => {
    const calculateStatus = () => {
      try {
        const parts = new Intl.DateTimeFormat('en-US', {
          timeZone: siteConfig.timeZone,
          weekday: 'short',
          hour: 'numeric',
          minute: 'numeric',
          hourCycle: 'h23',
        }).formatToParts(new Date());

        const dayName = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
        const dayIdx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(dayName);
        const currentMins =
          60 * Number(parts.find((p) => p.type === 'hour')?.value ?? 0) +
          Number(parts.find((p) => p.type === 'minute')?.value ?? 0);

        const prevSchedule = hours.find((h) => h.on.includes((dayIdx + 6) % 7));
        if (
          prevSchedule &&
          parseMins(prevSchedule.closes) < parseMins(prevSchedule.opens) &&
          currentMins < parseMins(prevSchedule.closes)
        ) {
          return { isOpen: true, line: `Open now, until ${formatTime(prevSchedule.closes)}` };
        }

        const todaySchedule = hours.find((h) => h.on.includes(dayIdx));
        if (todaySchedule) {
          const openMins = parseMins(todaySchedule.opens);
          const closeMins = parseMins(todaySchedule.closes);

          if (
            currentMins >= openMins &&
            (closeMins < openMins || currentMins < closeMins)
          ) {
            return { isOpen: true, line: `Open now, until ${formatTime(todaySchedule.closes)}` };
          }
          if (currentMins < openMins) {
            return { isOpen: false, line: `Closed, opens ${formatTime(todaySchedule.opens)}` };
          }
        }

        for (let i = 1; i <= 7; i++) {
          const nextDayIdx = (dayIdx + i) % 7;
          const nextSched = hours.find((h) => h.on.includes(nextDayIdx));
          if (nextSched) {
            const nextDayName =
              i === 1
                ? 'tomorrow'
                : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][nextDayIdx];
            return {
              isOpen: false,
              line: `Closed, opens ${nextDayName} ${formatTime(nextSched.opens)}`,
            };
          }
        }
      } catch {}
      return { isOpen: true, line: 'Open daily from 11am' };
    };

    setStatus(calculateStatus());
    const interval = setInterval(() => setStatus(calculateStatus()), 60000);
    return () => clearInterval(interval);
  }, [hours]);

  return (
    <p
      role="status"
      style={{ '--r': '8deg' } as React.CSSProperties}
      className={clsx(
        'sticker grid size-34 animate-slap place-items-center rounded-full p-5 text-center font-display text-[0.95rem] leading-[1.1] m:size-44 m:p-4 m:text-[1.4rem] shadow-xl',
        status?.isOpen === false ? 'bg-tinta text-masa' : 'bg-maiz text-tinta',
        className
      )}
    >
      {status ? status.line : 'Open daily from 11am'}
    </p>
  );
}
