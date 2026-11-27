'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

interface ParallaxProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  y?: [number | string, number | string];
  x?: [number | string, number | string];
  rotate?: [number, number];
  scale?: [number, number];
  offset?: [string, string];
  wideX?: boolean;
}

export function Parallax({
  children,
  className,
  style,
  y,
  x,
  rotate,
  scale,
  offset = ['start end', 'end start'],
  wideX,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as any,
  });

  const transformY = useTransform(scrollYProgress, [0, 1], y ?? [0, 0]);
  const transformX = useTransform(scrollYProgress, [0, 1], x ?? [0, 0]);
  const transformRotate = useTransform(scrollYProgress, [0, 1], rotate ?? [0, 0]);
  const transformScale = useTransform(scrollYProgress, [0, 1], scale ?? [1, 1]);

  if (shouldReduceMotion) {
    return (
      <div ref={ref} className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        ...style,
        y: y ? transformY : undefined,
        x: x ? transformX : undefined,
        rotate: rotate ? transformRotate : undefined,
        scale: scale ? transformScale : undefined,
      }}
    >
      {children}
    </motion.div>
  );
}
