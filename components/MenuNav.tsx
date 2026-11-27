'use client';

import React, { useState, useEffect } from 'react';
import clsx from 'clsx';

export interface MenuNavProps {
  sections: { id: string; title: string }[];
  className?: string;
}

export function MenuNav({ sections, className }: MenuNavProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id || 'tacos');

  // Track scroll intersection to highlight current section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -60% 0px' }
    );

    for (const { id } of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sections]);

  // Handle direct hash navigation or external hash changes
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && sections.some((s) => s.id === hash)) {
        setActiveId(hash);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [sections]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setActiveId(id);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      history.pushState(null, '', `#${id}`);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Menu sections"
      className={clsx(
        'sticky top-0 z-30 w-full max-w-full overflow-hidden bg-masa/90 backdrop-blur-sm transition-[top] duration-500 ease-(--ease-pop) max-m:[html[data-peek]_&]:top-16 shadow-[0_6px_20px_-10px_rgb(30_14_22/0.15)]',
        className
      )}
    >
      <ul className="flex gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] m:justify-center m:gap-3 m:px-8 m:py-4">
        {sections.map((sec, idx) => {
          const isCurrent = sec.id === activeId;
          const tilt = isCurrent ? 0 : idx % 2 ? 3 : -3;

          return (
            <li key={sec.id} className="shrink-0">
              <a
                href={`#${sec.id}`}
                aria-current={isCurrent ? 'true' : undefined}
                onClick={(e) => handleLinkClick(e, sec.id)}
                style={{ '--r': `${tilt}deg` } as React.CSSProperties}
                className={clsx(
                  'label block rounded-full border-[3px] border-tinta px-5 py-2 text-body transition-[transform,background-color,color] duration-300 ease-(--ease-pop) [transform:rotate(var(--r))] hover:[transform:rotate(0deg)_scale(1.06)]',
                  isCurrent ? 'bg-tinta text-masa' : 'bg-masa text-tinta'
                )}
              >
                {sec.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
