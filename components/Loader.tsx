'use client';

import React, { useRef, useEffect } from 'react';

const SESSION_KEY = 'chispa-loaded';

const tacoParts = [
  { name: 'tortilla', className: 'ld-tortilla', left: 0, top: 5.17, width: 94.5, size: '907/634' },
  { name: 'meat', className: 'ld-meat', left: 3.43, top: 3.62, width: 68.36, size: '656/600' },
  { name: 'herbs', className: 'ld-herbs', left: 1.57, top: 0.48, width: 57.64, size: '553/466' },
  { name: 'pina', className: 'ld-pina', left: 14.43, top: 9.57, width: 36.07, size: '346/307' },
  { name: 'salsa', className: 'ld-salsa', left: 5.36, top: 0, width: 46.21, size: '444/384' },
  { name: 'tortilla-front', className: 'ld-tortilla', left: 0, top: 5.17, width: 94.5, size: '907/634' },
  { name: 'lime', className: 'ld-lime', left: 72.29, top: 75.75, width: 27.71, size: '266/172' },
];

const steps = ['Pressing tortillas', 'Carving the trompo', 'Spooning salsa', '¡Listo!'];

export function Loader() {
  const wallRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = document.documentElement;
    if (!el.hasAttribute('data-loading')) return;

    const cleanup = () => {
      el.removeAttribute('data-loading');
      el.removeAttribute('data-reveal');
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {}
    };

    const anims = wallRef.current?.getAnimations() || [];
    const ldUp = anims.find((a: any) => a.animationName === 'ld-up');
    const timing = ldUp?.effect?.getComputedTiming();

    if (!ldUp || !timing || typeof timing.duration !== 'number') {
      const t1 = window.setTimeout(() => el.setAttribute('data-reveal', ''), 3100);
      const t2 = window.setTimeout(cleanup, 3400);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    const revealTime = (timing.delay ?? 0) + 0.9 * timing.duration;
    const remaining = Math.max(0, revealTime - Number(ldUp.currentTime ?? 0));
    const timer = window.setTimeout(() => el.setAttribute('data-reveal', ''), remaining);

    let active = true;
    ldUp.finished.then(() => active && cleanup(), cleanup);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  const renderPart = (p: typeof tacoParts[0]) => (
    <span
      key={p.name}
      className={`ld absolute bg-size-[100%_100%] bg-no-repeat ${p.className}`}
      style={{
        left: `${p.left}%`,
        top: `${p.top}%`,
        width: `${p.width}%`,
        aspectRatio: p.size,
        backgroundImage: `url(/images/loader/${p.name}.webp)`,
      }}
    />
  );

  return (
    <div aria-hidden="true" className="loader fixed inset-0 z-80 overflow-hidden">
      <div ref={wallRef} className="ld-wall text-verde">
        <span className="ld-wall-fill" />
        <svg
          aria-hidden="true"
          className="block w-full ld-wall-edge"
          fill="currentColor"
          preserveAspectRatio="none"
          viewBox="0 0 1440 200"
        >
          <path d="M0 0L0.0 139.7L30.0 139.6L60.0 139.6L90.0 139.6L120.0 139.6L150.0 139.5L180.0 139.3L210.0 138.8L240.0 138.0L270.0 136.7L300.0 135.0L330.0 132.7L360.0 129.7L390.0 126.1L420.0 121.9L450.0 117.0L480.0 111.4L510.0 105.4L540.0 98.9L570.0 92.0L600.0 85.0L630.0 77.8L660.0 70.8L690.0 64.0L720.0 57.7L750.0 51.9L780.0 46.8L810.0 42.6L840.0 39.4L870.0 37.2L900.0 36.1L930.0 36.2L960.0 37.5L990.0 39.9L1020.0 43.3L1050.0 47.7L1080.0 53.0L1110.0 59.0L1140.0 65.7L1170.0 72.7L1200.0 80.0L1230.0 87.5L1260.0 94.8L1290.0 102.0L1320.0 108.8L1350.0 115.1L1380.0 120.8L1410.0 125.9L1440.0 130.3L1440 0Z" />
        </svg>

        <div className="absolute inset-x-0 top-0 flex h-[calc(100%-var(--ld-edge))] flex-col items-center justify-center">
          <div className="loader-taco relative aspect-1400/1035 w-[min(72vw,30rem)]">
            <div className="ld-stack absolute inset-0">
              {tacoParts.filter((p) => p.name !== 'lime').map(renderPart)}
            </div>
            {tacoParts.filter((p) => p.name === 'lime').map(renderPart)}
          </div>

          <p className="relative mt-8 h-[1.3em] w-full text-center font-display text-[clamp(1.6rem,4vw,2.6rem)] text-maiz">
            {steps.map((text, i) => (
              <span
                key={text}
                className="ld-step absolute inset-x-0"
                style={{ animationDelay: `${0.55 * i}s` }}
              >
                {text}
                {i < steps.length - 1 && '…'}
              </span>
            ))}
          </p>

          <span className="ld-bar absolute bottom-0 left-0 h-3 w-full origin-left bg-maiz" />
        </div>
      </div>
    </div>
  );
}
