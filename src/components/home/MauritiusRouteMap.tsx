import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MapPin } from 'lucide-react';

export interface MauritiusHub {
  id: string;
  name: string;
  region: string;
  dispatchWindow: string;
  promise: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: 'start' | 'middle' | 'end';
  routePath: string;
}

export const MAURITIUS_HUBS: MauritiusHub[] = [
  {
    id: 'port-louis',
    name: 'Port Louis',
    region: 'Central & Capital Hub',
    dispatchWindow: 'Same-Day 2h Intake',
    promise: 'Rapid commercial intake & direct office door delivery across the capital.',
    x: 133,
    y: 131,
    labelX: 118,
    labelY: 126,
    anchor: 'end',
    routePath: 'M 133 131 Q 130 154 130 177',
  },
  {
    id: 'grand-baie',
    name: 'Grand Baie',
    region: 'Northern Corridor',
    dispatchWindow: 'Morning & Afternoon Runs',
    promise: 'Direct M2 north highway routing straight to coastal homes and businesses.',
    x: 169,
    y: 51,
    labelX: 155,
    labelY: 47,
    anchor: 'end',
    routePath: 'M 133 131 Q 146 86 169 51',
  },
  {
    id: 'flacq',
    name: 'Flacq',
    region: 'East Coast Route',
    dispatchWindow: 'Daily Direct Van',
    promise: 'Punctual east-bound dispatch covering Centre de Flacq, Belle Mare & coastal towns.',
    x: 229,
    y: 147,
    labelX: 242,
    labelY: 143,
    anchor: 'start',
    routePath: 'M 133 131 Q 186 124 229 147',
  },
  {
    id: 'ebene',
    name: 'Ebene',
    region: 'Plaines Wilhems Spine',
    dispatchWindow: 'Continuous Loop',
    promise: 'High-frequency business corridor linking Ebene, Rose Hill, Quatre Bornes & Curepipe.',
    x: 130,
    y: 177,
    labelX: 142,
    labelY: 181,
    anchor: 'start',
    routePath: 'M 133 131 Q 130 155 130 177 T 145 216',
  },
  {
    id: 'black-river',
    name: 'Black River',
    region: 'West Coast Corridor',
    dispatchWindow: 'Scheduled Door Arrival',
    promise: 'Dedicated west-coast courier runs serving Flic en Flac, Tamarin & Black River.',
    x: 78,
    y: 221,
    labelX: 65,
    labelY: 222,
    anchor: 'end',
    routePath: 'M 130 177 Q 100 192 78 221',
  },
  {
    id: 'mahebourg',
    name: 'Mahébourg',
    region: 'South-East Route',
    dispatchWindow: 'Daily Island Trunk',
    promise: 'Non-stop M1 south transit connecting Curepipe, Plaisance & Mahébourg doorsteps.',
    x: 224,
    y: 266,
    labelX: 237,
    labelY: 266,
    anchor: 'start',
    routePath: 'M 145 216 Q 188 238 224 266',
  },
];

// Geographically projected Mauritius shoreline SVG silhouette (viewBox 0 0 320 345)
const MAURITIUS_ISLAND_PATH =
  'M 184 36 C 194 37 202 42 204 47 C 216 58 231 82 238 104 C 245 123 255 136 257 150 C 261 164 265 174 264 183 C 262 191 258 195 255 199 C 248 214 238 232 226 248 C 221 256 221 262 224 266 C 228 272 232 278 231 283 C 227 293 218 299 209 305 C 188 317 164 326 142 326 C 122 326 105 320 91 316 C 84 314 81 312 78 310 C 68 303 55 296 49 288 C 46 283 56 277 65 268 C 72 260 73 251 74 242 C 76 233 78 228 78 221 C 78 211 73 202 74 194 C 76 181 83 169 91 158 C 103 145 120 137 133 131 C 138 128 134 120 136 112 C 139 98 141 87 145 77 C 151 64 161 56 169 51 C 174 47 173 43 176 40 C 179 37 181 36 184 36 Z';

interface Landmark {
  id: string;
  name: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: 'start' | 'end';
}

// Natural features that make the island recognisable at a glance.
const LANDMARKS: Landmark[] = [
  { id: 'pieter-both', name: 'Pieter Both', x: 168, y: 104, labelX: 177, labelY: 107, anchor: 'start' },
  { id: 'moka', name: 'Moka Range', x: 156, y: 150, labelX: 165, labelY: 153, anchor: 'start' },
  { id: 'mamelles', name: 'Trois Mamelles', x: 104, y: 212, labelX: 88, labelY: 233, anchor: 'start' },
  { id: 'le-morne', name: 'Le Morne', x: 66, y: 284, labelX: 56, labelY: 296, anchor: 'end' },
];

// Main office (Highlands, Phoenix). x/y is the tip of the pin, on the same projection as the hubs.
const MAIN_OFFICE = { name: 'Highlands', x: 141, y: 207 } as const;

const AUTOPLAY_MS = 4200;

interface MauritiusRouteMapProps {
  activeHubId?: string;
  onSelectHub?: (hub: MauritiusHub) => void;
  showReadout?: boolean;
}

export function MauritiusRouteMap({
  activeHubId,
  onSelectHub,
  showReadout = true,
}: MauritiusRouteMapProps) {
  const prefersReducedMotion = useReducedMotion();
  const [internalHubId, setInternalHubId] = useState<string>('port-louis');
  // Autoplay stops for good after the first real interaction (tap, click or keyboard).
  const [autoplay, setAutoplay] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const currentId = activeHubId ?? internalHubId;
  const currentIdRef = useRef(currentId);
  currentIdRef.current = currentId;
  const activeHub = MAURITIUS_HUBS.find((hub) => hub.id === currentId) || MAURITIUS_HUBS[0];

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), {
      threshold: 0.25,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !autoplay || isHovering || !isInView) return;
    const timer = window.setInterval(() => {
      const idx = MAURITIUS_HUBS.findIndex((h) => h.id === currentIdRef.current);
      const next = MAURITIUS_HUBS[(idx + 1) % MAURITIUS_HUBS.length];
      setInternalHubId(next.id);
      onSelectHub?.(next);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, autoplay, isHovering, isInView, onSelectHub]);

  const handleSelect = (hub: MauritiusHub) => {
    setAutoplay(false);
    setInternalHubId(hub.id);
    onSelectHub?.(hub);
  };

  return (
    <div ref={wrapperRef} className="flex flex-col gap-3">
      {/* Map canvas */}
      <div
        className="relative flex items-center justify-center"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setIsHovering(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setIsHovering(false)}
      >
        {/* Warm glow behind the island */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[8%] rounded-full bg-[#E30613]/10 blur-3xl"
        />

        <svg
          viewBox="0 0 320 345"
          role="group"
          aria-label="Delivery route map of Mauritius showing RABEE courier corridors and landmarks"
          className="relative w-full max-w-[340px] sm:max-w-[400px] md:max-w-[440px] lg:max-w-[420px] xl:max-w-[460px] h-auto select-none overflow-visible"
        >
          <defs>
            <linearGradient id="rabee-island-fill" x1="0" y1="0" x2="0.4" y2="1">
              <stop offset="0" stopColor="#FBF1E2" />
              <stop offset="1" stopColor="#EAD2B2" />
            </linearGradient>
            <filter id="rabee-island-shadow" x="-20%" y="-20%" width="140%" height="150%">
              <feDropShadow dx="0" dy="7" stdDeviation="7" floodColor="#5A3A1E" floodOpacity="0.28" />
            </filter>
            <clipPath id="rabee-island-clip">
              <path d={MAURITIUS_ISLAND_PATH} />
            </clipPath>
          </defs>

          {/* Sea ripples */}
          <g fill="none" stroke="#E30613" strokeWidth="1" strokeDasharray="3 5">
            <path
              d={MAURITIUS_ISLAND_PATH}
              transform="translate(160 180) scale(1.14) translate(-160 -180)"
              strokeOpacity="0.14"
            />
            <path
              d={MAURITIUS_ISLAND_PATH}
              transform="translate(160 180) scale(1.07) translate(-160 -180)"
              strokeOpacity="0.32"
            />
          </g>

          {/* Island body */}
          <path
            d={MAURITIUS_ISLAND_PATH}
            fill="url(#rabee-island-fill)"
            stroke="#CFB08A"
            strokeWidth="1.5"
            strokeLinejoin="round"
            filter="url(#rabee-island-shadow)"
          />

          {/* Relief: highlands drawn as soft tonal shapes clipped to the coastline */}
          <g clipPath="url(#rabee-island-clip)" fill="#B98558" fillOpacity="0.2">
            <path d="M 120 150 C 128 128 150 116 174 122 C 188 127 190 142 178 153 C 160 166 132 170 120 150 Z" />
            <path d="M 150 82 C 158 74 172 74 178 84 C 182 94 176 108 164 112 C 152 112 144 94 150 82 Z" />
            <path d="M 92 238 C 98 214 132 208 152 222 C 172 234 170 262 146 274 C 122 286 88 264 92 238 Z" />
            <ellipse cx="152" cy="198" rx="40" ry="30" />
            <path d="M 52 286 C 56 272 72 266 80 274 C 84 284 74 300 60 300 C 54 298 50 292 52 286 Z" />
          </g>
          <g clipPath="url(#rabee-island-clip)" fill="none" stroke="#9A6A42" strokeOpacity="0.22" strokeWidth="1">
            <path d="M 126 160 C 140 146 158 142 172 148" />
            <path d="M 106 240 C 124 226 146 228 160 244" />
            <path d="M 122 198 C 136 186 160 186 176 200" />
          </g>

          {/* Offshore islets (Coin de Mire & Île aux Cerfs) */}
          <ellipse cx="187" cy="14" rx="4.5" ry="2.8" fill="#EAD2B2" stroke="#CFB08A" />
          <ellipse cx="272" cy="191" rx="4" ry="2.5" fill="#EAD2B2" stroke="#CFB08A" />

          {/* Base corridor tracks */}
          <g fill="none" stroke="#7A040A" strokeOpacity="0.3" strokeWidth="1.5" strokeLinecap="round">
            {MAURITIUS_HUBS.map((hub) => (
              <path key={`base-${hub.id}`} d={hub.routePath} />
            ))}
          </g>

          {/* Animated courier flow lines */}
          {MAURITIUS_HUBS.map((hub, idx) => {
            const isSelected = hub.id === activeHub.id;
            return (
              <motion.path
                key={`flow-${hub.id}`}
                d={hub.routePath}
                fill="none"
                stroke="#E30613"
                strokeWidth={isSelected ? 3 : 1.5}
                strokeOpacity={isSelected ? 1 : 0.5}
                strokeLinecap="round"
                strokeDasharray="6 8"
                initial={false}
                animate={prefersReducedMotion ? undefined : { strokeDashoffset: [28, 0] }}
                transition={{
                  duration: isSelected ? 1.25 : 2.2 + idx * 0.14,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            );
          })}

          {/* Van marker travelling the active corridor */}
          {!prefersReducedMotion && (
            <g key={`van-${activeHub.id}`} aria-hidden="true">
              <rect x="-7" y="-4.5" width="14" height="9" rx="2.5" fill="#E30613" stroke="#FFFFFF" strokeWidth="1.5" />
              <rect x="2.5" y="-3" width="3.5" height="4" rx="1" fill="#FFFFFF" fillOpacity="0.9" />
              <animateMotion dur="3.4s" repeatCount="indefinite" path={activeHub.routePath} />
            </g>
          )}

          {/* Landmarks */}
          <g aria-hidden="true">
            {LANDMARKS.map((lm) => (
              <g key={lm.id}>
                <path
                  d={`M ${lm.x - 5.5} ${lm.y + 4} L ${lm.x} ${lm.y - 6} L ${lm.x + 5.5} ${lm.y + 4} Z`}
                  fill="#7A040A"
                  stroke="#FFF7EC"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
                <text
                  x={lm.labelX}
                  y={lm.labelY}
                  textAnchor={lm.anchor}
                  className="max-sm:hidden"
                  fontSize="8.5"
                  fontStyle="italic"
                  fill="#5A0309"
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                >
                  {lm.name}
                </text>
              </g>
            ))}
          </g>

          {/* Expanding radar ring on the active hub */}
          {!prefersReducedMotion && (
            <motion.circle
              key={`ring-${activeHub.id}`}
              cx={activeHub.x}
              cy={activeHub.y}
              r={7}
              fill="none"
              stroke="#E30613"
              strokeWidth="1.5"
              className="origin-center [transform-box:fill-box]"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 2.9, opacity: 0 }}
              transition={{ duration: 1.85, repeat: Infinity, ease: 'easeOut' }}
            />
          )}

          {/* Interactive hub nodes */}
          {MAURITIUS_HUBS.map((hub) => {
            const isSelected = hub.id === activeHub.id;
            return (
              <g
                key={hub.id}
                role="button"
                tabIndex={0}
                aria-label={`Select ${hub.name} corridor (${hub.dispatchWindow})`}
                aria-pressed={isSelected}
                onClick={() => handleSelect(hub)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSelect(hub);
                  }
                }}
                className="cursor-pointer focus:outline-none group"
              >
                {/* Generous invisible touch target */}
                <circle cx={hub.x} cy={hub.y} r="20" fill="transparent" />
                {/* Keyboard focus ring */}
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r="14"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  className="opacity-0 group-focus-visible:opacity-100"
                />

                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isSelected ? 9 : 6}
                  fill={isSelected ? '#E30613' : '#FFFFFF'}
                  fillOpacity={isSelected ? 0.22 : 1}
                  stroke={isSelected ? '#E30613' : '#7A040A'}
                  strokeOpacity={isSelected ? 0.8 : 0.55}
                  strokeWidth="1.5"
                />
                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isSelected ? 4.8 : 3.2}
                  fill={isSelected ? '#E30613' : '#7A040A'}
                  stroke="#FFFFFF"
                  strokeWidth={isSelected ? 1.5 : 0}
                  className="transition-colors duration-150 group-hover:fill-[#E30613]"
                />

                <text
                  x={hub.labelX}
                  y={hub.labelY}
                  textAnchor={hub.anchor}
                  fontSize={isSelected ? 11.5 : 10.5}
                  fontWeight={isSelected ? 700 : 600}
                  fill="#111315"
                  stroke="#FFFFFF"
                  strokeWidth="3.6"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                  className="font-sans"
                >
                  {hub.name}
                </text>
              </g>
            );
          })}

          {/* Main office: a pin, so it reads differently from the round delivery towns */}
          <g className="pointer-events-none">
            <path
              d={`M ${MAIN_OFFICE.x} ${MAIN_OFFICE.y} c -2.5 -5 -7.5 -7.5 -7.5 -13 a 7.5 7.5 0 0 1 15 0 c 0 5.5 -5 8 -7.5 13 Z`}
              fill="#111315"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx={MAIN_OFFICE.x} cy={MAIN_OFFICE.y - 13} r="2.8" fill="#FFFFFF" />
            <text
              x={MAIN_OFFICE.x + 12}
              y={MAIN_OFFICE.y - 5}
              fontSize="11.5"
              fontWeight="700"
              fill="#111315"
              stroke="#FFFFFF"
              strokeWidth="3.6"
              strokeLinejoin="round"
              paintOrder="stroke"
              className="font-sans"
            >
              {MAIN_OFFICE.name}
              <tspan x={MAIN_OFFICE.x + 12} dy="11" fontSize="9.5" fill="#C10510">
                Main office
              </tspan>
            </text>
          </g>
        </svg>
      </div>

      {showReadout && (
      <motion.div
        key={activeHub.id}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        aria-live="polite"
        className="bg-[#111315] text-white rounded-xl px-4 py-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
            <MapPin className="w-4 h-4 text-[#FF4D55] shrink-0" aria-hidden="true" />
            <span>{activeHub.name}</span>
            <span className="text-white/40 font-normal" aria-hidden="true">
              ·
            </span>
            <span className="font-normal text-white/80">{activeHub.region}</span>
          </span>
          <span className="text-xs font-mono font-semibold text-[#FF8A91] whitespace-nowrap">
            {activeHub.dispatchWindow}
          </span>
        </div>
        <p className="mt-1.5 text-[13px] text-white/85 leading-relaxed">{activeHub.promise}</p>
      </motion.div>
      )}
    </div>
  );
}
