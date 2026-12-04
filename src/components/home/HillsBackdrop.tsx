import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface HillsBackdropProps {
  className?: string;
}

/**
 * Layered Mauritian skyline: Moka range (far), Trois Mamelles + Pieter Both (mid),
 * Le Morne Brabant (near) and rolling cane fields (front). Anchored to the bottom
 * edge so it scales gracefully from phones to wide desktops.
 */
export function HillsBackdrop({ className = '' }: HillsBackdropProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const farY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 16]);
  const midY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 34]);
  const nearY = useTransform(scrollY, [0, 700], [0, prefersReducedMotion ? 0 : 56]);

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 520"
      preserveAspectRatio="xMidYMax slice"
      className={className}
    >
      <defs>
        <linearGradient id="hills-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF6B5E" stopOpacity="0" />
          <stop offset="0.6" stopColor="#FF6B5E" stopOpacity="0.34" />
          <stop offset="1" stopColor="#FF6B5E" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Horizon haze */}
      <rect x="0" y="0" width="1440" height="520" fill="url(#hills-haze)" />

      {/* Far: Moka range */}
      <motion.g style={{ y: farY }}>
        <path
          fill="#B5060F"
          fillOpacity="0.92"
          d="M0 520 V400 L60 372 L120 392 L190 350 L250 380 L320 340 L400 378 L470 352 L540 392 L620 360 L700 396 L780 362 L860 398 L940 368 L1010 402 L1090 366 L1170 396 L1250 360 L1330 392 L1390 372 L1440 388 V520 Z"
        />
      </motion.g>

      {/* Mid: Trois Mamelles (left-centre) and Pieter Both (right) */}
      <motion.g style={{ y: midY }}>
        <path
          fill="#7C040B"
          d="M0 520 V430 C70 425 130 400 200 405 C260 410 300 380 340 330 C352 314 366 314 376 334 C386 304 402 298 416 322 C428 306 444 308 452 330 C470 372 520 410 600 418 C700 428 790 400 880 410 C960 418 1020 400 1060 360 C1075 340 1084 300 1090 262 C1093 248 1105 246 1110 258 C1118 290 1124 330 1140 368 C1165 420 1230 430 1300 420 C1360 412 1405 405 1440 410 V520 Z"
        />
      </motion.g>

      {/* Near: Le Morne Brabant */}
      <motion.g style={{ y: nearY }}>
        <path
          fill="#3B0509"
          d="M0 520 V470 C40 468 80 462 110 440 C128 426 136 400 142 362 L146 312 C147 300 156 294 168 294 L226 294 C238 294 246 300 248 312 L256 360 C262 400 276 430 310 452 C360 482 440 480 520 486 C620 492 700 470 800 478 C880 484 940 508 1000 520 Z"
        />
      </motion.g>

      {/* Front: cane fields in brand charcoal (matches the section below) */}
      <path
        fill="#111315"
        d="M0 520 V492 C180 472 360 502 600 490 C840 478 1060 508 1440 482 V520 Z"
      />
    </svg>
  );
}
