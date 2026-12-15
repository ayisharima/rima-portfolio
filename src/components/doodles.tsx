"use client";

import { motion } from "framer-motion";

// Hand-drawn style accents that orbit the hero avatar. Purely decorative.
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ChartBars({ className }: { className?: string }) {
  const bars = [
    { x: 6, h: 22, d: 0 },
    { x: 20, h: 38, d: 0.15 },
    { x: 34, h: 30, d: 0.3 },
    { x: 48, h: 52, d: 0.45 },
  ];
  return (
    <svg viewBox="0 0 62 62" className={className} aria-hidden="true">
      <path d="M3 58 H60" {...stroke} />
      {bars.map((b) => (
        <motion.rect
          key={b.x}
          x={b.x}
          width={9}
          rx={2}
          y={56 - b.h}
          height={b.h}
          fill="currentColor"
          style={{ originY: 1, transformBox: "fill-box" }}
          animate={{ scaleY: [0.35, 1, 0.6, 1] }}
          transition={{ duration: 3.2, delay: b.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}

export function CodeBrackets({ className }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 64 40"
      className={className}
      aria-hidden="true"
      animate={{ rotate: [-6, 4, -6], y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      <path d="M18 6 L5 20 L18 34" {...stroke} strokeWidth={3.5} />
      <path d="M46 6 L59 20 L46 34" {...stroke} strokeWidth={3.5} />
      <path d="M37 4 L27 36" {...stroke} strokeWidth={3.5} />
    </motion.svg>
  );
}

export function Sparkle({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      animate={{ scale: [0.6, 1.1, 0.6], rotate: [0, 90, 0], opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 3.6, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <path
        d="M12 1 C12.8 8 16 11.2 23 12 C16 12.8 12.8 16 12 23 C11.2 16 8 12.8 1 12 C8 11.2 11.2 8 12 1 Z"
        fill="currentColor"
      />
    </motion.svg>
  );
}

export function Squiggle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 50" className={className} aria-hidden="true">
      <motion.path
        d="M4 40 C16 40 18 18 30 22 S44 44 56 32 S70 6 84 12 S104 30 116 8"
        {...stroke}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 1] }}
        transition={{ duration: 4, times: [0, 0.6, 1], repeat: Infinity, repeatDelay: 1 }}
      />
      <circle cx="116" cy="8" r="3.5" fill="currentColor" />
    </svg>
  );
}

export function NodeGraph({ className }: { className?: string }) {
  const nodes = [
    [8, 30],
    [30, 10],
    [30, 50],
    [54, 30],
  ];
  return (
    <svg viewBox="0 0 62 60" className={className} aria-hidden="true">
      {[
        [0, 1],
        [0, 2],
        [1, 3],
        [2, 3],
        [1, 2],
      ].map(([a, b]) => (
        <path
          key={`${a}${b}`}
          d={`M${nodes[a][0]} ${nodes[a][1]} L${nodes[b][0]} ${nodes[b][1]}`}
          {...stroke}
          strokeWidth={1.5}
          opacity={0.7}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r={4.5}
          fill="currentColor"
          animate={{ scale: [1, 1.35, 1] }}
          style={{ transformBox: "fill-box", originX: 0.5, originY: 0.5 }}
          transition={{ duration: 2.4, delay: i * 0.3, repeat: Infinity }}
        />
      ))}
    </svg>
  );
}
