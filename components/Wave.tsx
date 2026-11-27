'use client';

import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';

function calculateWave(t: number) {
  let path = 'M0 0';
  for (let i = 0; i <= 48; i++) {
    const r = (i / 48) * 1440;
    const s = 104 + 52 * Math.sin(r / 300 + t) + 16 * Math.sin(r / 150 - 1.6 * t + 1.3);
    path += `L${r.toFixed(1)} ${s.toFixed(1)}`;
  }
  return `${path}L1440 0Z`;
}

interface WaveProps {
  className?: string;
  seed?: number;
}

export function Wave({ className, seed = 0 }: WaveProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let animId = 0;
    let isIntersecting = false;

    const animate = (time: number) => {
      animId = 0;
      if (isIntersecting) {
        if (pathRef.current) {
          pathRef.current.setAttribute(
            'd',
            calculateWave(1.7 * seed + time / 2400 + window.scrollY / 420)
          );
        }
        animId = requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      isIntersecting = entry.isIntersecting;
      if (isIntersecting && !animId) {
        animId = requestAnimationFrame(animate);
      }
    });

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (animId) cancelAnimationFrame(animId);
    };
  }, [seed]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={clsx(
        'pointer-events-none absolute inset-x-0 top-[calc(100%-1px)] z-20 h-[max(14vw,80px)]',
        className
      )}
    >
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="size-full"
        fill="currentColor"
      >
        <path ref={pathRef} d={calculateWave(1.7 * seed)} />
      </svg>
    </div>
  );
}

export function WaveEdge({ seed = 0, className }: WaveProps) {
  return (
    <svg
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={clsx('block w-full', className)}
      fill="currentColor"
    >
      <path d={calculateWave(1.7 * seed)} />
    </svg>
  );
}
