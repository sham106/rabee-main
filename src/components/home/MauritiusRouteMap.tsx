import React, { useEffect, useState } from 'react';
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

interface MauritiusRouteMapProps {
  activeHubId?: string;
  onSelectHub?: (hub: MauritiusHub) => void;
}

export function MauritiusRouteMap({ activeHubId, onSelectHub }: MauritiusRouteMapProps) {
  const prefersReducedMotion = useReducedMotion();
  const [internalHubId, setInternalHubId] = useState<string>('port-louis');
  const [isUserPaused, setIsUserPaused] = useState(false);

  const currentId = activeHubId ?? internalHubId;
  const activeHub =
    MAURITIUS_HUBS.find((hub) => hub.id === currentId) || MAURITIUS_HUBS[0];

  useEffect(() => {
    if (prefersReducedMotion || isUserPaused) return;
    const timer = window.setInterval(() => {
      setInternalHubId((prev) => {
        const idx = MAURITIUS_HUBS.findIndex((h) => h.id === prev);
        const next = MAURITIUS_HUBS[(idx + 1) % MAURITIUS_HUBS.length];
        onSelectHub?.(next);
        return next.id;
      });
    }, 3800);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isUserPaused, onSelectHub]);

  const handleSelect = (hub: MauritiusHub) => {
    setIsUserPaused(true);
    setInternalHubId(hub.id);
    onSelectHub?.(hub);
  };

  return (
    <div className="flex flex-col justify-between h-full">
      {/* Map Canvas */}
      <div
        className="relative flex-1 flex items-center justify-center min-h-[245px] sm:min-h-[275px]"
        onMouseEnter={() => setIsUserPaused(true)}
        onMouseLeave={() => setIsUserPaused(false)}
      >
        <svg
          viewBox="0 0 320 345"
          role="img"
          aria-label="Interactive delivery route map of Mauritius showing RABEE courier corridors"
          className="w-full max-w-[280px] sm:max-w-[310px] h-auto select-none overflow-visible"
        >
          {/* Subtle Cartographic Grid Hairlines */}
          <g stroke="#111315" strokeOpacity="0.06" strokeWidth="1" strokeDasharray="3 4">
            <line x1="20" y1="88" x2="300" y2="88" />
            <line x1="20" y1="176" x2="300" y2="176" />
            <line x1="20" y1="264" x2="300" y2="264" />
            <line x1="96" y1="15" x2="96" y2="335" />
            <line x1="204" y1="15" x2="204" y2="335" />
          </g>

          {/* Outer Lagoon Contour Ring */}
          <path
            d={MAURITIUS_ISLAND_PATH}
            transform="translate(160 180) scale(1.065) translate(-160 -180)"
            fill="none"
            stroke="#E30613"
            strokeOpacity="0.16"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Mauritius Main Island Silhouette */}
          <path
            d={MAURITIUS_ISLAND_PATH}
            fill="#F4F4F6"
            stroke="#111315"
            strokeOpacity="0.3"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />

          {/* Offshore Islets (Coin de Mire & Ile aux Cerfs) */}
          <ellipse
            cx="187"
            cy="14"
            rx="4.5"
            ry="2.8"
            fill="#E7E7EC"
            stroke="#111315"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
          <ellipse
            cx="272"
            cy="191"
            rx="4"
            ry="2.5"
            fill="#E7E7EC"
            stroke="#111315"
            strokeOpacity="0.25"
            strokeWidth="1"
          />

          {/* Base Highway Corridor Tracks */}
          <g fill="none" stroke="#111315" strokeOpacity="0.14" strokeWidth="1.5" strokeLinecap="round">
            {MAURITIUS_HUBS.map((hub) => (
              <path key={`base-${hub.id}`} d={hub.routePath} />
            ))}
          </g>

          {/* Animated Crimson Courier Route Flow Lines */}
          {MAURITIUS_HUBS.map((hub, idx) => {
            const isSelected = hub.id === activeHub.id;
            return (
              <motion.path
                key={`flow-${hub.id}`}
                d={hub.routePath}
                fill="none"
                stroke="#E30613"
                strokeWidth={isSelected ? 2.75 : 1.5}
                strokeOpacity={isSelected ? 0.95 : 0.42}
                strokeLinecap="round"
                strokeDasharray="6 8"
                initial={false}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { strokeDashoffset: [28, 0] }
                }
                transition={{
                  duration: isSelected ? 1.25 : 2.2 + idx * 0.14,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
            );
          })}

          {/* Expanding Radar Ring on Active Selected Hub (Compositor Scale + Opacity) */}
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
              initial={{ scale: 1, opacity: 0.78 }}
              animate={{ scale: 2.9, opacity: 0 }}
              transition={{ duration: 1.85, repeat: Infinity, ease: 'easeOut' }}
            />
          )}

          {/* Interactive Hub Nodes */}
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
                <circle cx={hub.x} cy={hub.y} r="19" fill="transparent" />

                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isSelected ? 8.5 : 5.5}
                  fill={isSelected ? '#E30613' : '#FFFFFF'}
                  fillOpacity={isSelected ? 0.18 : 0.96}
                  stroke={isSelected ? '#E30613' : '#111315'}
                  strokeOpacity={isSelected ? 0.65 : 0.35}
                  strokeWidth="1.25"
                />

                <circle
                  cx={hub.x}
                  cy={hub.y}
                  r={isSelected ? 4.5 : 3.2}
                  fill={isSelected ? '#E30613' : '#111315'}
                  className="transition-colors duration-150 group-hover:fill-[#E30613]"
                />

                <text
                  x={hub.labelX}
                  y={hub.labelY}
                  textAnchor={hub.anchor}
                  className={`font-sans text-[11px] transition-colors duration-150 ${
                    isSelected
                      ? 'fill-[#111315] font-bold'
                      : 'fill-[#181B1E]/75 font-medium group-hover:fill-[#111315]'
                  }`}
                >
                  {hub.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Sleek Carbon Black Corridor Readout Card */}
      <motion.div
        key={activeHub.id}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="mt-3 bg-[#111315] text-[#FFFFFF] rounded-xl px-4 py-3 border border-[#111315]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FFFFFF]">
            <MapPin className="w-3.5 h-3.5 text-[#FF4D55] shrink-0" aria-hidden="true" />
            <span>{activeHub.name}</span>
            <span className="text-[#FFFFFF]/40 font-normal" aria-hidden="true">
              ·
            </span>
            <span className="font-normal text-[#FFFFFF]/75">{activeHub.region}</span>
          </span>
          <span className="text-[11px] font-mono font-semibold text-[#FF4D55] whitespace-nowrap">
            {activeHub.dispatchWindow}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-[#FFFFFF]/82 leading-relaxed">
          {activeHub.promise}
        </p>
      </motion.div>
    </div>
  );
}
