'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Image from 'next/image';
import { WaveEdge } from '@/components/Wave';
import { useSiteData } from '@/components/SiteDataProvider';

function generateSquirtPath(startX: number, startY: number, screenW: number, screenH: number) {
  const count = Math.min(8, Math.max(5, Math.round(screenH / 150)));
  const step = screenH / count;
  const amp = 0.6 * step;
  const isTop = startY < screenH / 2;
  const getY = (idx: number) => step * ((isTop ? idx : count - 1 - idx) + 0.5);
  let side = startX < screenW / 2 ? screenW + 80 : -80;
  let d = `M${startX.toFixed(0)} ${startY.toFixed(0)}Q${((startX + side) / 2).toFixed(0)} ${(getY(0) + amp).toFixed(0)} ${side} ${getY(0).toFixed(0)}`;

  for (let i = 1; i < count; i++) {
    const yVal = getY(i);
    const nextSide = side > 0 ? -80 : screenW + 80;
    d += `Q${(screenW / 2).toFixed(0)} ${(yVal - 0.5 * step + amp).toFixed(0)} ${nextSide} ${yVal.toFixed(0)}`;
    side = nextSide;
  }
  return { d, width: 1.7 * step + 40 };
}

export function PageTransition() {
  const { data } = useSiteData();
  const router = useRouter();
  const pathname = usePathname();

  const svgRef = useRef<SVGSVGElement>(null);
  const chilePathRef = useRef<SVGPathElement>(null);
  const highlightPathRef = useRef<SVGPathElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const bottleContainerRef = useRef<HTMLDivElement>(null);
  const bottleRotatorRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<{ path: string; covered: boolean; fallback: number } | null>(null);

  const [active, setActive] = useState(false);

  const handleReveal = useCallback(() => {
    const state = stateRef.current;
    const curtain = curtainRef.current;
    if (state && curtain) {
      window.clearTimeout(state.fallback);
      window.scrollTo(0, 0);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const anim = curtain.animate(
            [
              { transform: 'translateY(0)' },
              { transform: 'translateY(calc(100% + max(10vw, 60px)))' },
            ],
            {
              duration: 620,
              easing: 'cubic-bezier(0.55, 0, 0.85, 0.35)',
              fill: 'forwards',
            }
          );
          anim.finished.then(() => {
            document.documentElement.removeAttribute('data-transition');
            anim.cancel();
            curtain.style.opacity = '0';
            stateRef.current = null;
            setActive(false);
          });
        })
      );
    }
  }, []);

  useEffect(() => {
    const state = stateRef.current;
    if (state?.covered && pathname === state.path) {
      handleReveal();
    }
  }, [pathname, handleReveal]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;

      const link = (e.target as Element)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download'))
        return;

      const url = new URL(link.href, window.location.href);
      if (
        url.origin !== window.location.origin ||
        url.pathname === window.location.pathname ||
        prefersReducedMotion.matches ||
        link.getAttribute('href')?.startsWith('#') ||
        stateRef.current
      ) {
        return;
      }

      e.preventDefault();

      let clientX = e.clientX;
      let clientY = e.clientY;
      if (e.detail === 0) {
        const rect = link.getBoundingClientRect();
        clientX = rect.left + rect.width / 2;
        clientY = rect.top + rect.height / 2;
      }

      const svg = svgRef.current;
      const chilePath = chilePathRef.current;
      const highlightPath = highlightPathRef.current;
      const curtain = curtainRef.current;
      const bottleContainer = bottleContainerRef.current;
      const bottleRotator = bottleRotatorRef.current;

      if (!svg || !chilePath || !highlightPath || !curtain || !bottleContainer || !bottleRotator) {
        router.push(url.pathname + url.search + url.hash);
        return;
      }

      const screenW = window.innerWidth;
      const screenH = window.innerHeight;
      const originX = clientX < screenW / 2 ? 0 : screenW;
      const originY = clientY < screenH / 2 ? 0 : screenH;
      const offset = 0.36 * Math.min(screenW, screenH);
      const bottleX = originX + (originX ? -offset : offset);
      const bottleY = originY + (originY ? -0.8 * offset : 0.8 * offset);
      const angle = (180 * Math.atan2(screenH / 2 - bottleY, screenW / 2 - bottleX)) / Math.PI - 90;
      const dist = 0.45 * Math.max(screenW, screenH);
      const startTransX = (originX ? 1 : -1) * dist;
      const startTransY = (originY ? 1 : -1) * dist;

      bottleContainer.getAnimations().forEach((a) => a.cancel());
      bottleContainer.style.left = `${bottleX}px`;
      bottleContainer.style.top = `${bottleY}px`;

      const { d, width } = generateSquirtPath(bottleX, bottleY, screenW, screenH);
      svg.setAttribute('viewBox', `0 0 ${screenW} ${screenH}`);
      chilePath.setAttribute('d', d);
      highlightPath.setAttribute('d', d);

      const totalLen = chilePath.getTotalLength();
      for (const p of [chilePath, highlightPath]) {
        p.style.strokeDasharray = `${totalLen}`;
        p.style.strokeDashoffset = `${totalLen}`;
      }

      svg.style.opacity = '1';
      curtain.style.opacity = '0';
      setActive(true);
      document.documentElement.setAttribute('data-transition', '');

      stateRef.current = {
        path: url.pathname,
        covered: false,
        fallback: window.setTimeout(handleReveal, 5000),
      };

      bottleContainer.animate(
        [
          { transform: `translate(${startTransX}px, ${startTransY}px) rotate(${angle + 25}deg)`, opacity: 1 },
          { transform: `translate(0, 0) rotate(${angle - 6}deg)`, opacity: 1, offset: 0.75 },
          { transform: `translate(0, 0) rotate(${angle}deg)`, opacity: 1 },
        ],
        { duration: 220, easing: 'cubic-bezier(0.2, 0.9, 0.3, 1)', fill: 'forwards' }
      );

      bottleRotator.animate(
        [
          { transform: 'scale(1, 1)' },
          { transform: 'scale(0.8, 1.04)' },
          { transform: 'scale(1, 1)' },
        ],
        { duration: 560 / 3, delay: 160, iterations: 3, easing: 'ease-in-out' }
      );

      const streamTiming: KeyframeAnimationOptions = {
        duration: 560,
        delay: 160,
        easing: 'cubic-bezier(0.45, 0, 0.25, 1)',
        fill: 'both',
      };

      chilePath.animate(
        [
          { strokeDashoffset: totalLen, strokeWidth: 34 },
          { strokeWidth: 60, offset: 0.4 },
          { strokeDashoffset: 0, strokeWidth: width },
        ],
        streamTiming
      );

      highlightPath.animate(
        [
          { strokeDashoffset: totalLen, strokeWidth: 8 },
          { strokeWidth: 14, offset: 0.4 },
          { strokeDashoffset: 0, strokeWidth: 0 },
        ],
        streamTiming
      );

      const curtainAnim = curtain.animate(
        [{ opacity: 0 }, { opacity: 0, offset: 0.75 }, { opacity: 1 }],
        { duration: 560, delay: 160, fill: 'both' }
      );

      window.setTimeout(() => {
        bottleContainer.animate(
          [
            { transform: `translate(0, 0) rotate(${angle}deg)` },
            { transform: `translate(${startTransX}px, ${startTransY}px) rotate(${angle - 30}deg)` },
          ],
          { duration: 200, easing: 'cubic-bezier(0.5, 0, 0.9, 0.5)', fill: 'forwards' }
        );
      }, 600);

      curtainAnim.finished.then(() => {
        curtainAnim.cancel();
        curtain.style.opacity = '1';
        svg.style.opacity = '0';
        chilePath.getAnimations().forEach((a) => a.cancel());
        highlightPath.getAnimations().forEach((a) => a.cancel());
        if (stateRef.current) {
          stateRef.current.covered = true;
          router.push(url.pathname + url.search + url.hash, { scroll: false });
        }
      });
    };

    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [router, handleReveal]);

  return (
    <div
      aria-hidden="true"
      className={active ? 'pointer-events-auto fixed inset-0 z-75' : 'pointer-events-none fixed inset-0 z-75'}
    >
      {active && <span data-stop-scroll hidden />}
      <svg ref={svgRef} className="absolute inset-0 size-full opacity-0" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path ref={chilePathRef} className="stroke-chile" />
        <path ref={highlightPathRef} stroke="#fff" strokeOpacity="0.35" transform="translate(-4 -6)" />
      </svg>
      <div ref={curtainRef} className="absolute inset-0 bg-chile opacity-0">
        <div className="absolute inset-x-0 bottom-[calc(100%-1px)] h-[max(10vw,60px)] rotate-180 text-chile">
          <WaveEdge seed={4} className="h-full" />
        </div>
      </div>
      <div
        ref={bottleContainerRef}
        className="absolute top-0 left-0 size-0"
        style={{ transform: 'translate(-200vmax, -200vmax)' }}
      >
        <div
          className="absolute h-[clamp(16rem,50vmin,30rem)] aspect-[361/900]"
          style={{ left: 0, top: 0, translate: '-51.6% -98.5%' }}
        >
          <div
            ref={bottleRotatorRef}
            className="size-full"
            style={{ transformOrigin: '51.6% 70%' }}
          >
            <Image
              src={data.brand.bottleImage}
              alt=""
              width={361}
              height={900}
              priority
              sizes="30rem"
              className="size-full drop-shadow-[0_18px_24px_rgb(30_14_22/0.35)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
