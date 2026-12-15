import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  MAURITIUS_HUBS,
  MauritiusHub,
  MauritiusRouteMap,
} from '../../components/home/MauritiusRouteMap';
import { QuickActions } from '../../components/home/QuickActions';
import { CONTACT_DETAILS, SITE_IMAGES } from '../../data/siteContent';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const primaryButton =
  'inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[52px] text-[15px] font-semibold text-white bg-[#E30613] hover:bg-[#C10510] rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]';
const secondaryButton =
  'inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[52px] text-[15px] font-semibold text-[#111315] bg-white border border-[#111315]/20 hover:border-[#111315]/50 rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E30613]';

/** Speed streaks taken from the RABEE logo, drawn on the red hero panel. */
function SpeedStreaks() {
  return (
    <svg
      viewBox="0 0 600 400"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <g fill="#C10510">
        <rect x="180" y="48" width="460" height="30" rx="15" />
        <rect x="120" y="48" width="38" height="30" rx="15" />
        <rect x="260" y="112" width="380" height="30" rx="15" />
        <rect x="90" y="176" width="550" height="30" rx="15" />
        <rect x="30" y="176" width="38" height="30" rx="15" />
        <rect x="150" y="240" width="490" height="30" rx="15" />
      </g>
    </svg>
  );
}

export default function Home() {
  useDocumentTitle(
    'RABEE – Fast, On-Time Door Delivery Across Mauritius',
    'Door-to-door parcel delivery across Mauritius. Schedule a pickup, request delivery for your business, or apply to ride with RABEE.'
  );

  const [activeHub, setActiveHub] = useState<MauritiusHub>(MAURITIUS_HUBS[0]);

  return (
    <div>
      {/* Hero: Le Morne behind a frosted glass panel, with the RABEE van on the livery red */}
      <section className="relative overflow-hidden bg-white pb-10 md:pb-20">
        <div className="absolute inset-x-0 top-0 h-[600px] lg:h-[calc(100%-5rem)] lg:right-auto lg:w-[60%]" aria-hidden="true">
          <img
            src={SITE_IMAGES.heroIsland}
            alt=""
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[46%_12%] lg:object-[42%_0%]"
          />
          {/* Fades to white so the van still stands on a clean floor */}
          <div className="absolute inset-x-0 -bottom-0.5 h-2/5 lg:h-[30%] bg-gradient-to-t from-white from-25% to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 sm:pt-52 lg:pt-44 lg:pb-12 lg:min-h-[640px] lg:flex lg:items-end">
          <div className="relative z-10 lg:w-[46%] rounded-3xl border border-white/70 bg-white/70 backdrop-blur-xl p-5 sm:p-8 shadow-[0_24px_60px_-28px_rgba(17,19,21,0.45)]">
            <h1 className="text-[clamp(2.25rem,4.8vw,3.9rem)] leading-[1.02] tracking-[-0.035em] font-bold text-[#111315]">
              Collected fast.{' '}
              <span className="block text-balance text-[#E30613]">At your door on time.</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#181B1E] max-w-[38ch]">
              Door-to-door parcel delivery across Mauritius.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link to="/pickup" className={primaryButton}>
                Schedule a pickup
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={CONTACT_DETAILS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={secondaryButton}
              >
                <MessageCircle className="w-4 h-4 text-[#E30613]" aria-hidden="true" />
                WhatsApp us
              </a>
            </div>
          </div>
        </div>

        <div className="relative mt-8 h-[min(92vw,460px)] lg:mt-0 lg:absolute lg:top-0 lg:bottom-20 lg:right-0 lg:h-auto lg:w-[52%]">
          <div className="absolute inset-x-0 top-0 bottom-[17%] bg-[#E30613] [clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]">
            <SpeedStreaks />
          </div>
          <img
            src={SITE_IMAGES.vanCutout}
            alt="RABEE van with its rear doors open, stacked with RABEE parcels"
            width={556}
            height={570}
            fetchPriority="high"
            className="absolute right-0 bottom-[3%] h-[92%] lg:h-[90%] w-auto max-w-none"
          />
        </div>
      </section>

      <QuickActions />

      {/* Coverage */}
      <section className="py-10 sm:py-16 lg:py-20 bg-white" aria-labelledby="coverage-title">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <h2
              id="coverage-title"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111315] leading-[1.08]"
            >
              North to south, we deliver.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#181B1E]/80 max-w-[40ch]">
              Choose a town on the map to send a parcel there.
            </p>
            <Link
              to={`/pickup?to=${encodeURIComponent(activeHub.name)}`}
              className={`mt-6 w-full sm:w-auto sm:min-w-[300px] ${primaryButton}`}
            >
              Send a parcel to {activeHub.name}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <MauritiusRouteMap
            activeHubId={activeHub.id}
            onSelectHub={setActiveHub}
            showReadout={false}
          />
        </div>
      </section>
    </div>
  );
}
